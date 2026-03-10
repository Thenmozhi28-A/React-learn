import React, { useEffect, useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";

const Todo = () => {
  const [todos, setTodos] = useState([]);
  
  const navigate = useNavigate();

  const location = useLocation();

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/todos")
      .then(res => res.json())
      .then(data => setTodos(data));
  }, []);

  
    useEffect(() => {
      if (location.state) {
        setTodos(prev => [ location.state , ...prev]);
      }
    }, [location.state]);

  const deleteTodo = (id) => {
    setTodos(prev => prev.filter(todo => todo.id !== id));
  };

  return (

      <div className='flex flex-col gap-4 justify-center items-center min-h-screen rounded-lg shadow-lg' style={{margin:"30px"}}>
      <p className='text-4xl font-bold' style={{marginBottom:"10px"}}>Welcome to Todo page</p>
     <div className='flex flex-row gap-10' style={{marginBottom:"10px"}}>
         <button className=" cursor-pointer rounded-2xl bg-cyan-300 w-100 font-bold" onClick={() => navigate("/dashboard")} style={{ padding: "20px" }}>Back to Dashboard</button>
        <button className=' rounded-2xl w-100 cursor-pointer bg-blue-500 text-white font-bold' style={{padding:"20px"}} onClick={()=>navigate("/list")}>Add Todo</button>
     </div>
        <div className='w-3/4 flex flex-col mt-4 gap-10'>
            {todos.map((todo) => (
                <div key={todo.id} className='border border-gray-300 rounded-lg shadow-sm flex justify-between items-center cursor-pointer'style={{padding:"30px"}}  >
                    <div className="flex flex-col gap-5" onClick={() => navigate(`/update/${todo.id}`, { state: todo })}>
                        <p className='font-semibold'>Task: {todo.title}</p> 
                        <p>Status: {todo.completed ? "Completed" : "Pending"}</p>
                    </div>
                    <div className='flex flex-row gap-5 items-center'>   
                        {todo.completed ? (
                            <span className='text-green-500 font-bold'>✔️</span>
                        ) : (   
                            <span className='text-red-500 font-bold'>❌</span>
                        )}
                         <button className='border rounded-xl cursor-pointer' onClick={() => deleteTodo(todo.id)} style={{padding:"10px",}}>Delete</button>
                    </div>  
                        
                </div>
                
            )
            )}
           
        </div>


    </div>
  );
};

export default Todo;
