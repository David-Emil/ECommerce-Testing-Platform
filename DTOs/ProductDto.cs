using System.ComponentModel.DataAnnotations;

namespace EcommerceTestingAPI.DTOs
{
    public class ProductDto
    {
        [Required]
        [MinLength(3)]
        public string Name { get; set; } = string.Empty;

        [Required]
        [MinLength(10)]
        public string Description { get; set; } = string.Empty;

        [Range(1, 100000)]
        public decimal Price { get; set; }

        [Range(0, 1000)]
        public int Stock { get; set; }

        [Required]
        public string ImageUrl { get; set; } = string.Empty;
    }
}