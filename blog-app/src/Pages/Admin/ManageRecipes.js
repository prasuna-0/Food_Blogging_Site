
// import { useEffect, useState } from "react";
// import { getAllRecipes, deleteRecipe, createRecipe, updateRecipe } from "../../API/apiRecipes";
// import Sidebar from "../../Components/sidebar";
// import "../../Components/ManageRecipes.css";

// function ManageRecipes() {
//   const [sidebarOpen, setSidebarOpen] = useState(true);
//   const [recipes, setRecipes] = useState([]);
//   const [editRecipe, setEditRecipe] = useState(null);

//   // Form states
//   const [title, setTitle] = useState("");
//   const [instructions, setInstructions] = useState("");
//   const [categoryId, setCategoryId] = useState(1);
//   const [imageFile, setImageFile] = useState(null);
//   const [imagePreview, setImagePreview] = useState(null);

//   // Fetch recipes from backend
//   const fetchRecipes = async () => {
//     const data = await getAllRecipes();
//     setRecipes(data);
//   };

//   useEffect(() => {
//     fetchRecipes();
//   }, []);

//   const handleDelete = async (id) => {
//     if (window.confirm("Are you sure you want to delete this recipe?")) {
//       await deleteRecipe(id);
//       fetchRecipes();
//     }
//   };

//   const handleImageChange = (e) => {
//     const file = e.target.files[0];
//     setImageFile(file);

//     if (file) {
//       const reader = new FileReader();
//       reader.onloadend = () => setImagePreview(reader.result);
//       reader.readAsDataURL(file);
//     } else {
//       setImagePreview(null);
//     }
//   };

//   const handleEditClick = (recipe) => {
//     setEditRecipe(recipe);
//     setTitle(recipe.title);
//     setInstructions(recipe.instructions);
//     setCategoryId(recipe.categoryId || 1);
//     setImagePreview(recipe.imageUrl || null);
//     setImageFile(null);
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     if (!title || !instructions) return alert("Fill all fields!");

//     try {
//       const payload = { title, instructions, categoryId };
//       if (editRecipe) {
//         await updateRecipe(editRecipe.id, payload, imageFile);
//         setEditRecipe(null);
//       } else {
//         await createRecipe(payload, imageFile);
//       }

//       // Reset form
//       setTitle(""); setInstructions(""); setCategoryId(1); setImageFile(null); setImagePreview(null);
//       fetchRecipes();
//       alert("Recipe saved successfully!");
//     } catch (err) {
//       console.error(err);
//       alert("Failed to save recipe.");
//     }
//   };

//   return (
//     <div>
//       {/* Navbar */}
//       <nav className="navbar navbar-expand-lg navbar-light bg-light shadow-sm px-3 mb-4">
//         <button
//           className="btn btn-outline-secondary me-3"
//           onClick={() => setSidebarOpen(true)}
//         >
//           ☰
//         </button>
//         <a className="navbar-brand fw-bold" href="#">
//           Admin Dashboard
//         </a>
//         <div className="ms-auto d-flex align-items-center">
//           <span className="me-3 fw-semibold">Admin</span>
//           <img
//             src="https://via.placeholder.com/40"
//             alt="profile"
//             className="rounded-circle border"
//           />
//         </div>
//       </nav>

//       {/* Sidebar */}
//       <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

//       <div className="manage-recipes-container">
//         <h2 className="title">📋 Manage Recipes</h2>

//         {/* Add/Edit Form */}
//         <form onSubmit={handleSubmit} className="recipe-form">
//           <input
//             type="text"
//             placeholder="Recipe Title"
//             value={title}
//             onChange={(e) => setTitle(e.target.value)}
//             required
//           />
//           <textarea
//             placeholder="Recipe Instructions"
//             value={instructions}
//             onChange={(e) => setInstructions(e.target.value)}
//             required
//           />

//           {/* Category Dropdown */}
//           <select
//             value={categoryId}
//             onChange={(e) => setCategoryId(Number(e.target.value))}
//             required
//           >
//             <option value={1}>Breakfast</option>
//             <option value={2}>Lunch</option>
//             <option value={3}>Dinner</option>
//             <option value={4}>Snacks</option>
//             <option value={5}>Dessert</option>
//           </select>

//           {/* Image Upload */}
//           <input type="file" accept="image/*" onChange={handleImageChange} />
//           {imagePreview && (
//             <img src={imagePreview} alt="Preview" className="image-preview" />
//           )}

//           <button type="submit" className="btn btn-primary">
//             {editRecipe ? "Update Recipe" : "Add Recipe"}
//           </button>
//         </form>

//         {/* Recipes Grid */}
//         <div className="recipes-grid">
//           {recipes.map((r) => (
//             <div key={r.id} className="recipe-card">
//               {r.imageUrl && <img src={r.imageUrl} alt={r.title} className="recipe-image" />}
//               <h3>{r.title}</h3>
//               <p className="category">{r.category}</p>
//               <p>{r.instructions?.slice(0, 100)}...</p>
//               <div className="buttons">
//                 <button className="btn edit-btn" onClick={() => handleEditClick(r)}>Edit</button>
//                 <button className="btn delete-btn" onClick={() => handleDelete(r.id)}>Delete</button>
//               </div>
//             </div>
//           ))}
//           {recipes.length === 0 && <p className="no-recipes">No recipes found.</p>}
//         </div>
//       </div>
//     </div>
//   );
// }

// export default ManageRecipes;

import { useEffect, useState } from "react";
import {
  getAllRecipes,
  deleteRecipe,
  createRecipe,
  updateRecipe,
} from "../../API/apiRecipes";
import { getAllCategories } from "../../API/apiCategories";
import Sidebar from "../../Components/sidebar";
import "../../Components/ManageRecipes.css";

function ManageRecipes() {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [recipes, setRecipes] = useState([]);
  const [categories, setCategories] = useState([]);
  const [editRecipe, setEditRecipe] = useState(null);

  // Form states
  const [title, setTitle] = useState("");
  const [instructions, setInstructions] = useState("");
  const [categoryId, setCategoryId] = useState("");
  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);

  // Fetch recipes
  const fetchRecipes = async () => {
    try {
      const data = await getAllRecipes();
      setRecipes(data);
    } catch (err) {
      console.error(err);
    }
  };

  // Fetch categories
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

  const handleEditClick = (recipe) => {
    setEditRecipe(recipe);
    setTitle(recipe.title);
    setInstructions(recipe.instructions);
    setCategoryId(recipe.categoryId);
    setImagePreview(recipe.imageUrl ? `http://localhost:5000${recipe.imageUrl}` : null);
    setImageFile(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title || !instructions || !categoryId)
      return alert("Fill all fields!");

    try {
      const payload = { title, instructions, categoryId };
      if (editRecipe) {
        await updateRecipe(editRecipe.id, payload, imageFile);
        setEditRecipe(null);
      } else {
        await createRecipe(payload, imageFile);
      }

      // Reset form
      setTitle("");
      setInstructions("");
      setCategoryId("");
      setImageFile(null);
      setImagePreview(null);

      fetchRecipes();
      alert("Recipe saved successfully!");
    } catch (err) {
      console.error(err);
      alert("Failed to save recipe.");
    }
  };

  return (
    <div>
      {/* Navbar */}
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
        <div className="ms-auto d-flex align-items-center">
          <span className="me-3 fw-semibold">Admin</span>
          <img
            src="https://via.placeholder.com/40"
            alt="profile"
            className="rounded-circle border"
          />
        </div>
      </nav>

      {/* Sidebar */}
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      <div className="manage-recipes-container">
        <h2 className="title">📋 Manage Recipes</h2>

        {/* Add/Edit Form */}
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

          {/* Category Dropdown */}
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

          {/* Image Upload */}
          <input type="file" accept="image/*" onChange={handleImageChange} />
          {imagePreview && (
            <img src={imagePreview} alt="Preview" className="image-preview" />
          )}

          <button type="submit" className="btn btn-primary">
            {editRecipe ? "Update Recipe" : "Add Recipe"}
          </button>
        </form>

        {/* Recipes Grid */}
        <div className="recipes-grid">
          {recipes.map((r) => (
            <div key={r.id} className="recipe-card">
              {r.imageUrl && (
                <img
                  src={`http://localhost:5091${r.imageUrl}`}
                  alt={r.title}
                  className="recipe-image"
                />
              )}
              <h3>{r.title}</h3>
              <p className="category">{r.categoryName}</p>
              <p>{r.instructions}</p>
              <div className="buttons">
                <button
                  className="btn edit-btn"
                  onClick={() => handleEditClick(r)}
                >
                  Edit
                </button>
                <button
                  className="btn delete-btn"
                  onClick={() => handleDelete(r.id)}
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
          {recipes.length === 0 && <p className="no-recipes">No recipes found.</p>}
        </div>
      </div>
    </div>
  );
}

export default ManageRecipes;







