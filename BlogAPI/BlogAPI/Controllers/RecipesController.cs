



//using BlogAPI.DTOs;
//using BlogAPI.Entities;
//using BlogAPI.Interfaces;
//using Microsoft.AspNetCore.Authorization;
//using Microsoft.AspNetCore.Mvc;
//using System.Security.Claims;

//namespace BlogAPI.Controllers
//{
//    [ApiController]
//    [Route("api/[controller]")]
//    public class RecipesController : ControllerBase
//    {
//        private readonly IRecipeService _service;
//        public RecipesController(IRecipeService service) => _service = service;

//        // GET: api/recipes?categoryId=1
//        [HttpGet]
//        public async Task<IActionResult> GetAll([FromQuery] int? categoryId = null)
//        {
//            var recipes = await _service.GetAllAsync();

//            if (categoryId.HasValue)
//                recipes = recipes.Where(r => r.CategoryId == categoryId.Value);

//            var shaped = recipes.Select(r => new
//            {
//                r.Id,
//                r.Title,
//                r.CreatedAt,
//                Author = r.Author.FullName,
//                Category = r.Category.Name,
//                r.LikesCount,
//                r.DislikesCount,
//                r.AverageRating,
//                r.RatingsCount
//            });

//            return Ok(shaped);
//        }

//        // GET: api/recipes/5
//        [HttpGet("{id:int}")]
//        public async Task<IActionResult> Get(int id)
//        {
//            var r = await _service.GetByIdAsync(id);
//            if (r == null) return NotFound();

//            var dto = new
//            {
//                r.Id,
//                r.Title,
//                r.Instructions,
//                r.CreatedAt,
//                Author = r.Author.FullName,
//                Category = r.Category.Name,
//                r.LikesCount,
//                r.DislikesCount,
//                r.AverageRating,
//                r.RatingsCount,
//                Comments = r.Comments.Select(c => new
//                {
//                    c.Id,
//                    c.Content,
//                    c.CreatedAt,
//                    User = c.User.FullName
//                })
//            };

//            return Ok(dto);
//        }


//        [HttpPost]
//        [Authorize(Policy = "AdminOnly")]
//        public async Task<IActionResult> Create([FromBody] RecipeDTO dto)
//        {
//            if (!ModelState.IsValid)
//                return BadRequest(ModelState);

//            var authorId = User.FindFirstValue(ClaimTypes.NameIdentifier);
//            if (authorId == null) return Unauthorized();

//            var recipe = new Recipe
//            {
//                Title = dto.Title,
//                Instructions = dto.Instructions,
//                CategoryId = dto.CategoryId,
//                AuthorId = authorId
//            };

//            var created = await _service.CreateAsync(recipe);

//            var resultDto = new
//            {
//                created.Id,
//                created.Title,
//                created.Instructions,
//                created.CategoryId,
//                created.AuthorId,
//                created.CreatedAt
//            };

//            return CreatedAtAction(nameof(Get), new { id = created.Id }, resultDto);
//        }


//        // PUT: api/recipes/5
//        [HttpPut("{id:int}")]
//        [Authorize(Policy = "AdminOnly")] // ONLY admins
//        public async Task<IActionResult> Update(int id, [FromBody] RecipeDTO dto)
//        {
//            if (id != dto.Id) return BadRequest();

//            var recipe = await _service.GetByIdAsync(id);
//            if (recipe == null) return NotFound();

//            recipe.Title = dto.Title;
//            recipe.Instructions = dto.Instructions;
//            recipe.CategoryId = dto.CategoryId;

//            var ok = await _service.UpdateAsync(recipe);
//            return ok ? NoContent() : NotFound();
//        }

//        // DELETE: api/recipes/5
//        [HttpDelete("{id:int}")]
//        [Authorize(Policy = "AdminOnly")] // ONLY admins
//        public async Task<IActionResult> Delete(int id)
//        {
//            var ok = await _service.DeleteAsync(id);
//            return ok ? NoContent() : NotFound();
//        }
//    }
//}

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

        // ✅ GET: api/recipes?categoryId=1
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

        // ✅ GET: api/recipes/5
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

        // ✅ POST: api/recipes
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





        // ✅ PUT: api/recipes/5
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

        // ✅ DELETE: api/recipes/5
        [HttpDelete("{id:int}")]
        [Authorize(Policy = "AdminOnly")]
        public async Task<IActionResult> Delete(int id)
        {
            var ok = await _service.DeleteAsync(id);
            return ok ? NoContent() : NotFound();
        }
    }
}
