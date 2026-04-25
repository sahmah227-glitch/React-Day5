import { useEffect, useState } from "react";
import axios from "axios";
import { useParams } from "react-router-dom";

export default function ProductDetails() {
  const { id } = useParams();
  const [product, setProduct] = useState({});

  useEffect(() => {
    axios.get(`http://localhost:3001/products/${id}`)
      .then(res => setProduct(res.data));
  }, []);

  return (
    <div style={{ textAlign: "center" }}>
      <h1>Product Details</h1>
      <h2>{product.name}</h2>
      <p>{product.price} $</p>
    </div>
  );
}