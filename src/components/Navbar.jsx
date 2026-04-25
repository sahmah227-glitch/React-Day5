import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav style={{
      background: "#222",
      padding: "15px",
      color: "#fff",
      display: "flex",
      justifyContent: "space-between"
    }}>
      <h3>Admin-dashboard</h3>

      <div>
        <Link to="/" style={{ margin: "10px", color: "#fff" }}>Home</Link>
        <Link to="/products" style={{ margin: "10px", color: "red" }}>Products</Link>
        <Link to="/add" style={{ margin: "10px", color: "#fff" }}>Add</Link>
      </div>
    </nav>
  );
}