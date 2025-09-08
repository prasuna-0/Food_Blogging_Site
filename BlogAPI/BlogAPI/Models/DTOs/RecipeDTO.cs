using System.ComponentModel.DataAnnotations;

using System.ComponentModel.DataAnnotations;

namespace BlogAPI.DTOs
{
    public class RecipeDTO
    {
        public int Id { get; set; }
        public string Title { get; set; } = string.Empty;
        public string Instructions { get; set; } = string.Empty;
        public string AuthorName { get; set; } = string.Empty;
        public string CategoryName { get; set; } = string.Empty;
        public string? ImageUrl { get; set; }
        public IFormFile? ImageFile { get; set; }
        public int LikesCount { get; set; }
        public int DislikesCount { get; set; }
        public double? AverageRating { get; set; }
        public int RatingsCount { get; set; }
        public int CategoryId { get; set; }
       
    }
}

