using BlogAPI.Entities;
using BlogAPI.Interfaces;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using System.Security.Claims;

namespace BlogAPI.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class ReactionsController : ControllerBase
    {
        private readonly IReactionService _service;
        public ReactionsController(IReactionService service) => _service = service;

        [HttpPost("{recipeId:int}")]
        [Authorize]
        public async Task<IActionResult> React(int recipeId, [FromQuery] string type)
        {
            var userId = User.FindFirstValue(ClaimTypes.NameIdentifier)!;
            if (!Enum.TryParse<ReactionType>(type, true, out var reactionType))
                return BadRequest("Invalid type. Use 'Like' or 'Dislike'.");

            await _service.SetReactionAsync(recipeId, userId, reactionType);
            return Ok(new { message = $"You {reactionType}d this recipe" });
        }
    }
}

