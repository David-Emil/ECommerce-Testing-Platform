using EcommerceTestingAPI.Data;
using EcommerceTestingAPI.DTOs;
using EcommerceTestingAPI.Models;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using System.Security.Claims;

namespace EcommerceTestingAPI.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    [Authorize]
    public class CartController : ControllerBase
    {
        private readonly AppDbContext _context;

        public CartController(AppDbContext context)
        {
            _context = context;
        }

        [HttpGet]
        public async Task<IActionResult> GetCart()
        {
            var userId = int.Parse(
                User.FindFirstValue(ClaimTypes.NameIdentifier)!
            );

            var cartItems = await _context.CartItems
                .Include(x => x.Product)
                .Where(x => x.UserId == userId)
                .ToListAsync();

            foreach (var item in cartItems)
            {
                if (item.Product!.Stock <= 0)
                {
                    _context.CartItems.Remove(item);
                }

                else if (item.Quantity > item.Product.Stock)
                {
                    item.Quantity = item.Product.Stock;
                }
            }

            await _context.SaveChangesAsync();

            cartItems = await _context.CartItems
                .Include(x => x.Product)
                .Where(x => x.UserId == userId)
                .ToListAsync();

            return Ok(cartItems);
        }

        [HttpPost]
        public async Task<IActionResult> AddToCart(AddToCartDto dto)
        {
            var userId = int.Parse(
                User.FindFirstValue(ClaimTypes.NameIdentifier)!
            );

            if (dto.Quantity <= 0)
            {
                return BadRequest(
                    "Quantity must be greater than zero"
                );
            }

            var product = await _context.Products
                .FirstOrDefaultAsync(x => x.Id == dto.ProductId);

            if (product == null)
            {
                return NotFound("Product not found");
            }

            if (product.Stock <= 0)
            {
                var existing = await _context.CartItems
                    .FirstOrDefaultAsync(x =>
                        x.UserId == userId &&
                        x.ProductId == dto.ProductId
                    );

                if (existing != null)
                {
                    _context.CartItems.Remove(existing);

                    await _context.SaveChangesAsync();
                }

                return BadRequest(
                    "Product out of stock"
                );
            }

            var existingCartItem = await _context.CartItems
                .FirstOrDefaultAsync(x =>
                    x.UserId == userId &&
                    x.ProductId == dto.ProductId
                );

            if (existingCartItem != null)
            {
                if (
                    existingCartItem.Quantity + dto.Quantity >
                    product.Stock
                )
                {
                    return BadRequest(
                        "Not enough stock"
                    );
                }

                existingCartItem.Quantity += dto.Quantity;
            }
            else
            {
                if (dto.Quantity > product.Stock)
                {
                    return BadRequest(
                        "Not enough stock"
                    );
                }

                var cartItem = new CartItem
                {
                    UserId = userId,
                    ProductId = dto.ProductId,
                    Quantity = dto.Quantity
                };

                _context.CartItems.Add(cartItem);
            }

            await _context.SaveChangesAsync();

            return Ok("Added to cart");
        }

        //// Update Quantity
        //[HttpPut("{id}")]
        //public async Task<IActionResult> UpdateQuantity(
        //    int id,
        //    [FromBody] int quantity
        //)
        //{
        //    var userId = int.Parse(
        //        User.FindFirstValue(ClaimTypes.NameIdentifier)!
        //    );

        //    if (quantity <= 0)
        //    {
        //        return BadRequest(
        //            "Quantity must be greater than zero"
        //        );
        //    }

        //    var cartItem = await _context.CartItems
        //        .Include(x => x.Product)
        //        .FirstOrDefaultAsync(x =>
        //            x.Id == id &&
        //            x.UserId == userId
        //        );

        //    if (cartItem == null)
        //    {
        //        return NotFound(
        //            "Cart item not found"
        //        );
        //    }

        //    if (quantity > cartItem.Product!.Stock)
        //    {
        //        return BadRequest(
        //            "Not enough stock"
        //        );
        //    }

        //    cartItem.Quantity = quantity;

        //    await _context.SaveChangesAsync();

        //    return Ok("Quantity updated");
        //}



        [HttpPut("{id}")]
        public async Task<IActionResult> UpdateQuantity(int id, [FromBody] int quantity)
        {
            var userId = int.Parse(
                User.FindFirstValue(ClaimTypes.NameIdentifier)!
            );

            var cartItem = await _context.CartItems
                .Include(x => x.Product)
                .FirstOrDefaultAsync(x =>
                    x.Id == id &&
                    x.UserId == userId);

            if (cartItem == null)
            {
                return NotFound("Cart item not found");
            }

            if (quantity <= 0)
            {
                _context.CartItems.Remove(cartItem);
                await _context.SaveChangesAsync();

                return Ok("Item removed");
            }

            if (quantity > cartItem.Product!.Stock)
            {
                return BadRequest("Not enough stock");
            }

            cartItem.Quantity = quantity;

            await _context.SaveChangesAsync();

            return Ok(cartItem);
        }
        [HttpDelete("{id}")]
        public async Task<IActionResult> RemoveFromCart(int id)
        {
            var userId = int.Parse(
                User.FindFirstValue(ClaimTypes.NameIdentifier)!
            );

            var cartItem = await _context.CartItems
                .FirstOrDefaultAsync(x =>
                    x.Id == id &&
                    x.UserId == userId
                );

            if (cartItem == null)
            {
                return NotFound(
                    "Cart item not found"
                );
            }

            _context.CartItems.Remove(cartItem);

            await _context.SaveChangesAsync();

            return Ok("Removed from cart");
        }




    }
}