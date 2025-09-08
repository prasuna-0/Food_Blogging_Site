using BlogAPI.Entities;
namespace BlogAPI.Interfaces
{
    public interface IRecipeService
    {
        Task<IEnumerable<Recipe>> GetAllAsync();
        Task<Recipe?> GetByIdAsync(int id);
        Task<Recipe> CreateAsync(Recipe recipe);
        Task<bool> UpdateAsync(Recipe recipe);
        Task<bool> DeleteAsync(int id);
    }
}
