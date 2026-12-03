import Layout from "./Layout";
import { BookOpen, Newspaper, Users, ArrowUpRight } from "lucide-react"; // Optional: Use Lucide icons

const StatCard = ({ title, value, icon: Icon, color }) => (
  <div className="relative overflow-hidden bg-white/80 backdrop-blur-md border border-white/20 p-6 rounded-2xl shadow-xl transition-all hover:scale-[1.02]">
    <div className="flex justify-between items-start">
      <div>
        <p className="text-sm font-medium text-slate-500 uppercase tracking-wider">{title}</p>
        <h3 className="text-3xl font-extrabold mt-1 text-slate-800">{value}</h3>
      </div>
      <div className={`p-3 rounded-xl ${color} bg-opacity-10 text-xl`}>
        <Icon className={color.replace('bg-', 'text-')} size={24} />
      </div>
    </div>
    <div className="mt-4 flex items-center text-xs font-semibold text-emerald-500">
      <ArrowUpRight size={14} className="mr-1" />
      <span>+12% from last month</span>
    </div>
  </div>
);

const Dashboard = () => {

  const adminEmail = localStorage.getItem("adminToken");
  return (
    <Layout>
      <header className="mb-10">
        <h1 className="text-4xl font-black text-slate-800 tracking-tight">
          System <span className="text-teal-600">Overview</span>
        </h1>
      <p className="text-slate-500 mt-2">
        Welcome back, <b>Shivam</b>
     </p>
    </header>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <StatCard 
          title="Total Courses" 
          value="12" 
          icon={BookOpen} 
          color="bg-teal-500" 
        />
        <StatCard 
          title="Active Blogs" 
          value="08" 
          icon={Newspaper} 
          color="bg-indigo-500" 
        />
        <StatCard 
          title="Community Posts" 
          value="24" 
          icon={Users} 
          color="bg-rose-500" 
        />
      </div>

      <div className="mt-10 bg-white/50 backdrop-blur-sm rounded-2xl p-6 border border-slate-100 shadow-sm">
        <h3 className="text-lg font-bold text-slate-800 mb-4">Recent Activity</h3>
        <div className="space-y-4">
          {[1, 2, 3].map((i) => (
            <div key={i} className="flex items-center justify-between p-3 hover:bg-white/80 rounded-lg transition-colors cursor-pointer">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-slate-200" />
                <div>
                  <p className="text-sm font-semibold text-slate-700">New User Enrollment</p>
                  <p className="text-xs text-slate-500">2 minutes ago</p>
                </div>
              </div>
              <span className="text-xs font-bold text-teal-600 bg-teal-50 px-2 py-1 rounded">Success</span>
            </div>
          ))}
        </div>
      </div>
    </Layout>
  );
};

export default Dashboard;