

using BlogAPI.DTOs;
using BlogAPI.Entities;
using BlogAPI.Interfaces;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using System.Security.Claims;

namespace BlogAPI.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class RecipesController : ControllerBase
    {
        private readonly IRecipeService _service;
        public RecipesController(IRecipeService service) => _service = service;

        [HttpGet]
        public async Task<IActionResult> GetAll([FromQuery] int? categoryId = null)
        {
            var recipes = await _service.GetAllAsync();

            if (categoryId.HasValue)
                recipes = recipes.Where(r => r.CategoryId == categoryId.Value);

            var dtos = recipes.Select(r => new RecipeDTO
            {
                Id = r.Id,
                Title = r.Title,
                Instructions = r.Instructions,
                AuthorName = r.Author.FullName,
                CategoryName = r.Category.Name,
                CategoryId = r.CategoryId,
                ImageUrl = r.ImageUrl,
                LikesCount = r.LikesCount,
                DislikesCount = r.DislikesCount,
                AverageRating = r.AverageRating,
                RatingsCount = r.RatingsCount
            });

            return Ok(dtos);
        }

        [HttpGet("{id:int}")]
        public async Task<IActionResult> Get(int id)
        {
            var r = await _service.GetByIdAsync(id);
            if (r == null) return NotFound();

            var dto = new RecipeDTO
            {
                Id = r.Id,
                Title = r.Title,
                Instructions = r.Instructions,
                AuthorName = r.Author.FullName,
                CategoryName = r.Category.Name,
                CategoryId = r.CategoryId,
                ImageUrl = r.ImageUrl,
                LikesCount = r.LikesCount,
                DislikesCount = r.DislikesCount,
                AverageRating = r.AverageRating,
                RatingsCount = r.RatingsCount
            };

            return Ok(dto);
        }

        [HttpPost]
        [Authorize(Roles = "Admin")]
        public async Task<IActionResult> Create([FromForm] RecipeDTO dto)
        {
            var authorId = User.FindFirstValue(ClaimTypes.NameIdentifier);
            if (authorId == null) return Unauthorized();

            var recipe = new Recipe
            {
                Title = dto.Title,
                Instructions = dto.Instructions,
                CategoryId = dto.CategoryId,
                AuthorId = authorId
            };

            if (dto.ImageFile != null)
            {
                var uploadsFolder = Path.Combine(Directory.GetCurrentDirectory(), "wwwroot/images");
                if (!Directory.Exists(uploadsFolder))
                    Directory.CreateDirectory(uploadsFolder);

                var uniqueFileName = Guid.NewGuid().ToString() + Path.GetExtension(dto.ImageFile.FileName);
                var filePath = Path.Combine(uploadsFolder, uniqueFileName);

                using (var stream = new FileStream(filePath, FileMode.Create))
                {
                    await dto.ImageFile.CopyToAsync(stream);
                }

                recipe.ImageUrl = $"/images/{uniqueFileName}";
            }

            var created = await _service.CreateAsync(recipe);

            return CreatedAtAction(nameof(Get), new { id = created.Id }, new
            {
                id = created.Id,
                title = created.Title,
                instructions = created.Instructions,
                imageUrl = created.ImageUrl,
                categoryId = created.CategoryId,
                categoryName = created.Category?.Name
            });
        }





        [HttpPut("{id:int}")]
        [Authorize(Policy = "AdminOnly")]
        public async Task<IActionResult> Update(int id, [FromForm] RecipeDTO dto)
        {
            if (id != dto.Id) return BadRequest();

            var recipe = await _service.GetByIdAsync(id);
            if (recipe == null) return NotFound();

            recipe.Title = dto.Title;
            recipe.Instructions = dto.Instructions;
            recipe.CategoryId = dto.CategoryId;

            if (dto.ImageFile != null && dto.ImageFile.Length > 0)
            {
                var uploadsFolder = Path.Combine(Directory.GetCurrentDirectory(), "wwwroot/images");
                if (!Directory.Exists(uploadsFolder))
                    Directory.CreateDirectory(uploadsFolder);

                var uniqueFileName = Guid.NewGuid().ToString() + Path.GetExtension(dto.ImageFile.FileName);
                var filePath = Path.Combine(uploadsFolder, uniqueFileName);

                using (var stream = new FileStream(filePath, FileMode.Create))
                {
                    await dto.ImageFile.CopyToAsync(stream);
                }

                recipe.ImageUrl = $"/images/{uniqueFileName}";
            }

            var ok = await _service.UpdateAsync(recipe);
            return ok ? NoContent() : NotFound();
        }

        [HttpDelete("{id:int}")]
        [Authorize(Policy = "AdminOnly")]
        public async Task<IActionResult> Delete(int id)
        {
            var ok = await _service.DeleteAsync(id);
            return ok ? NoContent() : NotFound();
        }
    }
}
