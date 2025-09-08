//using BlogAPI.Data;
//using BlogAPI.Entities;
//using BlogAPI.Interfaces;
//using Microsoft.EntityFrameworkCore;

//namespace BlogAPI.Services
//{
//    public class CategoryService : ICategoryService
//    {
//        private readonly AppDbContext _context;
//        public CategoryService(AppDbContext context) => _context = context;

//        public async Task<IEnumerable<Category>> GetAllAsync()
//            => await _context.Categories.ToListAsync();

//        public async Task<Category?> GetByIdAsync(int id)
//            => await _context.Categories.FindAsync(id);

//        public async Task<Category> CreateAsync(Category category)
//        {
//            _context.Categories.Add(category);
//            await _context.SaveChangesAsync();
//            return category;
//        }

//        public async Task<bool> UpdateAsync(Category category)
//        {
//            _context.Categories.Update(category);
//            return await _context.SaveChangesAsync() > 0;
//        }

//        public async Task<bool> DeleteAsync(int id)
//        {
//            var c = await _context.Categories.FindAsync(id);
//            if (c == null) return false;
//            _context.Categories.Remove(c);
//            return await _context.SaveChangesAsync() > 0;
//        }
//    }
//}
using BlogAPI.Data;
using BlogAPI.Entities;
using BlogAPI.Interfaces;
using Microsoft.EntityFrameworkCore;

namespace BlogAPI.Services
{
    public class CategoryService : ICategoryService
    {
        private readonly AppDbContext _context;
        public CategoryService(AppDbContext context) => _context = context;

        public async Task<IEnumerable<Category>> GetAllAsync()
            => await _context.Categories.ToListAsync();

        public async Task<Category?> GetByIdAsync(int id)
            => await _context.Categories.FindAsync(id);

        public async Task<Category> CreateAsync(Category category)
        {
            _context.Categories.Add(category);
            await _context.SaveChangesAsync();
            return category;
        }

        public async Task<bool> UpdateAsync(Category category)
        {
            var existing = await _context.Categories.FindAsync(category.Id);
            if (existing == null) return false;

            existing.Name = category.Name;
            existing.Description = category.Description;

            return await _context.SaveChangesAsync() > 0;
        }

        public async Task<bool> DeleteAsync(int id)
        {
            var c = await _context.Categories.FindAsync(id);
            if (c == null) return false;

            _context.Categories.Remove(c);
            return await _context.SaveChangesAsync() > 0;
        }
    }
}
