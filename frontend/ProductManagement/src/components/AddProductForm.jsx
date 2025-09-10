import React, { useState } from "react";
import { toast } from "react-toastify";
import "./AddProductForm.css";

export default function AddProductForm({ onAdd, onCancel }) {
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim()) return setError("Name is required");
    if (!price || isNaN(price)) return setError("Price must be a valid number");

    onAdd({
      name,
      price: Number(price),
      description,
      category,
    });
    toast.success("Product Added Successfully");
    setName("");
    setPrice("");
    setDescription("");
    setCategory("");
    setError("");
  };

  return (
    <form className="product-form" onSubmit={handleSubmit}>
      <h2>Add Product</h2>
      {error && <div className="form-error">{error}</div>}

      <label>Name</label>
      <input value={name} onChange={(e) => setName(e.target.value)} />

      <label>Price</label>
      <input value={price} onChange={(e) => setPrice(e.target.value)} />

      <label>Category</label>
      <input value={category} onChange={(e) => setCategory(e.target.value)} />

      <label>Description</label>
      <textarea value={description} onChange={(e) => setDescription(e.target.value)} />

      <div className="form-actions">
        <button type="button" onClick={onCancel}>
          Cancel
        </button>
        <button type="submit" className="btn primary">
          Add
        </button>
      </div>
    </form>
  );
}
