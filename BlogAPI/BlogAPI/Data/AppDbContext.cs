using System.Collections.Generic;
using System.Reflection.Emit;
using BlogAPI.Entities;
using Microsoft.AspNetCore.Identity.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore;

namespace BlogAPI.Data
{
    public class AppDbContext : IdentityDbContext<ApplicationUser>
    {
        public AppDbContext(DbContextOptions<AppDbContext> options) : base(options) { }

        public DbSet<Recipe> Recipes { get; set; }
        public DbSet<Rating> Ratings { get; set; }
        public DbSet<Reaction> Reactions { get; set; }


        public DbSet<Category> Categories { get; set; }
        public DbSet<Comment> Comments { get; set; }
        protected override void OnModelCreating(ModelBuilder builder)
        {
            base.OnModelCreating(builder);

            // Comments
            builder.Entity<Comment>()
                .HasOne(c => c.Recipe)
                .WithMany(r => r.Comments)
                .HasForeignKey(c => c.RecipeId)
                .OnDelete(DeleteBehavior.ClientCascade);

            // Reactions
            builder.Entity<Reaction>()
                .HasOne(r => r.Recipe)
                .WithMany(r => r.Reactions)
                .HasForeignKey(r => r.RecipeId)
                .OnDelete(DeleteBehavior.ClientCascade);

            builder.Entity<Reaction>()
                .HasIndex(r => new { r.UserId, r.RecipeId })
                .IsUnique();

            // Ratings
            builder.Entity<Rating>()
                .HasOne(r => r.Recipe)
                .WithMany(r => r.Ratings)
                .HasForeignKey(r => r.RecipeId)
                .OnDelete(DeleteBehavior.ClientCascade);

            builder.Entity<Rating>()
                .HasIndex(r => new { r.UserId, r.RecipeId })
                .IsUnique();

            // Category → Recipes
            builder.Entity<Recipe>()
                .HasOne(r => r.Category)
                .WithMany(c => c.Recipes)
                .HasForeignKey(r => r.CategoryId)
                .OnDelete(DeleteBehavior.Restrict);

            // Author → Recipes
            builder.Entity<Recipe>()
                .HasOne(r => r.Author)
                .WithMany()
                .HasForeignKey(r => r.AuthorId)
                .OnDelete(DeleteBehavior.Restrict);
        }

    }
}

