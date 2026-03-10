import { useParams, useNavigate, useLocation } from "react-router-dom";
import { useState, useEffect } from "react";

const Product = () => {
  const { id } = useParams();
  const location = useLocation();
  const [product, setProduct] = useState(location.state || null);
  const navigate = useNavigate();
  const [editMode, setEditMode] = useState(false);

  const handleEditClick = () => {
    setEditMode(true);

  };

  const handleSaveClick = () => {
    setEditMode(false);
    updateProduct();

  };

  const handleCancelClick = () => {
    setEditMode(false);
  };

  useEffect(() => {
    if (!product) {
      fetch(`https://fakestoreapi.com/products/${id}`)
        .then(res => res.json())
        .then(data => setProduct(data));
    }
  }, [id, product]);

  const updateProduct = () => {
    fetch(`https://fakestoreapi.com/products/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(product),
    })
      .then(res => res.json())
      .then(data => {
        setProduct(data);
      });
  };


  if (!product) return <h2 className="text-center mt-10">Loading...</h2>;

  return (

    // <div className="flex flex-col justify-center gap-6 items-center min-h-screen">
    //     <button className="border cursor-pointer rounded-lg bg-cyan-300" onClick={() => navigate("/home")} style={{ padding: "4px" }}>Back to Page</button>
    //     <div className=" w-100 flex flex-col gap-3 bg-pink-100 rounded-lg shadow-md " style={{ padding: "20px" }}>
    //         <h2 className="font-semibold text-xl">{product.title}</h2>
    //         <p className="text-gray-700">{product.description}</p>
    //         <img src={product.image} alt={product.title} className="w-full h-48 object-cover" />
    //         <p className="font-bold text-lg mt-2">${product.price}</p>
    //         <p className="text-yellow-500">Rating: {product.rating?.rate || "N/A"}</p>
    //         <p className="text-gray-600">Category: {product.category}</p>
    //         <p className="text-blue-600">Product ID: {product.id}</p>
    //     </div>
    //     <button
    //         className="border rounded-xl w-100 cursor-pointer"
    //         onClick={updateProduct}
    //         style={{ padding: "10px" }}
    //     >
    //         Update
    //     </button>
    // </div>

    <div className="flex flex-col justify-center gap-6 items-center min-h-screen">
      <button className="border cursor-pointer rounded-lg bg-cyan-300" onClick={() => navigate("/home")} style={{ padding: "6px" }}>Back to Page</button>
      <div className=" w-150 flex flex-col gap-5 bg-pink-100 rounded-lg shadow-md " style={{ padding: "20px" }}>

        <style>{`
        input[type=number]::-webkit-inner-spin-button,
        input[type=number]::-webkit-outer-spin-button {
          -webkit-appearance: none;
          margin: 0;
        }
        input[type=number] {
          -moz-appearance: textfield;
        }
      `}</style>

        {editMode ? (
          <form className="flex flex-col gap-4">

          <label className="text-xl font-medium">Title</label>
            <input
              type="text"
              name="title"
              value={product.title}
              onChange={(e) =>
                setProduct({ ...product, title: e.target.value })
              }
              className="border rounded-lg w-full"
              style={{ padding: "5px" }}

            />

                  <style>{`
              textarea {
                scrollbar-width: none;        
                -ms-overflow-style: none;     
              }
              textarea::-webkit-scrollbar {
                display: none;               
              }
                  `}</style>

            <label className="text-xl font-medium">Description</label>
            <textarea
             type="text"
              name="description"
              value={product.description}
              onChange={(e) =>
                setProduct({ ...product, description: e.target.value })
              }
              rows="4"
              className="border rounded-lg p-2 w-full"
              style={{
                padding: "5px",
                resize: "none",
                overflow: "auto",
              }}
            />

            <label className="text-xl font-medium">Image URL</label>
            <input
              type="image"
              name="image"
              value={product.image}
              onChange={(e) =>
                setProduct({ ...product, image: e.target.value })
              }
              className="border rounded-lg p-2 w-full"
              style={{ padding: "5px" }}
            />

            <label className="text-xl font-medium">Price</label>
            <input
              type="number"

              name="price"
              value={product.price}
              onChange={(e)=>setProduct({ ...product, price: e.target.value })}
              className="border rounded-lg p-2 w-full"
              style={{ padding: "5px" }}
            />

            <label className="text-xl font-medium">Rating</label>
            <input
              type="number"
              name="rating"
              value={product.rating?.rate || ""}
              onChange={(e)=>setProduct({ ...product, rating: { ...product.rating, rate: e.target.value } })}
              className="border rounded-lg p-2 w-full"
              style={{ padding: "5px" }}
            />

            <label className="text-xl font-medium">Category</label>
            <input
              type="text"
              name="category"
              value={product.category}
              onChange={(e)=>setProduct({ ...product, category: e.target.value })}
              className="border rounded-lg p-2 w-full"
              style={{ padding: "5px" }}
            />

            <label className="text-xl font-medium">Product ID</label>
            <input
              type="number"

              name="id"
              value={product.id}
              onChange={(e)=>setProduct({ ...product, id: e.target.value })}
              className="border rounded-lg p-2 w-full"
              style={{ padding: "5px" }}
            />
          </form>
        ) : (
          <>
            <h2 className="font-semibold text-xl">{product.title}</h2>
            <p className="text-gray-700">{product.description}</p>
            <img src={product.image} alt={product.title} className="w-full h-48 object-cover" />

            <p className="font-bold text-lg mt-2">${product.price}</p>
            <p className="text-yellow-500">Rating: {product.rating?.rate || "N/A"}</p>
            <p className="text-gray-600">Category: {product.category}</p>
            <p className="text-blue-600">Product ID: {product.id}</p>
          </>
        )}

        <div className="flex flex-row gap-8">

          <button
            className="border rounded-xl w-100 cursor-pointer"
            onClick={editMode ? handleSaveClick : handleEditClick}
            style={{ padding: "10px", marginTop: "10px" }}
          >
            {editMode ? "Save" : "Edit"}
          </button>

          {editMode && (
            <button
              className="border rounded-xl w-100 cursor-pointer bg-red-300"
              onClick={handleCancelClick}
              style={{ padding: "10px" }}
            >
              Cancel
            </button>

          )}
        </div>
      </div>
    </div>
  );
};

export default Product;

