
// function Form() {
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [name, setName] = useState("");


//   const handleClick = (data) => {
//     // console.log({ name, email, password });

//     // localStorage.setItem("user", JSON.stringify({ name, email, password }));

//     localStorage.setItem("userEmail", data.email);
//     localStorage.setItem("userPassword", data.password);
//     localStorage.setItem("userName", data.name);
//     console.log(data);
//     alert("Form submitted!");

//     navigate('/signin');
//   };

//   const navigate = useNavigate();

   // localStorage.setItem("userEmail", email);
    // localStorage.setItem("userPassword", password);
    // localStorage.setItem("userName", name);



// import { useState } from "react";
import React from "react";
import Button from "../components/Button";
import Input from "../components/Input";
import { useNavigate } from "react-router-dom";
import { yupResolver } from "@hookform/resolvers/yup";
import { FormSchema } from "../validation/yup";
import { useForm } from "react-hook-form";


function Form() {

  // const [email, setEmail] = useState("");
  // const [password, setPassword] = useState("");
  // const [name, setName] = useState("");

   const {
    register,
      handleSubmit,
      // watch,
    formState: { errors },``
  } = useForm({
    resolver: yupResolver(FormSchema),
  });

  const navigate = useNavigate();

  const onSubmit = (data) => {
    localStorage.setItem("user", JSON.stringify(data));
    alert("Form submitted!");
    navigate("/signin");
  };

  // const watchEmail = watch("email");


  return (
    <div className="flex flex-col justify-center items-center min-h-screen rounded-lg shadow-lg" >
      <h1 className="text-3xl font-bold"style={{ paddingBottom: "20px" }}>Login</h1>
      <form className="flex flex-col gap-3 border-2 border-fuchsia-400 rounded-2xl w-100"  onSubmit={handleSubmit(onSubmit)} style={{ padding: "20px" }}>
        
        {/* <Input
          type="text"
          value={email}
          placeholder="Enter your email"
          onChange={(e) => setEmail(e.target.value)}
          Name="Email:"
        />

        <Input
          type="password"
          value={password}
          placeholder="Enter your password"
          onChange={(e) => setPassword(e.target.value)}
          Name="Password:"
        />

        <Input
          type="text"
          value={name}
          placeholder="Enter your username"
          onChange={(e) => setName(e.target.value)}
          Name="Username:"
        />

        <Button
          text="Submit"
          border="none"
          color="white"
          onClick={() => handleClick()}
        /> */}

          <Input
          label="Email:"
          name="email"
          type="text"
          placeholder="Enter your email"
          register={register}
          errors={errors}
        />

        {/* <p>Email: {watchEmail}</p> */}

        <Input
          label="Password:"
          name="password"
          type="password"
          placeholder="Enter your password"
          register={register}
          errors={errors}
        />

        <Input
          label="Username:"
          name="name"
          type="text"
          placeholder="Enter your username"
          register={register}
          errors={errors}
        />

        <Button text="Submit" border="none" color="black" bgcolor="pink" width={357} marginTop={20}/>

      </form>
    </div>
  );
}

export default Form;
