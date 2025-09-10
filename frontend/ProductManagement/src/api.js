import axios from "axios";

const API_BASE="http://localhost:5000";

export async function fetchProducts(){
  const res=await axios.get(`${API_BASE}/api/products`);
  return res.data;
}

export async function createProduct(product){
  const res=await axios.post(`${API_BASE}/api/products`,product);
  return res.data;
}

export async function updateProduct(id,product){
  const res=await axios.put(`${API_BASE}/api/products/${id}`,product);
  return res.data;
}

export async function deleteProduct(id){
  const res=await axios.delete(`${API_BASE}/api/products/${id}`);
  return res.data;
}
