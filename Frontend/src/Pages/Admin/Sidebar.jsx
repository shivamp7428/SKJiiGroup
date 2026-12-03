import { NavLink, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { 
  LayoutDashboard, 
  BookOpen, 
  PlusCircle, 
  FileText, 
  MessageSquare, 
  LogOut,
  ShieldCheck
} from "lucide-react";

const Sidebar = () => {
  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem("adminToken");
    toast.success("Logged out successfully");
    navigate("/admin/login");
  };

  const navItems = [
    { to: "/admin/dashboard", label: "Dashboard", icon: LayoutDashboard },
    { type: "label", label: "Courses" },
    { to: "/admin/courses/add", label: "Add Course", icon: BookOpen },
    { to: "/admin/courses/topic", label: "Add Topic", icon: PlusCircle },
    { type: "label", label: "Blogs" },
    { to: "/admin/blogs", label: "Manage Blogs", icon: FileText },
    { type: "label", label: "Community" },
    { to: "/admin/community", label: "Feed", icon: MessageSquare },
  ];

  const activeStyle = "flex items-center gap-3 px-4 py-3 rounded-xl bg-teal-600 text-white shadow-lg shadow-teal-200 transition-all duration-300";
  const idleStyle = "flex items-center gap-3 px-4 py-3 rounded-xl text-slate-600 hover:bg-teal-50 hover:text-teal-600 transition-all duration-200";

  return (
    <div className="w-72 h-screen sticky top-0 bg-white/70 backdrop-blur-xl border-r border-slate-100 p-6 flex flex-col">
      <div className="flex items-center gap-3 px-2 mb-10">
        <div className="p-2 bg-teal-600 rounded-lg text-white">
          <ShieldCheck size={24} />
        </div>
        <h2 className="text-xl font-bold bg-gradient-to-r from-teal-600 to-emerald-600 bg-clip-text text-transparent">
          Admin Portal
        </h2>
      </div>

      <nav className="flex-1 space-y-1 overflow-y-auto">
        {navItems.map((item, index) => {
          if (item.type === "label") {
            return (
              <p key={`label-${index}`} className="text-[11px] uppercase tracking-widest text-slate-400 font-bold mt-6 mb-2 ml-4">
                {item.label}
              </p>
            );
          }

          return (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) => (isActive ? activeStyle : idleStyle)}
            >
              {({ isActive }) => (
                <>
                  <item.icon size={20} strokeWidth={isActive ? 2.5 : 2} />
                  <span className="font-medium">{item.label}</span>
                </>
              )}
            </NavLink>
          );
        })}
      </nav>

      <div className="pt-6 mt-6 border-t border-slate-100">
        <button
          onClick={logout}
          className="flex  cursor-pointer items-center gap-3 w-full px-4 py-3 rounded-xl text-rose-500 hover:bg-rose-50 transition-colors font-semibold"
        >
          <LogOut size={20} />
          Logout
        </button>
      </div>
    </div>
  );
};

export default Sidebar;