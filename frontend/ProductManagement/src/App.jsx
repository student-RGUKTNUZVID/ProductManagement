import React, { useEffect, useState } from "react";
import { ToastContainer } from "react-toastify";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import Header from "./components/Header";
import Footer from "./components/Footer";
import ProductList from "./components/ProductList";
import AddProductForm from "./components/AddProductForm";
import EditProductForm from "./components/EditProductForm";
import SearchSortBar from "./components/SearchSortBar";
import { fetchProducts, createProduct, updateProduct, deleteProduct } from "./api";
import "./index.css";

export default function App() {
  const [products, setProducts] = useState([]);
  const [query, setQuery] = useState("");
  const [sortOrder, setSortOrder] = useState("none");
  const [showAddModal, setShowAddModal] = useState(false);
  const [editing, setEditing] = useState(null);

  useEffect(() => {
    loadProducts();
  }, []);

  async function loadProducts() {
    const data = await fetchProducts();
    setProducts(data);
  }

  // Add product
  const handleAdd = async (product) => {
    const created = await createProduct(product);
    setProducts((prev) => [created, ...prev]);
  };

  // Edit product
  const handleEdit = async (id, updated) => {
    const saved = await updateProduct(id, updated);
    setProducts((prev) => prev.map((p) => (p._id === id ? saved : p)));
  };

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm("Are you sure you want to delete this product?");
    if (!confirmDelete) return; // exit if user cancels
  
    try {
      await deleteProduct(id);
      setProducts((prev) => prev.filter((p) => p._id !== id)); 
      toast.success("Product Deleted Successfully");
    } catch (error) {
      console.error("Failed to delete product:", error);
      alert("Failed to delete product. Please try again.");
    }
  };
  

  const filtered = products.filter((p) =>
    p.name.toLowerCase().includes(query.toLowerCase())
  );

  const sorted = [...filtered];
  if (sortOrder === "asc") sorted.sort((a, b) => a.price - b.price);
  if (sortOrder === "desc") sorted.sort((a, b) => b.price - a.price);

  return (
    <>
      <Header />
      <div className="container">
        <SearchSortBar
          query={query}
          setQuery={setQuery}
          sortOrder={sortOrder}
          setSortOrder={setSortOrder}
          onAddClick={() => setShowAddModal(true)}
        />
        <ProductList products={sorted} onDelete={handleDelete} onEdit={setEditing} />
        {showAddModal && (
          <div className="modal-backdrop">
            <div className="modal">
              <AddProductForm
                onAdd={async (p) => {
                  await handleAdd(p);
                  setShowAddModal(false);
                }}
                onCancel={() => setShowAddModal(false)}
              />
            </div>
          </div>
        )}

        {editing && (
          <div className="modal-backdrop">
            <div className="modal">
              <EditProductForm
                initial={editing}
                onSave={async (p) => {
                  await handleEdit(editing._id, p);
                  setEditing(null);
                }}
                onCancel={() => setEditing(null)}
              />
            </div>
          </div>
        )}
      </div>
      <Footer />
      <ToastContainer position="top-right" autoClose={3000} />
    </>
  );
}
