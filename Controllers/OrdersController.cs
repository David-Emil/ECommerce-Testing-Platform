using EcommerceTestingAPI.Data;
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
    public class OrdersController : ControllerBase
    {
        private readonly AppDbContext _context;

        public OrdersController(AppDbContext context)
        {
            _context = context;
        }

        [HttpPost("checkout")]
        public async Task<IActionResult> Checkout()
        {
            var userId = int.Parse(
                User.FindFirstValue(ClaimTypes.NameIdentifier)!
            );

            var cartItems = await _context.CartItems
                .Include(x => x.Product)
                .Where(x => x.UserId == userId)
                .ToListAsync();

            if (!cartItems.Any())
            {
                return BadRequest("Cart is empty");
            }

            decimal totalPrice = 0;

            foreach (var item in cartItems)
            {
                if (item.Product == null)
                {
                    return BadRequest(
                        "One or more products no longer exist"
                    );
                }

                // المنتج خلص
                if (item.Product.Stock <= 0)
                {
                    return BadRequest(
                        $"{item.Product.Name} is out of stock"
                    );
                }

                // الكمية المطلوبة أكبر من المتاح
                if (item.Quantity > item.Product.Stock)
                {
                    return BadRequest(
                        $"Not enough stock for {item.Product.Name}"
                    );
                }

                totalPrice +=
                    item.Product.Price * item.Quantity;
            }

            var order = new Order
            {
                UserId = userId,
                TotalPrice = totalPrice,
                CreatedAt = DateTime.UtcNow,
                OrderItems = new List<OrderItem>()
            };

            foreach (var item in cartItems)
            {
                item.Product!.Stock -= item.Quantity;

                order.OrderItems!.Add(
                    new OrderItem
                    {
                        ProductId = item.ProductId,
                        Quantity = item.Quantity,
                        Price = item.Product.Price
                    }
                );
            }

            _context.Orders.Add(order);

            _context.CartItems.RemoveRange(cartItems);

            await _context.SaveChangesAsync();

            return Ok(new
            {
                message = "Checkout successful",
                order
            });
        }

        [HttpGet]
        public async Task<IActionResult> GetOrders()
        {
            var userId = int.Parse(
                User.FindFirstValue(ClaimTypes.NameIdentifier)!
            );

            var orders = await _context.Orders
                .Include(x => x.OrderItems!)
                .ThenInclude(x => x.Product)
                .Where(x => x.UserId == userId)
                .OrderByDescending(x => x.CreatedAt)
                .ToListAsync();

            return Ok(orders);
        }

        
        [HttpGet("{id}")]
        public async Task<IActionResult> GetOrderById(int id)
        {
            var userId = int.Parse(
                User.FindFirstValue(ClaimTypes.NameIdentifier)!
            );

            var order = await _context.Orders
                .Include(x => x.OrderItems!)
                .ThenInclude(x => x.Product)
                .FirstOrDefaultAsync(x =>
                    x.Id == id &&
                    x.UserId == userId
                );

            if (order == null)
            {
                return NotFound("Order not found");
            }

            return Ok(order);
        }
    }
}