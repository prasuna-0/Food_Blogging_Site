using System.ComponentModel.DataAnnotations;

namespace BlogAPI.Entities
{
    public class Category
    {
        public int Id { get; set; }

        [Required, MaxLength(100)]
        public string Name { get; set; } = string.Empty;

        [MaxLength(250)]
        public string? Description { get; set; }

        // Navigation property: a Category has many Recipes
        public ICollection<Recipe> Recipes { get; set; } = new List<Recipe>();
    }
}

