import React from "react";
import { FaEdit, FaTrash } from "react-icons/fa";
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
            <FaEdit className="icon" />
            <span className="btn-text">Edit</span>
        </button>
        <button className="delete-btn" onClick={() => onDelete(product._id)}>
            <FaTrash className="icon" />
            <span className="btn-text">Delete</span>
        </button>
      </div>
    </div>
  );
}
