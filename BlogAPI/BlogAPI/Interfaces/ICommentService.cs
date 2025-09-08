using BlogAPI.Entities;

namespace BlogAPI.Interfaces
{
    public interface ICommentService
    {
        Task<IEnumerable<Comment>> GetByRecipeIdAsync(int recipeId);
        Task<Comment> AddAsync(Comment comment);
        Task<bool> DeleteAsync(int id, string userId, bool isAdmin);
        Task<Comment?> GetByIdAsync(int id);
        Task<bool> UpdateAsync(Comment comment);
    }
}

