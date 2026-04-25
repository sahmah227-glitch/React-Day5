import { useEffect, useState } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";

export default function EditProduct() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [product, setProduct] = useState({ name: "", price: "" });

  useEffect(() => {
    axios.get(`http://localhost:3001/products/${id}`)
      .then(res => setProduct(res.data));
  }, []);

  const handleUpdate = () => {
    axios.put(`http://localhost:3001/products/${id}`, product)
      .then(() => navigate("/products"));
  };

  return (
    <div style={{ textAlign: "center" }}>
      <h1>Edit Product</h1>

      <input
        value={product.name}
        onChange={(e) => setProduct({ ...product, name: e.target.value })}
      />

      <br /><br />

      <input
        value={product.price}
        onChange={(e) => setProduct({ ...product, price: e.target.value })}
      />

      <br /><br />

      <button onClick={handleUpdate}>Update</button>
    </div>
  );
}