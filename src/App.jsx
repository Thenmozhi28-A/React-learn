import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Form from "./pages/Form";
import Signin from "./pages/Signin";
import Dashboard from "./pages/Dashboard";
import Home from "./pages/Home";
import Product from "./pages/Product";
import Add from "./pages/Add";
import Todo from "./pages/Todo";
import List from "./pages/List";
import Update from "./pages/Update";
import Dummy from "./pages/Dummy";
import Counter from "./pages/Counter";
import Query from "./pages/Query";

import ProtectedRoute from "./router/ProtectedRoute";

const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Form />} />
        <Route path="/signin" element={<Signin />} />
        
        <Route element={<ProtectedRoute/>}>
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/home" element={<Home />} />
        <Route path="/product/:id" element={<Product />} />
        <Route path="/add" element={<Add />} />
        <Route path="/todo" element={<Todo />} />
        <Route path="/list" element={<List />} />
        <Route path="/update/:id" element={<Update />} />
        <Route path="/dummy" element={<Dummy />} />
        <Route path="/rtk" element={<Counter />} />
        <Route path="/query" element={<Query />} />
    
        </Route>
      
      </Routes> 
     
    </BrowserRouter>
  );
};

export default App;
