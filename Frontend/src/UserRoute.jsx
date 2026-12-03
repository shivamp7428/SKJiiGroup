import {  Routes, Route } from "react-router-dom";
import Navbar from "./Component/Navbar";
import Home from "./Pages/Home";
import Footer from "./Component/Footer";
import About from "./Pages/About";
import DCA from "./Pages/Course/DCA";
import PGDCA from "./Pages/Course/PGDCA";
import TallyPrimeCourse from "./Pages/Course/Tally";
import CCA from "./Pages/Course/CCA";
import ADCA from "./Pages/Course/ADCA";
import BasicComputerCourse from "./Pages/Course/BasicComputerCourse";
import Services from "./Pages/Services";
import ContactPage from "./Pages/Contact";
import Blog from "./Pages/Blog";
import BlogDetail from "./Pages/BlogDetail";
import Login from "./Pages/Login";
import PricingPage from "./Pages/Pricing";
import CommunityPage from "./Pages/Community";
import PrivacyPolicy from "./Pages/Privacy";
import Terms from "./Pages/Terms";
import Dashboard from "./Pages/Dashboard";
import PrivateRoute from "./routes/PrivateRoute"; 
import PublicRoute from "./Routes/PublicRoute";
import NotFound from './Component/NotFound';
import Profile from "./Pages/Profile";
import PrimeCourse from "./Pages/PrimeCourse";


function User() {
  return (<>
      <Navbar />
 <Routes>
  <Route path="*" element={<NotFound/>} />
  <Route path="/about" element={<About />} />
  <Route path="/dca" element={<DCA />} />
  <Route path="/pgdca" element={<PGDCA />} />
  <Route path="/tally" element={<TallyPrimeCourse />} />
  <Route path="/cca" element={<CCA />} />
  <Route path="/adca" element={<ADCA />} />
  <Route path="/basic" element={<BasicComputerCourse />} />
  <Route path="/contact" element={<ContactPage />} />
  <Route path="/blog" element={<Blog />} />
  <Route path="/blog/:id" element={<BlogDetail />} />

  <Route path="/pricing" element={<PricingPage />} />
    <Route
  path="/"
  element={
    <PublicRoute>
      <Home />
    </PublicRoute>
  }
/>
  <Route
  path="/services"
  element={
    <PublicRoute>
      <Services />
    </PublicRoute>
  }
/>
<Route
  path="/login"
  element={
    <PublicRoute>
      <Login />
    </PublicRoute>
  }
/>
 {/* Private Page */}
  <Route
    path="/dashboard"
    element={
      <PrivateRoute>
        <Dashboard />
      </PrivateRoute>
    }
  />

  <Route
    path="/community"
    element={
      <PrivateRoute>
        <CommunityPage />
      </PrivateRoute>
    }
  />
  <Route
    path="/profile"
    element={
      <PrivateRoute>
        <Profile/>
      </PrivateRoute>
    }
  />
  <Route
    path="/PrimeCourse"
    element={
      <PrivateRoute>
        <PrimeCourse/>
      </PrivateRoute>
    }
  />

  <Route path="/privacy" element={<PrivacyPolicy />} />
  <Route path="/term" element={<Terms />} />
</Routes>
    <Footer />
 
  </>
  );
}

export default User;
