namespace BlogAPI.Entities
{
    public class Recipe
    {
        public int Id { get; set; }
        public string Title { get; set; } = string.Empty;
        public string Instructions { get; set; } = string.Empty;
        public string? ImageUrl { get; set; }
        public DateTime CreatedAt { get; set; } = DateTime.UtcNow;

        public string AuthorId { get; set; } = string.Empty;
        public ApplicationUser Author { get; set; } = default!;

        public int CategoryId { get; set; }
        public Category Category { get; set; } = default!;

        public ICollection<Comment> Comments { get; set; } = new List<Comment>();
        public ICollection<Reaction> Reactions { get; set; } = new List<Reaction>();
        public ICollection<Rating> Ratings { get; set; } = new List<Rating>();

        // aggregates
        public int LikesCount { get; set; }
        public int DislikesCount { get; set; }
        public double AverageRating { get; set; }
        public int RatingsCount { get; set; }
    }
}
