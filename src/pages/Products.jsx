import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function Products() {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");

  const navigate = useNavigate();

  useEffect(() => {
    axios.get("http://localhost:3001/products")
      .then(res => setProducts(res.data))
      .catch(err => console.log(err));
  }, []);

  const handleDelete = (id) => {
    axios.delete(`http://localhost:3001/products/${id}`)
      .then(() => {
        setProducts(prev => prev.filter(p => p.id !== id));
      });
  };

  const filtered = products.filter(p => {
    if (!search) return true;

    return (
      p.id.toString() === search ||
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.price.toString().includes(search)
    );
  });

  return (
    <div style={{ padding: "30px" }}>
      <h1 style={{ textAlign: "center" }}>Our Products</h1>

      <div style={{ display: "flex", justifyContent: "space-between", marginTop: "20px" }}>
        <input
          placeholder="Search Product..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{ padding: "10px", width: "250px" }}
        />

        <button
          onClick={() => navigate("/add")}
          style={{
            background: "linear-gradient(to right, red, orange)",
            color: "#fff",
            border: "none",
            padding: "10px 20px"
          }}
        >
          Add New Product
        </button>
      </div>

      <table border="1" width="100%" style={{ marginTop: "20px" }}>
        <thead>
          <tr>
            <th>Id</th>
            <th>Product Name</th>
            <th>Price</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {filtered.map(p => (
            <tr key={p.id}>
              <td>{p.id}</td>
              <td>{p.name}</td>
              <td>{p.price} $</td>

              <td>
                <button onClick={() => navigate(`/edit/${p.id}`)}>✏️</button>
                <button onClick={() => navigate(`/details/${p.id}`)}>👁️</button>
                <button onClick={() => handleDelete(p.id)}>🗑️</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}