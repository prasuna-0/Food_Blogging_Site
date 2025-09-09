
import { useEffect, useState } from "react";
import Sidebar from "../../Components/sidebar";
import {
  getAllRecipes,
  deleteRecipe,
  createRecipe,
  updateRecipe,
} from "../../API/apiRecipes";
import { getAllCategories } from "../../API/apiCategories";

function AdminDashboard() {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [recipes, setRecipes] = useState([]);
  const [categories, setCategories] = useState([]);
  const [editRecipe, setEditRecipe] = useState(null); 

  const [title, setTitle] = useState("");
  const [instructions, setInstructions] = useState("");
  const [categoryId, setCategoryId] = useState("");
  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);

  const fetchRecipes = async () => {
    try {
      const data = await getAllRecipes();
      setRecipes(data);
    } catch (err) {
      console.error(err);
    }
  };

  const fetchCategories = async () => {
    try {
      const data = await getAllCategories();
      setCategories(data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchRecipes();
    fetchCategories();
  }, []);

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this recipe?")) {
      await deleteRecipe(id);
      fetchRecipes();
    }
  };

  const handleEditClick = (recipe) => {
    setEditRecipe(recipe);
    setTitle(recipe.title);
    setInstructions(recipe.instructions);
    setCategoryId(recipe.categoryId);
    setImagePreview(recipe.imageUrl ? `http://localhost:5091${recipe.imageUrl}` : null);
    setImageFile(null);
  };

  const handleCancelEdit = () => {
    setEditRecipe(null);
    setTitle("");
    setInstructions("");
    setCategoryId("");
    setImageFile(null);
    setImagePreview(null);
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    setImageFile(file);
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => setImagePreview(reader.result);
      reader.readAsDataURL(file);
    } else {
      setImagePreview(null);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title || !instructions || !categoryId) return alert("Fill all fields!");

    try {
      const payload = { title, instructions, categoryId };
      if (editRecipe) {
        await updateRecipe(editRecipe.id, payload, imageFile);
      } else {
        await createRecipe(payload, imageFile);
      }
      handleCancelEdit();
      fetchRecipes();
      alert("Recipe saved successfully!");
    } catch (err) {
      console.error(err);
      alert("Failed to save recipe.");
    }
  };

  return (
    <div className="d-flex">
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      <div
        className="flex-grow-1 p-4"
        style={{ marginLeft: sidebarOpen ? "240px" : "0", transition: "0.3s" }}
      >
        <nav className="navbar navbar-expand-lg navbar-light bg-light shadow-sm px-3 mb-4">
          <button
            className="btn btn-outline-secondary me-3"
            onClick={() => setSidebarOpen(true)}
          >
            ☰
          </button>
          <a className="navbar-brand fw-bold" href="#">
            Admin Dashboard
          </a>
        </nav>

        <h2 className="mb-4 fw-bold">📋 Manage Recipes</h2>

        {editRecipe && (
          <div className="mb-5">
            <h3>Edit Recipe: {editRecipe.title}</h3>
            <form onSubmit={handleSubmit} className="recipe-form">
              <input
                type="text"
                placeholder="Recipe Title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
              />
              <textarea
                placeholder="Recipe Instructions"
                value={instructions}
                onChange={(e) => setInstructions(e.target.value)}
                required
              />
              <select
                value={categoryId}
                onChange={(e) => setCategoryId(e.target.value)}
                required
              >
                <option value="">-- Select Category --</option>
                {categories.map((cat) => (
                  <option key={cat.id} value={cat.id}>
                    {cat.name}
                  </option>
                ))}
              </select>
              <input type="file" accept="image/*" onChange={handleImageChange} />
              {imagePreview && (
                <img
                  src={imagePreview}
                  alt="Preview"
                  style={{
                    width: "120px",
                    height: "120px",
                    borderRadius: "50%",
                    marginTop: "1rem",
                    objectFit: "cover",
                  }}
                />
              )}
              <div className="mt-3">
                <button type="submit" className="btn btn-primary me-2">
                  Update Recipe
                </button>
                <button type="button" className="btn btn-secondary" onClick={handleCancelEdit}>
                  Cancel
                </button>
              </div>
            </form>
          </div>
        )}

        <div
          className="recipes-grid"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(250px, 1fr))",
            gap: "1.5rem",
          }}
        >
          {recipes.length === 0 && (
            <p style={{ gridColumn: "1 / -1", textAlign: "center" }}>No recipes found.</p>
          )}

          {recipes.map((r) => (
            <div
              key={r.id}
              className="recipe-card"
              style={{
                backgroundColor: "#fff",
                borderRadius: "12px",
                boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                padding: "1rem",
              }}
            >
              <img
                src={r.imageUrl ? `http://localhost:5091${r.imageUrl}` : "https://via.placeholder.com/120"}
                alt={r.title}
                style={{ width: "120px", height: "120px", borderRadius: "50%", objectFit: "cover", marginBottom: "1rem" }}
              />
              <h3>{r.title}</h3>
              <p style={{ fontStyle: "italic", color: "#555" }}>{r.categoryName}</p>
              <p style={{ textAlign: "center", flexGrow: 1 }}>{r.instructions?.slice(0, 100)}...</p>

              <div className="buttons" style={{ display: "flex", gap: "0.5rem", marginTop: "1rem" }}>
                <button className="btn edit-btn" onClick={() => handleEditClick(r)}>
                  Edit
                </button>
                <button className="btn delete-btn" onClick={() => handleDelete(r.id)}>
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default AdminDashboard;


