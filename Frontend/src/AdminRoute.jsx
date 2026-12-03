import { Routes, Route } from "react-router-dom";
import AdminLogin from "./Pages/Admin/Login";
import AdminDashboard from "./Pages/Admin/Dashboard";
import AdminProtected from "./Routes/AdminProtect";
import AdminPublicRoute from "./Routes/AdminPublic";
import AddCourse from "./Pages/Admin/Courses/CreateCourse";
import AddTopic from "./Pages/Admin/Courses/AddTopic";
import NotFound from './Pages/Admin/NotFound';

function Admin() {
  return (
    <Routes>
      <Route  path="*" element={<NotFound/>}/>

      <Route
        path="/login"
        element={
          <AdminPublicRoute>
            <AdminLogin />
          </AdminPublicRoute>
        }
      />

      <Route
        path="/dashboard"
        element={
          <AdminProtected>
            <AdminDashboard />
          </AdminProtected>
        }
      />

       <Route
        path="/courses/add"
        element={
          <AdminProtected>
            <AddCourse />
          </AdminProtected>
        }
      />
    <Route
     path="/courses/:courseId/topic"
    element={
      <AdminProtected>
       <AddTopic />
     </AdminProtected>
   }
 />

    </Routes>
  );
}

export default Admin;
