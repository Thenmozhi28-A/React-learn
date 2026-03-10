import React from 'react'
import { useNavigate} from "react-router-dom";
import { ProductSchema } from '../validation/yup';
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import Input from '../components/Input';

const Add = () => {

  // const [title, setTitle] = useState("");
  // const [description, setDescription] = useState("");
  // const [price, setPrice] = useState("");
  // const [rating, setRating] = useState("");
  // const [image, setImage] = useState("");
  // const [category, setCategory] = useState("");
  // const [id, setId] = useState("");

  const navigate = useNavigate();

const onSubmit = (data) => {
  fetch("https://fakestoreapi.com/products", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      title: data.title,
      price: data.price,
      description: data.description,  
      image: data.image,
      rating: data.rating,
      category: data.category,
      id: data.id

    })
  })
    .then(res => res.json())
    .then((newProduct) => {
      navigate("/home", { state: newProduct });
    });
};
   const { 
    register, 
    handleSubmit,
    formState: { errors } 
  } = useForm({
      resolver: yupResolver(ProductSchema),
    });
    
  return (
    // <div>
    //   <div className="flex flex-col gap-4 justify-center items-center" style={{ margin: "20px" }}>
    //     <h1 className="font-bold text-3xl mb-4 flex items-center justify-center">
    //       Product List
    //     </h1>
    //     <button className="border cursor-pointer rounded-lg bg-cyan-300 w-100" style={{ padding: "10px" }} onClick={() => navigate("/home")}>Back</button>
    //   </div>
    //   <div className='flex flex-col w-fit gap-5' style={{ padding: "40px" }}>
    //     <label>Title</label>
    //     <input type="text" placeholder="Enter Details" className='border rounded-lg' style={{ padding: "4px" }} value={title} onChange={(e)=>setTitle(e.target.value)}/>
    //     <label>Description</label>
    //     <input type="text" placeholder="Enter Details" className='border rounded-lg' style={{ padding: "4px" }} value={description} onChange={(e)=>setDescription(e.target.value)}/>
    //     <label>Image</label>
    //     <input type="text" placeholder="Enter Details" className='border rounded-lg' style={{ padding: "4px" }} value={image} onChange={(e)=>setImage(e.target.value)}/>
    //     <label>Price</label>
    //     <input type="number" placeholder="Enter Details" className='border rounded-lg' style={{ padding: "4px" }} value={price} onChange={(e)=>setPrice(e.target.value)}/>
    //     <label>Rating</label>
    //     <input type="number" placeholder="Enter Details" className='border rounded-lg' style={{ padding: "4px" }} value={rating} onChange={(e)=>setRating(e.target.value)}/>
    //     <label>Category</label>
    //     <input type="text" placeholder="Enter Details" className='border rounded-lg' style={{ padding: "4px" }} value={category} onChange={(e)=>setCategory(e.target.value)}/>
    //     <label>Id</label>
    //     <input type="number" placeholder="Enter Details" className='border rounded-lg' style={{ padding: "4px" }} value={id} onChange={(e)=>setId(e.target.value)}/>
       
    //   </div>
    //   <div>
    //     <button className='border cursor-pointer rounded-lg bg-cyan-300 w-100' onClick={handleAddProduct} style={{ padding: "10px", marginLeft: "40px" }}>Add Product</button>
    //   </div>
    // </div>

    <div className="flex flex-col gap-10 justify-center items-center min-h-screen rounded-lg shadow-lg">
      <h1 className='text-3xl font-bold'>Add Product</h1>
       <form className="flex flex-col gap-3 border rounded-2xl"  onSubmit={handleSubmit(onSubmit)} style={{ padding: "20px" }}>
        <Input
          label="Title:"
          type="text" 
          register={register}
          name="title"
          errors={errors}
          placeholder="Enter product title" 
        />

        <Input
          label="Description:"
          type="text" 
          register={register}   
          name="description"
          errors={errors}       
          placeholder="Enter product description" 
        />  
        <Input
          label="Price:"
          type="number"
          register={register}
          name="price"
          errors={errors}   
          placeholder="Enter product price"
        />
        <Input
          label="Image URL:"
          type="text"
          register={register}
          name="image"
          errors={errors}
          placeholder="Enter product image URL"
        />
        <Input
          label="Rating:"
          type="number"
          register={register}
          name="rating"
          errors={errors}
          placeholder="Enter product rating"
        />
        <Input
          label="Category:"
          type="text"
          register={register}
          name="category"
          errors={errors}
          placeholder="Enter product category"
        />
        <button className='border cursor-pointer rounded-lg bg-cyan-300 w-100' type='Submit' style={{ padding: "10px", marginLeft: "40px" , marginTop:"10px"}}>Add Product</button>
       </form>
       <button className="w-100 border cursor-pointer rounded-lg bg-amber-400" style={{ padding: "10px" }} onClick={() => navigate("/home")}>Back</button>
    </div>
  )
}

export default Add