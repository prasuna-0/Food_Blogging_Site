using BlogAPI.Entities;

namespace BlogAPI.Interfaces
{
    public interface IReactionService
    {
        Task SetReactionAsync(int recipeId, string userId, ReactionType type);
    }
}

