import { useEffect, useState } from "react";
import { getAllCategories } from "../API/apiCategories";
import { Link } from "react-router-dom";

function Categories() {
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    getAllCategories().then(setCategories);
  }, []);

  return (
    <div>
      <h2>Categories</h2>
      <ul>
        {categories.map((cat) => (
          <li key={cat.id}>
            <Link to={`/categories/${cat.id}/recipes`}>{cat.name}</Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Categories;
