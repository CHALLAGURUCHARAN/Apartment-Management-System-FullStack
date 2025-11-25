import React, { useState } from "react";
import API from "../api";
import { useNavigate } from "react-router-dom";

export default function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const register = async () => {
    try {
      await API.post("/create-user", { name, email, password });
      alert("Registered! Please login.");
      navigate("/");
    } catch (err) {
      console.error(err);
      alert("Registration failed. " + (err.response?.data || ""));
    }
  };

  return (
    <div style={{ padding: 24, maxWidth: 420, margin: "30px auto",backgroundColor:"lightgrey"}}>
      <h2>Register</h2>
      <input placeholder="Name" value={name} onChange={(e)=>setName(e.target.value)} /><br/><br/>
      <input placeholder="Email" value={email} onChange={(e)=>setEmail(e.target.value)} /><br/><br/>
      <input type="password" placeholder="Password" value={password} onChange={(e)=>setPassword(e.target.value)} /><br/><br/>
      <button onClick={register}>Register</button>
    </div>
  );
}