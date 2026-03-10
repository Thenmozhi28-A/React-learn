import React, { useState } from "react";
import { useNavigate, useLocation, useParams } from "react-router-dom";

const Update = () => {

  const navigate = useNavigate();
  const location = useLocation();
  const { id } = useParams();

  const [todo, setTodo] = useState(location.state);
  const [edit, setEdit] = useState(false);


  const patch = () => {
  fetch(`https://jsonplaceholder.typicode.com/todos/${id}`, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      title: todo.title,
    }),
  })
    .then((res) => res.json())
    .then((data) => {
      setTodo(data);     
      setEdit(false);   
    })
    .catch((err) => {
      console.error(err);
    });
};


  return (
    <div className="flex flex-col items-center gap-5 min-h-screen p-10" style={{ margin: "20px" }}>
      <h1 className="text-3xl font-bold" style={{paddingBottom:"20px"}}>Update Todo #{id}</h1>

      <button
        className=" px-4 py-2 rounded-xl w-50  bg-amber-950 font-bold text-white"
        onClick={() => navigate("/todo")} style={{ padding: "10px",marginBottom:"10px" }}
      >
        Back to Todo
      </button>
      {edit ? (

        <div className="flex flex-col gap-5 w-full border border-gray-300 rounded-2xl " style={{ padding: "50px"}}>
          <input
            type="text"
            className="border border-gray-400 px-4 py-2 rounded-xl w-full" style={{ padding: "20px" }}
            placeholder="Title"
            value={todo.title}
            onChange={(e) => setTodo({ ...todo, title: e.target.value })}
          />

          <button
            className=" px-4 py-2 rounded-xl w-50 bg-pink-300 cursor-pointer  font-bold"
            onClick={patch} style={{ padding: "10px" }}
          >
            Update
          </button>
        </div>

      ) : (
        <div className="flex flex-col gap-5 border rounded-2xl w-full" style={{ padding: "50px" }}>
          <h2 className="text-xl ">Title : {todo.title}</h2>
          {todo.completed ? (
            <span className='text-green-500 font-bold'>Status : ✔️</span>
          ) : (
            <span className='text-red-500 font-bold'>Status : ❌</span>
          )}
          <button
            className="px-4 py-2 rounded-xl w-50 bg-pink-300 cursor-pointer font-bold"
            onClick={() => setEdit(true)} style={{ padding: "10px" }}
          >
            Edit
          </button>

        </div>
      )}


    </div>
  );
}

export default Update;

