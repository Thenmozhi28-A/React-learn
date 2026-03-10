import React, { useEffect, useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";

const Home = () => {
  const [products, setProducts] = useState([]);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
  fetchProducts();
}, [location.key]);


const fetchProducts = () => {
  fetch("https://fakestoreapi.com/products")
    .then(res => res.json())
    .then(data => setProducts(data));
};


const deleteProduct = (id) => {
  fetch(`https://fakestoreapi.com/products/${id}`, {
    method: "DELETE",
  })
    .then(res => res.json())
    .then(() => {
      setProducts(prev =>
        prev.filter(product => product.id !== id)
      );
    });
};

// const deleteProduct = (id) => {
//   setProducts(prev =>
//     prev.filter(product => product.id !== id)
//   );
// };


useEffect(() => {
  if (location.state) {
    setProducts(prev => [ location.state , ...prev]);
  }
}, [location.state]);

  return (
    <div className="flex flex-col gap-4 justify-center items-center" style={{ margin: "20px" }}>
      <h1 className="font-bold text-3xl mb-4 flex items-center justify-center">
        Product List
      </h1>
      <div className="flex flex-row gap-10">
        <button className=" cursor-pointer rounded-xl bg-orange-900 w-100 font-bold text-white" style={{ padding: "20px" }} onClick={() => navigate("/dashboard")}>Back To Dashboard</button>
      <button className=" cursor-pointer rounded-xl bg-amber-950 w-100 font-bold text-white" onClick={() => navigate("/add")} style={{ padding: "4px" }}>Add Product</button>
      </div>
    
      <hr />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 w-full max-w-7xl gap-30" style={{marginTop:"30px"}}>
        {products.map((product) => (
          <div
            key={product.id}
            
            className="flex flex-col gap-3 pb-4 mb-4 bg-orange-100 rounded-lg shadow-md p-50 cursor-pointer w-100"
            style={{ padding: "20px" }}
          >
            <h2 className="font-semibold text-xl pb-6"onClick={() => navigate(`/product/${product.id}`, { state: product })}>{product.title}</h2>
            <p className="text-gray-700 pb-6">{product.description}</p>
            <img
              src={product.image}
              alt={product.title}
              className="w-full h-48 object-cover"
            />
            <p className="font-bold text-lg mt-2">${product.price}</p>
            <p className="text-yellow-500">
              Rating: {product.rating?.rate || "N/A"}
            </p>

            <p className="text-gray-600">Category: {product.category}</p>
            <p className="text-blue-600">Product ID: {product.id}</p>
            <button className="border border-gray-500 rounded-xl cursor-pointer mt-10 mb-10"  onClick={() => deleteProduct(product.id)} style={{padding:"10px"}}>Delete</button>
          </div>
        ))}
      </div>
      
    </div>
  );
};

export default Home;
