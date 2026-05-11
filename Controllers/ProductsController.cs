using EcommerceTestingAPI.Data;
using EcommerceTestingAPI.DTOs;
using EcommerceTestingAPI.Models;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace EcommerceTestingAPI.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class ProductsController : ControllerBase
    {
        private readonly AppDbContext _context;

        public ProductsController(AppDbContext context)
        {
            _context = context;
        }

        // ==========================
        // GET ALL PRODUCTS
        // ==========================
        [HttpGet]
        public async Task<IActionResult> GetAll(
            string? search,
            decimal? minPrice,
            decimal? maxPrice,
            int page = 1,
            int pageSize = 8)
        {
            var query = _context.Products.AsQueryable();

            // Search
            if (!string.IsNullOrEmpty(search))
            {
                query = query.Where(x =>
                    x.Name.Contains(search));
            }

            // Filter
            if (minPrice.HasValue)
            {
                query = query.Where(x =>
                    x.Price >= minPrice.Value);
            }

            if (maxPrice.HasValue)
            {
                query = query.Where(x =>
                    x.Price <= maxPrice.Value);
            }

            var totalProducts = await query.CountAsync();

            var products = await query
                .OrderByDescending(x => x.Id)
                .Skip((page - 1) * pageSize)
                .Take(pageSize)
                .ToListAsync();

            return Ok(new
            {
                totalProducts,
                currentPage = page,
                pageSize,
                products
            });
        }

        // ==========================
        // GET PRODUCT BY ID
        // ==========================
        [HttpGet("{id}")]
        public async Task<IActionResult> GetById(int id)
        {
            var product = await _context.Products
                .FirstOrDefaultAsync(x => x.Id == id);

            if (product == null)
            {
                return NotFound("Product not found");
            }

            return Ok(product);
        }

        // ==========================
        // CREATE PRODUCT
        // ==========================
        [Authorize(Roles = "Admin")]
        [HttpPost]
        public async Task<IActionResult> CreateProduct(
            [FromForm] CreateProductDto dto)
        {
            if (dto.Price <= 0)
                return BadRequest("Price must be greater than 0");

            if (dto.Stock < 0)
                return BadRequest("Invalid stock");

            string imageName = "";

            if (dto.Image != null)
            {
                var allowedExtensions = new[]
                {
                    ".jpg",
                    ".jpeg",
                    ".png",
                    ".webp"
                };

                var extension =
                    Path.GetExtension(dto.Image.FileName)
                    .ToLower();

                if (!allowedExtensions.Contains(extension))
                {
                    return BadRequest(
                        "Only jpg, jpeg, png, webp allowed");
                }

                imageName =
                    Guid.NewGuid().ToString() + extension;

                var folderPath = Path.Combine(
                    Directory.GetCurrentDirectory(),
                    "Images"
                );

                if (!Directory.Exists(folderPath))
                {
                    Directory.CreateDirectory(folderPath);
                }

                var imagePath =
                    Path.Combine(folderPath, imageName);

                using (var stream =
                    new FileStream(imagePath, FileMode.Create))
                {
                    await dto.Image.CopyToAsync(stream);
                }
            }

            // لو المنتج موجود بالفعل
            var existingProduct = await _context.Products
                .FirstOrDefaultAsync(x =>
                    x.Name.ToLower() ==
                    dto.Name.ToLower());

            if (existingProduct != null)
            {
                existingProduct.Description = dto.Description;
                existingProduct.Price = dto.Price;
                existingProduct.Stock += dto.Stock;

                if (!string.IsNullOrEmpty(imageName))
                {
                    existingProduct.ImageUrl = imageName;
                }

                await _context.SaveChangesAsync();

                return Ok(new
                {
                    message = "Product updated",
                    product = existingProduct
                });
            }

            var product = new Product
            {
                Name = dto.Name,
                Description = dto.Description,
                Price = dto.Price,
                Stock = dto.Stock,
                ImageUrl = imageName
            };

            _context.Products.Add(product);

            await _context.SaveChangesAsync();

            return Ok(product);
        }

        // ==========================
        // UPDATE PRODUCT
        // ==========================
        [Authorize(Roles = "Admin")]
        [HttpPut("{id}")]
        public async Task<IActionResult> Update(
            int id,
            [FromForm] CreateProductDto dto)
        {
            var product = await _context.Products
                .FirstOrDefaultAsync(x => x.Id == id);

            if (product == null)
            {
                return NotFound("Product not found");
            }

            product.Name = dto.Name;
            product.Description = dto.Description;
            product.Price = dto.Price;
            product.Stock = dto.Stock;

            if (dto.Image != null)
            {
                // delete old image
                if (!string.IsNullOrEmpty(product.ImageUrl))
                {
                    var oldImagePath = Path.Combine(
                        Directory.GetCurrentDirectory(),
                        "Images",
                        product.ImageUrl
                    );

                    if (System.IO.File.Exists(oldImagePath))
                    {
                        System.IO.File.Delete(oldImagePath);
                    }
                }

                var extension =
                    Path.GetExtension(dto.Image.FileName);

                var imageName =
                    Guid.NewGuid().ToString() + extension;

                var imagePath = Path.Combine(
                    Directory.GetCurrentDirectory(),
                    "Images",
                    imageName
                );

                using (var stream =
                    new FileStream(imagePath, FileMode.Create))
                {
                    await dto.Image.CopyToAsync(stream);
                }

                product.ImageUrl = imageName;
            }

            await _context.SaveChangesAsync();

            return Ok(product);
        }

        // ==========================
        // DELETE PRODUCT
        // ==========================
        [Authorize(Roles = "Admin")]
        [HttpDelete("{id}")]
        public async Task<IActionResult> Delete(int id)
        {
            var product = await _context.Products
                .FirstOrDefaultAsync(x => x.Id == id);

            if (product == null)
            {
                return NotFound("Product not found");
            }

            // delete image
            if (!string.IsNullOrEmpty(product.ImageUrl))
            {
                var imagePath = Path.Combine(
                    Directory.GetCurrentDirectory(),
                    "Images",
                    product.ImageUrl
                );

                if (System.IO.File.Exists(imagePath))
                {
                    System.IO.File.Delete(imagePath);
                }
            }

            _context.Products.Remove(product);

            await _context.SaveChangesAsync();

            return Ok("Product deleted");
        }
    }
}