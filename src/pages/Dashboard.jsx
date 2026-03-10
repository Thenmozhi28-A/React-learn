import React from 'react'
import Button from "../components/Button";
import { useNavigate } from "react-router-dom";

const Dashboard = () => {


  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("user");
    alert("Logged out successfully!");
    navigate("/");
  };

  const moveToHome = () => {
    navigate("/home");
  }

  const moveToTodo = () => {
    navigate("/todo");
  }

  const moveToDummy = () => {
    navigate("/dummy");
  }

  const handleRtk = () => {
    navigate("/rtk");
  }

  const handelQuery = () => {
    navigate("/query");
  }

  return (
    <div className="flex flex-col gap-4 justify-center items-center min-h-screen rounded-lg shadow-lg">
      <h1 className='font-bold text-3xl' style={{ paddingBottom: "20px" }}>Welcome To this Page</h1>
      <div className='flex flex-row gap-10 border border-gray-500 p-10 items-center rounded-lg shadow-lg justify-center'>
        <Button text="Home" bgcolor="blue" color="white" onClick={moveToHome} width={200}></Button>
        <Button text="Todo" bgcolor="pink" color="black" onClick={moveToTodo} width={200}></Button>
        <Button text="Dummy" bgcolor="blue" color="white" onClick={moveToDummy} width={200}></Button>
        <Button text="Logout" bgcolor="black" color="white" onClick={handleLogout} width={200}></Button>
        <Button text="RTK" bgcolor="yellow" color="black" onClick={handleRtk} width={200}></Button>
        <Button text="Query" bgcolor='purple' color="white" onClick={handelQuery} width={200}></Button>


      </div>
    </div>
  )
}

export default Dashboard
