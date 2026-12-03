import { useState, useEffect } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../Context/AuthContext";
import { toast } from "react-toastify";
import { Logo } from "./logo";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  const { isAuth, user, logout } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleLogout = () => {
    logout();
    toast.success("Logout Successfully");
    navigate("/login", { replace: true });
  };

  const navLinkClass = ({ isActive }) =>
    `relative py-1 transition-colors duration-300 after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-full after:h-[2px] after:bg-teal-500 after:origin-left after:transition-transform after:duration-300 after:ease-out ${
      isActive
        ? "text-black font-medium after:scale-x-100"
        : "text-slate-500 hover:text-black after:scale-x-0 hover:after:scale-x-100"
    }`;

  const mobileNavLinkClass = ({ isActive }) =>
    `relative w-fit py-1 transition-colors duration-300 after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-full after:h-[2px] after:bg-teal-500 after:origin-left after:transition-transform after:duration-300 after:ease-out ${
      isActive
        ? "text-black font-medium after:scale-x-100"
        : "text-slate-500 hover:text-black after:scale-x-0 hover:after:scale-x-100"
    }`;

  return (
    <>
      <div
        className={`bg-teal-500 text-gray-100 text-xs flex justify-center font-bold p-2 transition-all duration-300 ${
          isScrolled
            ? "opacity-0 -translate-y-5 pointer-events-none"
            : "opacity-100 translate-y-0"
        }`}
      >
        SK Ji Computer Coaching Classes & Institute Pvt. Ltd.
      </div>

      <div
        className={`w-full bg-white z-50 transition-all duration-300 ${
          isScrolled ? "fixed top-0 left-0 shadow-sm" : "relative"
        }`}
      >
        <nav className="flex items-center justify-between md:px-30 px-6 py-4">
          <Link to="/" className="flex items-center gap-3">
            <Logo />
          </Link>

          {isAuth ? (
            <Link to="/Profile" className="relative group md:hidden z-10 left-10">
              <div className="w-8 h-8 rounded-full bg-teal-500 text-white flex items-center justify-center uppercase font-semibold cursor-pointer">
                {user?.name?.[0] || "U"}
              </div>
              <span
                className="absolute -bottom-8 left-1/2 -translate-x-1/2 
                 whitespace-nowrap rounded px-2 text-xs text-black border 
                opacity-0 group-hover:opacity-100 transition tracking-wider"
              >
                Profile
              </span>
            </Link>
          ) : (
            <h1></h1>
          )}

          <div className="hidden md:flex gap-10 font-light text-slate-500 items-center">
            {!isAuth ? (
              <>
                <NavLink to="/" end className={navLinkClass}>
                  Home
                </NavLink>
                <NavLink to="/about" className={navLinkClass}>
                  About Us
                </NavLink>
                <NavLink to="/services" className={navLinkClass}>
                  Services
                </NavLink>
                <NavLink to="/blog" className={navLinkClass}>
                  Blog
                </NavLink>
                <NavLink to="/login" className={navLinkClass}>
                  Login
                </NavLink>
                <NavLink
                  to="/contact"
                  className={({ isActive }) =>
                    `px-4 py-2 border border-teal-500 flex justify-center items-center transition-colors duration-300 ${
                      isActive
                        ? "bg-teal-500 text-white font-medium"
                        : "hover:bg-teal-500 hover:text-white"
                    }`
                  }
                >
                  Contact Us
                </NavLink>
              </>
            ) : (
              <div className="flex items-center gap-6">
                <NavLink to="/about" className={navLinkClass}>
                  About Us
                </NavLink>
                <NavLink to="/blog" className={navLinkClass}>
                  Blog
                </NavLink>
                <NavLink to="/contact" className={navLinkClass}>
                  Contact Us
                </NavLink>
                <NavLink
                  to="/PrimeCourse"
                  className={({ isActive }) =>
                    `px-4 py-2 border border-teal-500 transition-colors duration-300 ${
                      isActive
                        ? "bg-teal-500 text-white font-medium"
                        : "hover:bg-teal-500 hover:text-white"
                    }`
                  }
                >
                  Prime Course
                </NavLink>
                <NavLink to="/dashboard" className={navLinkClass}>
                  Free Course
                </NavLink>

                <button
                  onClick={handleLogout}
                  className="hover:text-black cursor-pointer"
                >
                  Logout
                </button>
                <Link to="/profile" className="relative group">
                  <div className="w-9 h-9 rounded-full bg-teal-500 text-white flex items-center justify-center uppercase font-semibold cursor-pointer">
                    {user?.name?.[0] || "U"}
                  </div>
                  <span
                    className="absolute -bottom-8 left-1/2 -translate-x-1/2 
                 whitespace-nowrap rounded px-2 text-xs text-black border 
                opacity-0 group-hover:opacity-100 transition tracking-wider"
                  >
                    Profile
                  </span>
                </Link>
              </div>
            )}
          </div>

          <button
            className="md:hidden text-3xl cursor-pointer font-bold"
            onClick={() => setOpen(!open)}
          >
            {open ? "✕" : "☰"}
          </button>
        </nav>

        {open && (
          <div className="md:hidden bg-white w-full px-6 py-4 flex flex-col gap-4 font-light text-slate-500 shadow-lg">
            {!isAuth ? (
              <>
                <NavLink
                  to="/"
                  end
                  className={mobileNavLinkClass}
                  onClick={() => setOpen(false)}
                >
                  Home
                </NavLink>
                <NavLink
                  to="/about"
                  className={mobileNavLinkClass}
                  onClick={() => setOpen(false)}
                >
                  About Us
                </NavLink>
                <NavLink
                  to="/services"
                  className={mobileNavLinkClass}
                  onClick={() => setOpen(false)}
                >
                  Services
                </NavLink>
                <NavLink
                  to="/blog"
                  className={mobileNavLinkClass}
                  onClick={() => setOpen(false)}
                >
                  Blog
                </NavLink>
                <NavLink
                  to="/login"
                  className={mobileNavLinkClass}
                  onClick={() => setOpen(false)}
                >
                  Login
                </NavLink>
              </>
            ) : (
              <>
                <NavLink
                  to="/about"
                  className={mobileNavLinkClass}
                  onClick={() => setOpen(false)}
                >
                  About Us
                </NavLink>
                <NavLink
                  to="/blog"
                  className={mobileNavLinkClass}
                  onClick={() => setOpen(false)}
                >
                  Blog
                </NavLink>
                <NavLink
                  to="/PrimeCourse"
                  className={mobileNavLinkClass}
                  onClick={() => setOpen(false)}
                >
                  Prime Course
                </NavLink>
                <NavLink
                  to="/dashboard"
                  className={mobileNavLinkClass}
                  onClick={() => setOpen(false)}
                >
                  Free Course
                </NavLink>

                <button
                  onClick={handleLogout}
                  className="text-left hover:text-black cursor-pointer"
                >
                  Logout
                </button>
              </>
            )}

            <NavLink
              to="/contact"
              onClick={() => setOpen(false)}
              className={({ isActive }) =>
                `px-4 py-2 border border-teal-500 flex justify-center items-center transition-colors duration-300 ${
                  isActive
                    ? "bg-teal-500 text-white font-medium"
                    : "hover:bg-teal-500 hover:text-white"
                }`
              }
            >
              Contact Us
            </NavLink>
          </div>
        )}
      </div>
    </>
  );
}