import { useEffect, useState } from "react";
import API from "../api";
import { Link } from "react-router-dom";

export default function Requests() {
  const [requests, setRequests] = useState([]);

  const loadRequests = async () => {
    const res = await API.get("/requests");
    setRequests(res.data);
  };

  useEffect(() => {
    loadRequests();
  }, []);

  const deleteRequest = async (id) => {
    await API.delete(`/requests/${id}`);
    loadRequests();
  };

  return (
    <div style={{ padding: 20 , backgroundColor:"lightgrey"}}>
      <h2>Maintenance Requests</h2>

      <Link to="/requests/add">
        <button>Add New Request</button>
      </Link>

      <ul>
        {requests.map((req) => (
          <li key={req.request_id} style={{marginBottom:10}}>
            <b>{req.title}</b> — {req.status}
            
            <Link to={`/requests/edit/${req.request_id}`}>
              <button>Edit</button>
            </Link>

            <button onClick={() => deleteRequest(req.request_id)}>
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}