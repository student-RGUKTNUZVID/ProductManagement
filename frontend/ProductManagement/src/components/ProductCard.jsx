import React from "react";
import "./ProductCard.css";

export default function ProductCard({ product, onDelete, onEdit }){
  return (
    <div className="product-card">
      <div className="card-header">
        <h3>{product.name}</h3>
      </div>
      <div className="card-content">
        <span><strong>Price:</strong> ₹{product.price}</span>
        <span><strong>Category:</strong> {product.category}</span>
        <span><strong>Description:</strong> {product.description}</span>
      </div>

      <div className="card-actions">
        <button className="edit-btn" onClick={() => onEdit(product)}>
          Edit
        </button>
        <button className="delete-btn" onClick={() => onDelete(product._id)}>
          Delete
        </button>
      </div>
    </div>
  );
}
