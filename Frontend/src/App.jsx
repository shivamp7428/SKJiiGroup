import { BrowserRouter, Routes, Route } from "react-router-dom";
import Loader from "./Component/Loader";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import User from "./UserRoute";
import Admin from "./AdminRoute";

function App() {
  return (
    <>
      <BrowserRouter>
        <Loader />

        <Routes>
          {/* USER SIDE */}
          <Route path="/*" element={<User />} />

          {/* ADMIN SIDE */}
          <Route path="/admin/*" element={<Admin />} />
        </Routes>
      </BrowserRouter>

      <ToastContainer position="top-right" autoClose={2000} theme="light" />
    </>
  );
}

export default App;
