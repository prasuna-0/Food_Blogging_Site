namespace BlogAPI.Entities
{
    public enum ReactionType { Like = 1, Dislike = 2 }

    public class Reaction
    {
        public int Id { get; set; }
        public ReactionType Type { get; set; }
        public DateTime CreatedAt { get; set; } = DateTime.UtcNow;

        public int RecipeId { get; set; }
        public Recipe Recipe { get; set; } = default!;

        public string UserId { get; set; } = string.Empty;
        public ApplicationUser User { get; set; } = default!;
    }
}

