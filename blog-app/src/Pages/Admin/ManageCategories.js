import { useEffect, useState } from "react";
import { getAllCategories, deleteCategory } from "../../API/apiCategories";
import CategoryForm from "./CategoryForm";
import "../../Components/ManageRecipes.css"; // reuse the same CSS
import Sidebar from "../../Components/sidebar";

function ManageCategories() {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [categories, setCategories] = useState([]);
  const [editCategory, setEditCategory] = useState(null);

  const fetchCategories = async () => {
    try {
      const data = await getAllCategories();
      setCategories(data);
    } catch (err) {
      console.error("Error fetching categories:", err);
    }
  };

  useEffect(() => { fetchCategories(); }, []);

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this category?")) {
      try {
        await deleteCategory(id);
        fetchCategories();
      } catch (err) {
        console.error("Delete failed:", err);
      }
    }
  };

  return (
    <>
    <div>
    
    <nav className="navbar navbar-expand-lg navbar-light bg-light shadow-sm px-3 mb-4">
          <button
            className="btn btn-outline-secondary  me-3"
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
        <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
</div>
    <div className="manage-recipes-container">
      <h2 className="title">📂 Manage Categories</h2>

      <CategoryForm category={editCategory} onSaved={fetchCategories} />

      <div className="recipes-grid">
        {categories.map(c => (
          <div key={c.id} className="recipe-card">
            <h3>{c.name}</h3>
            <p className="description">{c.description || "No description"}</p>

            <div className="buttons">
              <button className="btn edit-btn" onClick={() => setEditCategory(c)}>
                Edit
              </button>
              <button className="btn delete-btn" onClick={() => handleDelete(c.id)}>
                Delete
              </button>
            </div>
          </div>
        ))}

        {categories.length === 0 && <p className="no-recipes">No categories found.</p>}
      </div>
    </div>
    </>
  );
}

export default ManageCategories;

