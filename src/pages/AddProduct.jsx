import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function AddProduct() {
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");

  const navigate = useNavigate();

  const handleAdd = (e) => {
    e.preventDefault();

    if (!name || !price) {
      alert("لازم تملي البيانات");
      return;
    }

    axios.post("http://localhost:3001/products", {
      name,
      price
    })
    .then(() => {
      navigate("/products");
    })
    .catch(err => console.log(err));
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>Product Form</h1>

      <form onSubmit={handleAdd}>
        <input
          placeholder="Enter product name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <br /><br />

        <input
          type="number"
          placeholder="Price"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
        />

        <br /><br />

        <button
          type="submit"
          style={{
            background: "linear-gradient(to right, red, orange)",
            color: "#fff",
            padding: "10px 20px"
          }}
        >
          Add Product
        </button>
      </form>
    </div>
  );
}