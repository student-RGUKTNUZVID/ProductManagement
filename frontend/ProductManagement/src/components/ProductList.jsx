// ProductList.jsx
import React from "react";
import ProductCard from "./ProductCard";
import "./ProductList.css";

export default function ProductList({ products, onDelete, onEdit }) {
  if(!products.length) return <div className="empty-state">No products found</div>;
  return (
    <div className="product-grid">
      {products.map((p)=>(
        <ProductCard key={p._id} product={p} onDelete={onDelete} onEdit={onEdit} />
      ))}
    </div>
  );
}
