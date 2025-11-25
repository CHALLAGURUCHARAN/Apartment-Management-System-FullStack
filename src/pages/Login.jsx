import React, { useState } from "react";
import API from "../api";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = async () => {
    try {
      const res = await API.post("/login", { email, password });
      localStorage.setItem("token", res.data.jwtToken);
      navigate("/requests");
    } catch (err) {
      console.error(err);
      alert("Login failed. Check email/password.");
    }
  };

  return (
    <div style={{ padding: 24, maxWidth: 420, margin: "30px auto",backgroundColor:"lightgrey"}}>
      <h2>Login</h2>
      <input placeholder="Email" value={email} onChange={(e)=>setEmail(e.target.value)} /><br/><br/>
      <input type="password" placeholder="Password" value={password} onChange={(e)=>setPassword(e.target.value)} /><br/><br/>
      <button onClick={handleLogin}>Login</button>
      <p style={{ marginTop: 12 }}>
        Don't have an account? <a href="/register">Register here</a>
      </p>
    </div>
  );
}