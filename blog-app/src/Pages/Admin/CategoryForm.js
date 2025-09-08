


// import { useState, useEffect } from "react";
// import { createCategory, updateCategory } from "../../API/apiCategories";

// function CategoryForm({ category, onSaved }) {
//   const [name, setName] = useState("");
//   const [description, setDescription] = useState("");

//   useEffect(() => {
//     if (category) {
//       setName(category.name);
//       setDescription(category.description || "");
//     }
//   }, [category]);

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     try {
//       if (category) await updateCategory(category.id, { id: category.id, name, description });
//       else await createCategory({ name, description });
//       setName("");
//       setDescription("");
//       onSaved();
//     } catch (err) {
//       console.error(err);
//       alert(err.response?.data || "Failed to save category");
//     }
//   };

//   return (
//     <form onSubmit={handleSubmit}>
//       <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Name" required />
//       <input style={{marginLeft:"30px"}} value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Description" />
//       <button style={{marginLeft:"30px"}} type="submit">{category ? "Update" : "Create"}</button>
//     </form>
//   );
// }

// export default CategoryForm;
import { useState, useEffect } from "react";
import { createCategory, updateCategory } from "../../API/apiCategories";

function CategoryForm({ category, onSaved }) {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");

  useEffect(() => {
    if (category) {
      setName(category.name);
      setDescription(category.description || "");
    } else {
      setName("");
      setDescription("");
    }
  }, [category]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!name) return alert("Name is required");

    try {
      if (category?.id) {
        // Update existing category
        await updateCategory(category.id, { id: category.id, name, description });
        alert("Category updated successfully!");
      } else {
        // Create new category
        await createCategory({ name, description });
        alert("Category created successfully!");
      }

      setName("");
      setDescription("");
      onSaved(); // Refresh parent list
    } catch (err) {
      console.error("API Error:", err);
      alert(err.response?.data || "Failed to save category. Are you logged in as Admin?");
    }
  };

  return (
    <form onSubmit={handleSubmit} style={{ display: "flex", alignItems: "center", marginBottom: "20px", marginLeft:"350px" }}>
      <input
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Name"
        required
        style={{ padding: "8px", borderRadius: "4px", border: "1px solid #ccc" }}
      />
      <input
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        placeholder="Description"
        style={{ marginLeft: "15px", padding: "8px", borderRadius: "4px", border: "1px solid #ccc" }}
      />
      <button
        type="submit"
        style={{
          marginLeft: "15px",
          padding: "8px 16px",
          borderRadius: "4px",
          border: "none",
          backgroundColor: "#4CAF50",
          color: "#fff",
          cursor: "pointer"
        }}
      >
        {category ? "Update" : "Create"}
      </button>
    </form>
  );
}

export default CategoryForm;
