import { useState } from "react";
import axios from "axios";
import { Mail, Lock, User } from "lucide-react";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../Context/AuthContext";

const Login = () => {
  const [isSignup, setIsSignup] = useState(false);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const { login } = useAuth();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
     const API_URL = import.meta.env.VITE_API_URL;
console.log("Backend API URL:", API_URL);
const url = isSignup
  ? `${API_URL}/api/v1/register`
  : `${API_URL}/api/v1/login`;

      const payload = isSignup
        ? formData
        : { email: formData.email, password: formData.password };

      const res = await axios.post(url, payload);

      toast.success(res.data.message);

      login(res.data.token || "logged-in", res.data.user);

      navigate("/dashboard", { replace: true });

    } catch (err) {
      toast.error(err.response?.data?.message || "Something went wrong");
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4 py-10">
      <div className="bg-white w-full max-w-md p-8 rounded-2xl border">

        <h1 className="text-3xl text-teal-600 text-center">
          {isSignup ? "Create Account" : "Welcome Back"}
        </h1>

        <form onSubmit={handleSubmit} className="mt-8 space-y-5">

          {isSignup && (
            <div>
              <label className="block mb-1">Full Name</label>
              <div className="flex items-center border rounded-xl px-4 py-3">
                <User size={20} />
                <input
                  type="text"
                  name="name"
                  onChange={handleChange}
                  className="ml-3 w-full outline-none"
                  placeholder="Enter Your Name"
                  required
                />
              </div>
            </div>
          )}

          <div>
            <label className="block mb-1">Email</label>
            <div className="flex items-center border rounded-xl px-4 py-3">
              <Mail size={20} />
              <input
                type="email"
                name="email"
                onChange={handleChange}
                className="ml-3 w-full outline-none"
                placeholder="Enter Your Valid Email"
                required
              />
            </div>
          </div>

          <div>
            <label className="block mb-1">Password</label>
            <div className="flex items-center border rounded-xl px-4 py-3">
              <Lock size={20} />
              <input
                type="password"
                name="password"
                onChange={handleChange}
                className="ml-3 w-full outline-none"
                placeholder="Enter Your Strong Password"
                required
              />
            </div>
          </div>

          <button
           type="submit"
           disabled={loading}
          className="w-full cursor-pointer bg-teal-600 text-white py-3 rounded-xl flex items-center justify-center"
           >
          {loading ? (
            <span className="inline-block w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
           ) : (
           isSignup ? "Sign Up" : "Login"
           )}
          </button>

        </form>

        <p className="mt-6 text-center">
          {isSignup ? (
            <>
              Already have an account?{" "}
              <span
                onClick={() => setIsSignup(false)}
                className="text-teal-600 cursor-pointer"
              >
                Login
              </span>
            </>
          ) : (
            <>
              Don't have an account?{" "}
              <span
                onClick={() => setIsSignup(true)}
                className="text-teal-600 cursor-pointer"
              >
                Sign Up
              </span>
            </>
          )}
        </p>
      </div>
    </div>
  );
};

export default Login;
