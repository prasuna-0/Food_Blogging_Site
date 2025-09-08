using BlogAPI.Interfaces;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using System.Security.Claims;

namespace BlogAPI.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class RatingsController : ControllerBase
    {
        private readonly IRatingService _service;
        public RatingsController(IRatingService service) => _service = service;

        [HttpPost("{recipeId:int}")]
        [Authorize]
        public async Task<IActionResult> Rate(int recipeId, [FromQuery] int stars)
        {
            if (stars < 1 || stars > 5) return BadRequest("Stars must be 1–5");
            var userId = User.FindFirstValue(ClaimTypes.NameIdentifier)!;
            await _service.SetRatingAsync(recipeId, userId, stars);
            return Ok(new { message = $"You rated this recipe {stars} stars" });
        }
    }
}

