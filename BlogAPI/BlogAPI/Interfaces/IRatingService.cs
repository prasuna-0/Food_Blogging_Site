namespace BlogAPI.Interfaces
{
    public interface IRatingService
    {
        Task SetRatingAsync(int recipeId, string userId, int stars);
    }
}
