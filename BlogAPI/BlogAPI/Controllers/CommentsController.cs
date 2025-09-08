using BlogAPI.DTOs;
using BlogAPI.Entities;
using BlogAPI.Interfaces;
using BlogAPI.Models.DTOs;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using System.Security.Claims;

namespace BlogAPI.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class CommentsController : ControllerBase
    {
        private readonly ICommentService _service;
        public CommentsController(ICommentService service) => _service = service;

        [HttpGet("recipe/{recipeId:int}")]
        public async Task<IActionResult> GetByRecipe(int recipeId)
        {
            var comments = await _service.GetByRecipeIdAsync(recipeId);

            // Map to DTO
            var dtos = comments.Select(c => new CommentDTO
            {
                Id = c.Id,
                Content = c.Content,
                CreatedAt = c.CreatedAt,
                RecipeId = c.RecipeId,
                UserId = c.UserId,
                Username = c.User.UserName  // include username
            }).ToList();

            return Ok(dtos);
        }


        [HttpPost]
        [Authorize]
        public async Task<IActionResult> Add([FromBody] CommentCreateDTO dto)
        {
            var comment = new Comment
            {
                Content = dto.Content,
                RecipeId = dto.RecipeId,
                UserId = User.FindFirstValue(ClaimTypes.NameIdentifier)!
            };
            var created = await _service.AddAsync(comment);
            return CreatedAtAction(nameof(GetByRecipe), new { recipeId = created.RecipeId }, created);
        }


        [HttpPut("{id:int}")]
        [Authorize]
        public async Task<IActionResult> Edit(int id, [FromBody] Comment updatedComment)
        {
            var userId = User.FindFirstValue(ClaimTypes.NameIdentifier)!;
            var isAdmin = User.IsInRole("Admin");

            var comment = await _service.GetByIdAsync(id);
            if (comment == null) return NotFound();
            if (!isAdmin && comment.UserId != userId) return Forbid();

            comment.Content = updatedComment.Content;
            var ok = await _service.UpdateAsync(comment);

            return ok ? NoContent() : StatusCode(500, "Failed to update comment");
        }


        [HttpDelete("{id:int}")]
        [Authorize]
        public async Task<IActionResult> Delete(int id)
        {
            var userId = User.FindFirstValue(ClaimTypes.NameIdentifier)!;
            var isAdmin = User.IsInRole("Admin");
            var ok = await _service.DeleteAsync(id, userId, isAdmin);
            return ok ? NoContent() : NotFound();
        }
    }
}

