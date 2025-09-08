
import { Link } from "react-router-dom";

function Sidebar({ isOpen, onClose }) {
  return (
    <div
      style={{
        width: isOpen ? "240px" : "0",
        height: "100vh",
        position: "fixed",
        top: 0,
        left: 0,
        backgroundColor: "#e6ccff",
        padding: isOpen ? "1rem" : "0",
        overflowX: "hidden",
        transition: "0.3s",
      }}
    >
      {isOpen && (
        <>
          <div className="d-flex justify-content-between align-items-center mb-4">
            <h5 className="mb-0 fw-bold text-dark">Menu</h5>
            <button
              className="btn btn-sm btn-outline-dark"
              onClick={onClose}
            >
              ✖
            </button>
          </div>
          <ul className="list-unstyled">
            <li className="mb-2">
              <Link to="/admin/recipes" className="nav-link d-flex align-items-center text-dark">
                Manage Recipes
              </Link>
            </li>
            <li className="mb-2">
              <Link to="/admin/categories" className="nav-link d-flex align-items-center text-dark">
                Manage Categories
              </Link>
            </li>
          </ul>
        </>
      )}
    </div>
  );
}

export default Sidebar;
