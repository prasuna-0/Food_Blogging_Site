namespace BlogAPI.Models.DTOs
{
    public class CommentCreateDTO
    {
        public string Content { get; set; } = string.Empty;
        public int RecipeId { get; set; }
    }
}
