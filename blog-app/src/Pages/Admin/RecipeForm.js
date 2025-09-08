import { useState, useEffect } from "react";
import { createRecipe, updateRecipe } from "../../API/apiRecipes";
import { getAllCategories } from "../../API/apiCategories";
import "../../Components/ManageRecipes.css"; // Make sure this file exists

export default function RecipeForm({ recipe, onSaved }) {
  const [title, setTitle] = useState("");
  const [instructions, setInstructions] = useState("");
  const [categoryId, setCategoryId] = useState("");
  const [categories, setCategories] = useState([]);

  // Fetch categories on mount
  useEffect(() => {
    getAllCategories().then(setCategories);
  }, []);

  // Fill form if editing
  useEffect(() => {
    if (recipe) {
      setTitle(recipe.title || "");
      setInstructions(recipe.instructions || "");
      setCategoryId(recipe.categoryId || "");
    }
  }, [recipe]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const data = {
      id: recipe?.id || 0,
      title,
      instructions,
      categoryId: parseInt(categoryId),
    };

    try {
      if (recipe) await updateRecipe(recipe.id, data);
      else await createRecipe(data);

      // Reset form
      setTitle("");
      setInstructions("");
      setCategoryId("");

      onSaved(); // Refresh parent list
    } catch (error) {
      console.error("Error saving recipe:", error);
      alert("Failed to save recipe.");
    }
  };

  return (
    <form className="recipe-form" onSubmit={handleSubmit}>
      <h3>{recipe ? "Edit" : "Add"} Recipe</h3>

      <input
        type="text"
        placeholder="Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        required
      />

      <textarea
        placeholder="Instructions"
        value={instructions}
        onChange={(e) => setInstructions(e.target.value)}
        rows={4}
        required
      />

      <select
        value={categoryId}
        onChange={(e) => setCategoryId(e.target.value)}
        required
      >
        <option value="">Select Category</option>
        {categories.map((c) => (
          <option key={c.id} value={c.id}>
            {c.name}
          </option>
        ))}
      </select>

      <button  type="submit">{recipe ? "Update" : "Create"}</button>
    </form>
  );
}

