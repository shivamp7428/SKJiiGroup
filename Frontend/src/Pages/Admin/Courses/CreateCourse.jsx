import { useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import Sidebar from '../Sidebar';
import { LayoutGrid, Crown, Sparkles, CheckCircle2 } from "lucide-react";

const CreateCourse = () => {
  const [title, setTitle] = useState("");
  const [isPrime, setIsPrime] = useState(false);
  const [loading, setLoading] = useState(false);

  const submit = async () => {
    if (!title) return toast.error("Course title is required");
    setLoading(true);
    try {
      const token = localStorage.getItem("adminToken");

      const course = await axios.post(
        "http://localhost:5000/api/v1/course/create",
        { title, isPrime },
        { headers: { Authorization: `Bearer ${token}` } }
      ); 
      localStorage.setItem("courseID" , course._id);
      toast.success("New course launched!");
      setTitle("");
      setIsPrime(false);
    } catch (err) {
      toast.error(err.response?.data?.message || "Creation failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen bg-[#f8fafc]">
      <Sidebar />

      <main className="flex-1 p-8 lg:p-16">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <header className="mb-12">
            <div className="flex items-center gap-3 mb-2 ">
              <div className="bg-teal-100 text-teal-600 p-2 rounded-lg">
                <LayoutGrid size={24} />
              </div>
              <span className="text-sm font-bold text-teal-600 uppercase tracking-widest">Content Creator</span>
            </div>
            <h1 className="text-4xl font-black  cursor-pointer text-slate-800">Launch <span className="text-teal-600">New Course</span></h1>
          </header>

          <div className="grid grid-cols-1 lg:grid-cols-5 gap-10">
            <div className="lg:col-span-3 space-y-8">
              <div className="bg-white p-8 rounded-2xl shadow-xl shadow-slate-200/60 border border-slate-100">
                <div className="space-y-6">
                  <div className="group">
                    <label className="block text-sm font-bold text-slate-700 mb-2 ml-1">Course Title</label>
                    <input
                      placeholder="Enter a catchy title..."
                      className="w-full px-6 py-4 bg-slate-50 border-2 border-transparent focus:border-teal-500/20 focus:bg-white focus:ring-4 focus:ring-teal-500/5 rounded-2xl outline-none transition-all text-slate-800 font-medium"
                      value={title}
                      onChange={(e) => setTitle(e.target.value)}
                    />
                  </div>

                  <div className="flex items-center justify-between p-5 bg-slate-50 rounded-2xl border border-slate-100 transition-all hover:border-teal-200">
                    <div className="flex items-center gap-4">
                      <div className={`p-3 rounded-xl transition-colors ${isPrime ? 'bg-amber-100 text-amber-600' : 'bg-slate-200 text-slate-500'}`}>
                        <Crown size={24} />
                      </div>
                      <div>
                        <p className="font-bold text-slate-800 text-sm">Prime Membership</p>
                        <p className="text-xs text-slate-500 font-medium">Exclusive to premium users</p>
                      </div>
                    </div>
                    
                    <button 
                      onClick={() => setIsPrime(!isPrime)}
                      className={`relative w-14 h-7 rounded-full transition-colors duration-300 ${isPrime ? 'bg-teal-600' : 'bg-slate-300'}`}
                    >
                      <div className={`absolute top-1 left-1 bg-white w-5 h-5 rounded-full shadow-md transition-transform duration-300 ${isPrime ? 'translate-x-7' : 'translate-x-0'}`} />
                    </button>
                  </div>

                  <button 
                    onClick={submit} 
                    disabled={loading}
                    className="w-full py-4 bg-slate-900 cursor-pointer hover:bg-teal-600 text-white font-bold rounded-2xl shadow-lg transition-all active:scale-[0.98] flex items-center justify-center gap-2 group disabled:opacity-50"
                  >
                    {loading ? "Launching..." : "Launch Course"}
                    {!loading && <Sparkles size={18} className="group-hover:animate-pulse" />}
                  </button>
                </div>
              </div>
            </div>

            <div className="lg:col-span-2">
              <div className="bg-gradient-to-br from-teal-600 to-emerald-700 p-8 rounded-2xl text-white shadow-xl shadow-teal-200 relative overflow-hidden">
                <div className="relative z-10">
                  <h3 className="text-xl font-bold mb-4">Quick Checklist</h3>
                  <ul className="space-y-4">
                    {[
                      "Short & descriptive title",
                      "Select Prime for paid content",
                      "Upload curriculum next",
                      "Publish to student app"
                    ].map((item, i) => (
                      <li key={i} className="flex items-center gap-3 text-teal-50 text-sm">
                        <CheckCircle2 size={18} className="text-teal-300" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-white/10 rounded-full blur-3xl" />
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default CreateCourse;