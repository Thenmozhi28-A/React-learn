import React from 'react'
import { useNavigate } from "react-router-dom";
import { useState } from 'react';


const List = () => {

  const [title, setTitle] = useState("");
  
  const [completed, setCompleted] = useState(false);

  const navigate = useNavigate();

  const postTodo = () => {
    fetch("https://jsonplaceholder.typicode.com/todos", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        title,
        completed,
      })
    })
      .then(res => res.json())
      .then((newTodo) => {
        navigate("/todo", { state: newTodo });
      });
  }


  return (

    <div className='flex flex-col gap-4 justify-center items-center min-h-screen rounded-lg shadow-lg' style={{ margin: "20px", }}>
      <p className='text-4xl font-bold'style={{marginBottom:"10px"}}>Welcome to Todo Add Page</p>

      <button className=" cursor-pointer rounded-lg bg-cyan-300" onClick={() => navigate("/todo")} style={{ padding: "20px",marginBottom:"10px" }}>Back to Todo List</button>

      <div className='flex flex-col gap-4 w-96'>
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Enter Todo Title"
          className='border border-gray-500 rounded-lg '
          style={{ padding: "20px" }}
        />
        <select
          value={completed}
          onChange={(e) => setCompleted(e.target.value === "true")}
          className='border border-gray-500 rounded-lg'
          style={{ padding: "20px" }}

        >
          <option value={false}>Pending</option>
          <option value={true}>Completed</option>

        </select>

        <button className='border  border-gray-500 bg-amber-300 rounded-2xl w-97 cursor-pointe text-black' onClick={postTodo} style={{ padding: "20px", marginTop: "10px" }}>Add Todo</button>
      </div>
    </div>
  )
}

export default List
