using BlogAPI.Data;
using BlogAPI.Entities;
using BlogAPI.Interfaces;
using Microsoft.EntityFrameworkCore;

namespace BlogAPI.Services
{
    public class RatingService : IRatingService
    {
        private readonly AppDbContext _context;
        public RatingService(AppDbContext context) => _context = context;

        public async Task SetRatingAsync(int recipeId, string userId, int stars)
        {
            var existing = await _context.Ratings
                .FirstOrDefaultAsync(r => r.RecipeId == recipeId && r.UserId == userId);

            if (existing == null)
            {
                _context.Ratings.Add(new Rating { RecipeId = recipeId, UserId = userId, Stars = stars });
            }
            else
            {
                existing.Stars = stars;
            }

            await _context.SaveChangesAsync();
            await UpdateAggregatesAsync(recipeId);
        }

        private async Task UpdateAggregatesAsync(int recipeId)
        {
            var recipe = await _context.Recipes.Include(r => r.Ratings).FirstOrDefaultAsync(r => r.Id == recipeId);
            if (recipe == null) return;

            recipe.RatingsCount = recipe.Ratings.Count;
            recipe.AverageRating = recipe.RatingsCount == 0 ? 0 : recipe.Ratings.Average(r => r.Stars);

            await _context.SaveChangesAsync();
        }
    }
}
