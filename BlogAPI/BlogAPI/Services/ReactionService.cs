using BlogAPI.Data;
using BlogAPI.Entities;
using BlogAPI.Interfaces;
using Microsoft.EntityFrameworkCore;

namespace BlogAPI.Services
{
    public class ReactionService : IReactionService
    {
        private readonly AppDbContext _context;
        public ReactionService(AppDbContext context) => _context = context;

        public async Task SetReactionAsync(int recipeId, string userId, ReactionType type)
        {
            var existing = await _context.Reactions
                .FirstOrDefaultAsync(r => r.RecipeId == recipeId && r.UserId == userId);

            if (existing == null)
            {
                _context.Reactions.Add(new Reaction { RecipeId = recipeId, UserId = userId, Type = type });
            }
            else
            {
                existing.Type = type;
            }

            await _context.SaveChangesAsync();
            await UpdateAggregatesAsync(recipeId);
        }

        private async Task UpdateAggregatesAsync(int recipeId)
        {
            var recipe = await _context.Recipes.Include(r => r.Reactions).FirstOrDefaultAsync(r => r.Id == recipeId);
            if (recipe == null) return;

            recipe.LikesCount = recipe.Reactions.Count(r => r.Type == ReactionType.Like);
            recipe.DislikesCount = recipe.Reactions.Count(r => r.Type == ReactionType.Dislike);

            await _context.SaveChangesAsync();
        }
    }
}

