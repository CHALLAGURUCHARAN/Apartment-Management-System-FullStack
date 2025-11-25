import { useState } from "react";
import API from "../api";
import { useNavigate } from "react-router-dom";

export default function AddRequest() {
  const [title, setTitle] = useState("");
  const navigate = useNavigate();

  const create = async () => {
    await API.post("/requests", {
      title,
      description: "",
      category: "",
      priority: "Low"
    });
    navigate("/requests");
  };

  return (
    <div style={{ padding: 20,maxWidth:600,margin:"30px auto",backgroundColor:"lightgrey"}}>
      <h2>Create Request</h2>

      <input 
        placeholder="Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      /><br/><br/>

      <button onClick={create}>Save</button>
    </div>
  );
}