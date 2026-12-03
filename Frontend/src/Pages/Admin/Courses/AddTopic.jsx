import { useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import { useParams } from "react-router-dom";
import Sidebar from "../Sidebar";
import { BookOpen, Type, AlignLeft, Send } from "lucide-react"; 

const AddTopic = () => {
  const { courseId } = useParams();
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [loading, setLoading] = useState(false);


  const submit = async () => {
    if (!title || !description) return toast.warning("Please fill all fields");
    setLoading(true);
    try {
      const token = localStorage.getItem("adminToken");
      await axios.post(`http://localhost:5000/api/v1/admin/courses/${courseId}/topics`,
            { title, description },
            {
             headers: {
             Authorization: `Bearer ${token}`,
         },
     }
);

      toast.success("Topic added successfully!");
      setTitle("");
      setDescription("");
    } catch (err) {
      toast.error(err.response?.data?.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen bg-[#f8fafc]">
      <Sidebar />

      <main className="flex-1 p-8 md:p-12">
        {/* Header Section */}
        <div className="max-w-3xl mx-auto mb-8">
          <h2 className="text-3xl font-black text-slate-800">
            Create New <span className="text-teal-600">Topic</span>
          </h2>
          <p className="text-slate-500 mt-2">Add a new lesson or module to your existing course.</p>
        </div>

        {/* Form Card */}
        <div className="max-w-3xl mx-auto bg-white/70 backdrop-blur-lg border border-white shadow-2xl rounded-3xl p-8 transition-all hover:shadow-teal-100/50">
          <div className="space-y-6">
            
            {/* Title Input */}
            <div className="space-y-2">
              <label className="flex items-center gap-2 text-sm font-bold text-slate-700 ml-1">
                <Type size={16} className="text-teal-600" />
                Topic Title
              </label>
              <input
                type="text"
                placeholder="e.g. Introduction to React Hooks"
                className="w-full px-5 py-4 rounded-2xl bg-slate-50 border border-slate-200 focus:border-teal-500 focus:ring-4 focus:ring-teal-500/10 outline-none transition-all placeholder:text-slate-400 text-slate-700"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
              />
            </div>

            {/* Description Input */}
            <div className="space-y-2">
              <label className="flex items-center gap-2 text-sm font-bold text-slate-700 ml-1">
                <AlignLeft size={16} className="text-teal-600" />
                Description
              </label>
              <textarea
                placeholder="Describe what students will learn in this topic..."
                rows="6"
                className="w-full px-5 py-4 rounded-2xl bg-slate-50 border border-slate-200 focus:border-teal-500 focus:ring-4 focus:ring-teal-500/10 outline-none transition-all placeholder:text-slate-400 text-slate-700 resize-none"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
              />
            </div>

            {/* Submit Button */}
            <button
              onClick={submit}
              disabled={loading}
              className={`w-full group flex items-center justify-center gap-3 py-4 bg-teal-600 text-white font-bold rounded-2xl shadow-xl shadow-teal-200 hover:bg-teal-700 active:scale-[0.98] transition-all disabled:opacity-70`}
            >
              {loading ? (
                <div className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : (
                <>
                  <Send size={20} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                  Publish Topic
                </>
              )}
            </button>
          </div>
        </div>

        {/* Helpful Tip Footer */}
        <div className="max-w-3xl mx-auto mt-8 flex items-center gap-3 p-4 bg-amber-50 border border-amber-100 rounded-2xl text-amber-700 text-sm">
          <BookOpen size={18} />
          <p><strong>Pro-tip:</strong> Break complex topics into smaller descriptions to keep students engaged!</p>
        </div>
      </main>
    </div>
  );
};

export default AddTopic;