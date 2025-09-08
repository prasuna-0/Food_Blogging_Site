//using BlogAPI.DTOs;
//using BlogAPI.Entities;
//using BlogAPI.Interfaces;
//using Microsoft.AspNetCore.Authorization;
//using Microsoft.AspNetCore.Mvc;

//namespace BlogAPI.Controllers
//{
//    [ApiController]
//    [Route("api/[controller]")]
//    public class CategoriesController : ControllerBase
//    {
//        private readonly ICategoryService _categoryService;
//        private readonly IRecipeService _recipeService;

//        public CategoriesController(ICategoryService categoryService, IRecipeService recipeService)
//        {
//            _categoryService = categoryService;
//            _recipeService = recipeService;
//        }

//        // GET: api/categories
//        [HttpGet]
//        public async Task<IActionResult> GetAll()
//        {
//            var categories = await _categoryService.GetAllAsync();
//            var shaped = categories.Select(c => new
//            {
//                c.Id,
//                c.Name,
//                c.Description
//            });
//            return Ok(shaped);
//        }

//        // GET: api/categories/5
//        [HttpGet("{id:int}")]
//        public async Task<IActionResult> Get(int id)
//        {
//            var category = await _categoryService.GetByIdAsync(id);
//            if (category == null) return NotFound();

//            var dto = new
//            {
//                category.Id,
//                category.Name,
//                category.Description
//            };

//            return Ok(dto);
//        }

//        // GET: api/categories/5/recipes
//        [HttpGet("{id:int}/recipes")]
//        public async Task<IActionResult> GetRecipesByCategory(int id)
//        {
//            var category = await _categoryService.GetByIdAsync(id);
//            if (category == null) return NotFound(new { message = "Category not found" });

//            var recipes = await _recipeService.GetAllAsync();
//            var filtered = recipes.Where(r => r.CategoryId == id);

//            var shaped = filtered.Select(r => new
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
//        [HttpPost]
//        [Authorize(Roles = "Admin")]
//        public async Task<IActionResult> Create([FromBody] CategoryDTO dto)
//        {
//            var category = new Category { Name = dto.Name, Description = dto.Description };
//            var created = await _categoryService.CreateAsync(category);
//            return CreatedAtAction(nameof(Get), new { id = created.Id }, created);
//        }

//        [HttpPut("{id:int}")]
//        [Authorize(Roles = "Admin")]
//        public async Task<IActionResult> Update(int id, [FromBody] CategoryDTO dto)
//        {
//            if (id != dto.Id) return BadRequest();
//            var category = await _categoryService.GetByIdAsync(id);
//            if (category == null) return NotFound();
//            category.Name = dto.Name;
//            category.Description = dto.Description;
//            var ok = await _categoryService.UpdateAsync(category);
//            return ok ? NoContent() : NotFound();
//        }


//        // DELETE: api/categories/5
//        [HttpDelete("{id:int}")]
//        [Microsoft.AspNetCore.Authorization.Authorize(Roles = "Admin")]
//        public async Task<IActionResult> Delete(int id)
//        {
//            var ok = await _categoryService.DeleteAsync(id);
//            return ok ? NoContent() : NotFound();
//        }
//    }
//}
using BlogAPI.DTOs;
using BlogAPI.Entities;
using BlogAPI.Interfaces;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace BlogAPI.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class CategoriesController : ControllerBase
    {
        private readonly ICategoryService _categoryService;

        public CategoriesController(ICategoryService categoryService) => _categoryService = categoryService;

        [HttpGet]
        public async Task<IActionResult> GetAll() => Ok(await _categoryService.GetAllAsync());

        [HttpGet("{id:int}")]
        public async Task<IActionResult> Get(int id)
        {
            var cat = await _categoryService.GetByIdAsync(id);
            if (cat == null) return NotFound();
            return Ok(cat);
        }

        [HttpPost]
        [Authorize(Roles = "Admin")]
        public async Task<IActionResult> Create([FromBody] CategoryDTO dto)
        {
            var category = new Category { Name = dto.Name, Description = dto.Description };
            var created = await _categoryService.CreateAsync(category);
            return CreatedAtAction(nameof(Get), new { id = created.Id }, created);
        }

        [HttpPut("{id:int}")]
        [Authorize(Roles = "Admin")]
        public async Task<IActionResult> Update(int id, [FromBody] CategoryDTO dto)
        {
            if (id != dto.Id) return BadRequest();
            var category = await _categoryService.GetByIdAsync(id);
            if (category == null) return NotFound();
            category.Name = dto.Name;
            category.Description = dto.Description;
            await _categoryService.UpdateAsync(category);
            return NoContent();
        }

        [HttpDelete("{id:int}")]
        [Authorize(Roles = "Admin")]
        public async Task<IActionResult> Delete(int id)
        {
            var ok = await _categoryService.DeleteAsync(id);
            return ok ? NoContent() : NotFound();
        }
    }
}
