import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Requests from "./pages/Requests";
import Navbar from "./components/Navbar";
import AddRequest from "./pages/AddRequest";
import EditRequest from "./pages/EditRequest";

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" exact element={<Login />} />
        <Route path="/requests" element={<Requests />} />
         <Route path="/register" element={<Register />} />
        <Route path="/requests/add" element={<AddRequest />} />
        <Route path="/requests/edit/:id" element={<EditRequest />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;