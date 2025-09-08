using BlogAPI.Data;
using BlogAPI.DTOs;
using BlogAPI.Entities;
using BlogAPI.Interfaces;
using Microsoft.EntityFrameworkCore;

namespace BlogAPI.Services
{
    public class RecipeService : IRecipeService
    {
        private readonly AppDbContext _context;
        public RecipeService(AppDbContext context) => _context = context;

        public async Task<IEnumerable<Recipe>> GetAllAsync()
            => await _context.Recipes.Include(r => r.Category).Include(r => r.Author).ToListAsync();

        public async Task<Recipe?> GetByIdAsync(int id)
            => await _context.Recipes.Include(r => r.Category).Include(r => r.Author)
                                     .FirstOrDefaultAsync(r => r.Id == id);

        public async Task<Recipe> CreateAsync(Recipe recipe)
        {
            _context.Recipes.Add(recipe);
            await _context.SaveChangesAsync();
            return recipe;
        }

        public async Task<bool> UpdateAsync(Recipe recipe)
        {
            _context.Recipes.Update(recipe);
            return await _context.SaveChangesAsync() > 0;
        }

        public async Task<bool> DeleteAsync(int id)
        {
            var r = await _context.Recipes.FindAsync(id);
            if (r == null) return false;
            _context.Recipes.Remove(r);
            return await _context.SaveChangesAsync() > 0;
        }
    }
}

