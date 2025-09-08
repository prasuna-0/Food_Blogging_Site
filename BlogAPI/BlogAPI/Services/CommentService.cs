using BlogAPI.Data;
using BlogAPI.Entities;
using BlogAPI.Interfaces;
using Microsoft.EntityFrameworkCore;

namespace BlogAPI.Services
{
    public class CommentService : ICommentService
    {
        private readonly AppDbContext _context;
        public CommentService(AppDbContext context) => _context = context;

        public async Task<IEnumerable<Comment>> GetByRecipeIdAsync(int recipeId)
        {
            return await _context.Comments
                .Where(c => c.RecipeId == recipeId)
                .Include(c => c.User) // include user
                .OrderByDescending(c => c.CreatedAt)
                .ToListAsync(); // ToListAsync() returns List<Comment>, but List<Comment> implements IEnumerable<Comment>
        }

        public async Task<Comment> AddAsync(Comment comment)
        {
            _context.Comments.Add(comment);
            await _context.SaveChangesAsync();
            return comment;
        }

        public async Task<bool> DeleteAsync(int id, string userId, bool isAdmin)
        {
            var c = await _context.Comments.Include(x => x.User).FirstOrDefaultAsync(x => x.Id == id);
            if (c == null) return false;
            if (!isAdmin && c.UserId != userId) return false;
            _context.Comments.Remove(c);
            return await _context.SaveChangesAsync() > 0;
        }
        public async Task<Comment?> GetByIdAsync(int id)
        {
            return await _context.Comments.Include(c => c.User).FirstOrDefaultAsync(c => c.Id == id);
        }

        // ✅ Update comment
        public async Task<bool> UpdateAsync(Comment comment)
        {
            _context.Comments.Update(comment);
            return await _context.SaveChangesAsync() > 0;
        }
    }
}

