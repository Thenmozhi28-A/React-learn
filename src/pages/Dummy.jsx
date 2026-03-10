import React, { useEffect, useState } from "react";
import axios from "axios";
 
const CrudExample = () => {
  const [products, setProducts] = useState([]);
  const [title, setTitle] = useState("");
  const [price, setPrice] = useState("");
  const [editId, setEditId] = useState(null);

  // 🔹 GET - Fetch products
  useEffect(() => {
    getProducts();
  }, []);

  const getProducts = async () => {
    try {
      const res = await axios.get("https://fakestoreapi.com/products");
      setProducts(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  // 🔹 POST / PUT - Add or Update
  const handleSubmit = async () => {
    try {
      if (editId) {
        // PUT - Update
        await axios.put(`https://fakestoreapi.com/products/${editId}`, {
          title,
          price,
        });

        setProducts(prev =>
          prev.map(p =>
            p.id === editId ? { ...p, title, price } : p
          )
        );

        setEditId(null);
      } else {
        // POST - Add
        const res = await axios.post("https://fakestoreapi.com/products", {
          title,
          price,
        });

        setProducts(prev => [...prev, res.data]);
      }

      setTitle("");
      setPrice("");
    } catch (err) {
      console.log(err);
    }
  };

  // 🔹 DELETE
  const deleteProduct = async (id) => {
    try {
      await axios.delete(`https://fakestoreapi.com/products/${id}`);
      setProducts(prev => prev.filter(p => p.id !== id));
    } catch (err) {
      console.log(err);
    }
  };

  // 🔹 EDIT MODE
  const editProduct = (product) => {
    setTitle(product.title);
    setPrice(product.price);
    setEditId(product.id);
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2 className="mb-5 text-2xl font-bold">Product CRUD</h2>
        
      {/* 🔸 FORM */}
      <input
        placeholder="Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        className="border p-3 rounded-2xl"
      />
      <input
        placeholder="Price"
        value={price}
        onChange={(e) => setPrice(e.target.value)}
        className="border p-3 rounded-2xl"
      />

      <button onClick={handleSubmit} className="border p-3 w-70 rounded-2xl">
        {editId ? "Update" : "Add"}
      </button>

      <hr style={{margin:"10px"}}/>

      {/* 🔸 LIST */}
      {products.map((p) => (
        <div key={p.id} style={{ marginBottom: "10px" }} className="flex flex-row gap-10">
          <b>{p.title}</b> - ${p.price}
          <button onClick={() => editProduct(p)}>Edit</button>
          <button onClick={() => deleteProduct(p.id)}>Delete</button>
        </div>
      ))}
    </div>
  );
};

export default CrudExample;
