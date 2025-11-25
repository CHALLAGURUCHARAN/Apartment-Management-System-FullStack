import { useState, useEffect } from "react";
import API from "../api";
import { useParams, useNavigate } from "react-router-dom";

export default function EditRequest() {
  const { id } = useParams();
  const [title, setTitle] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    API.get(`/requests/${id}`).then((res) => {
      setTitle(res.data.title);
    });
  }, []);

  const update = async () => {
    await API.put(`/requests/${id}`, {
      title,
      description: "",
      category: "",
      priority: "Low",
      status: "pending"
    });
    navigate("/requests");
  };

  return (
    <div style={{ padding: 20,maxWidth: 600, margin: "30px auto",backgroundColor:"lightgrey"}}>
      <h2>Edit Request</h2>

      <input 
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Title"
      /><br/><br/>

      <button onClick={update}>Update</button>
    </div>
  );
}
