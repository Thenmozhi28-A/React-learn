//  const handleClick = (data) => {

//     const storedEmail = localStorage.getItem("userEmail");
//     const storedPassword = localStorage.getItem("userPassword");
//     if (data.email === storedEmail && data.password === storedPassword) {
//       alert("Login Successfully!");
//       navigate("/dashboard");
//     } else {
//       alert("Invalid email or password. Please try again.");
//     }
    
//     console.log({ email, password });


//  }

//     const navigate = useNavigate();

// -------------------------------------

//     const storedEmail = localStorage.getItem("userEmail");
//     const storedPassword = localStorage.getItem("userPassword");

//     if (email === storedEmail && password === storedPassword) {
//       alert("Login Successfully!");
//       navigate("/dashboard");
//     } else {
//       alert("Invalid email or password. Please try again.");
//     }


import React from "react";
import Input from "../components/Input";
import Button from "../components/Button";
import { useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { SigninSchema } from "../validation/yup";

const Signin = () => {
  
// const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
 const { 
  register, 
  handleSubmit,
  formState: { errors } 
} = useForm({
    resolver: yupResolver(SigninSchema),
  });

  
  const navigate = useNavigate();

  const onSubmit = (data) => {

    const storedUser = JSON.parse(localStorage.getItem("user"));
    
    // if (email === storedUser.email && password === storedUser.password) {
    //   alert("Login Successfully!");
    //   navigate("/dashboard");
    // } else {
    //   alert("Invalid email or password. Please try again.");
    // }

      if (storedUser && data.email === storedUser.email && data.password === storedUser.password) {
      alert("Login Successfully!");
      navigate("/dashboard");
    } else {
      alert("Invalid email or password. Please try again.");
    }

    console.log({ data});
  };

  return (
    <div className="flex flex-col justify-center items-center min-h-screen rounded-lg shadow-lg">
            <h1 className="text-3xl font-bold"style={{ paddingBottom: "20px" }}>Login</h1>

      <form className="flex flex-col gap-3 border-2 border-fuchsia-400 rounded-2xl w-100 h-80"  onSubmit={handleSubmit(onSubmit)} style={{ padding: "20px" }}>
        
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

        <Button
          text="Submit"
          bgcolor="green"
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

        <Input
          label="Password:"
          name="password"
          type="password"
          placeholder="Enter your password"
          register={register}
          errors={errors}
        />

        <Button
          text="Submit"
          bgcolor="pink"
          border="none"
          color="black"
          width={357}
          marginTop={20}
        />
      </form>
    </div>
  );
};

export default Signin;
