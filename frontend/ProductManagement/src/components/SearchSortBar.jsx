import React from "react";
import { FaSearch, FaPlus } from "react-icons/fa";
import "./SearchSortBar.css";

export default function SearchSortBar({ query, setQuery, sortOrder, setSortOrder, onAddClick }) {
  return (
    <div className="search-sort-bar">
      <div className="search-section">
        <FaSearch className="search-icon" />
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search products by name"
        />
      </div>

      <div className="sort-section">
        <select value={sortOrder} onChange={(e) => setSortOrder(e.target.value)}>
          <option value="none">Sort: None</option>
          <option value="asc">Price: Low → High</option>
          <option value="desc">Price: High → Low</option>
        </select>
      </div>

      <div className="add-section">
        <button className="btn add-btn" onClick={onAddClick}>
          <FaPlus /> Add New Product
        </button>
      </div>
    </div>
  );
}
