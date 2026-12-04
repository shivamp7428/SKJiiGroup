import { useEffect, useState } from "react";
import Loader from "../Component/Loader";

const coursesData = [
  {
    name: "DCA",
    topics: [
      { title: "Introduction to Computers", content: "This is DCA Topic 1 content..." },
      { title: "MS Office Basics", content: "This is DCA Topic 2 content..." },
    ]
  },
  {
    name: "Tally Prime",
    topics: [
      { title: "Tally Installation", content: "Tally Prime Topic 1 content..." },
      { title: "Accounting Basics", content: "Tally Prime Topic 2 content..." },
    ]
  },
  {
    name: "PGDCA",
    topics: [
      { title: "PGDCA Overview", content: "PGDCA Topic 1 content..." },
      { title: "Advanced Concepts", content: "PGDCA Topic 2 content..." },
    ]
  },
  {
    name: "DSA",
    topics: [
      { title: "Introduction to Computers", content: "This is DCA Topic 1 content..." },
      { title: "MS Office Basics", content: "This is DCA Topic 2 content..." },
    ]
  },
  {
    name: "Data Prime",
    topics: [
      { title: "Tally Installation", content: "Tally Prime Topic 1 content..." },
      { title: "Accounting Basics", content: "Tally Prime Topic 2 content..." },
    ]
  },
  {
    name: "Computer",
    topics: [
      { title: "PGDCA Overview", content: "PGDCA Topic 1 content..." },
      { title: "Advanced Concepts", content: "PGDCA Topic 2 content..." },
    ]
  },
  {
    name: "program",
    topics: [
      { title: "Introduction to Computers", content: "This is DCA Topic 1 content..." },
      { title: "MS Office Basics", content: "This is DCA Topic 2 content..." },
    ]
  },
  {
    name: "Algorithm Prime",
    topics: [
      { title: "Tally Installation", content: "Tally Prime Topic 1 content..." },
      { title: "Accounting Basics", content: "Tally Prime Topic 2 content..." },
    ]
  },
  {
    name: "C++",
    topics: [
      { title: "PGDCA Overview", content: "PGDCA Topic 1 content..." },
      { title: "Advanced Concepts", content: "PGDCA Topic 2 content..." },
    ]
  },
  {
    name: "J++",
    topics: [
      { title: "Introduction to Computers", content: "This is DCA Topic 1 content..." },
      { title: "MS Office Basics", content: "This is DCA Topic 2 content..." },
    ]
  },
  {
    name: "HTML Prime",
    topics: [
      { title: "Tally Installation", content: "Tally Prime Topic 1 content..." },
      { title: "Accounting Basics", content: "Tally Prime Topic 2 content..." },
    ]
  },
  {
    name: "CSS",
    topics: [
      { title: "PGDCA Overview", content: "PGDCA Topic 1 content..." },
      { title: "Advanced Concepts", content: "PGDCA Topic 2 content..." },
    ]
  },
  {
    name: "Python",
    topics: [
      { title: "Introduction to Computers", content: "This is DCA Topic 1 content..." },
      { title: "MS Office Basics", content: "This is DCA Topic 2 content..." },
    ]
  },
  {
    name: "MongoDB Prime",
    topics: [
      { title: "Tally Installation", content: "Tally Prime Topic 1 content..." },
      { title: "Accounting Basics", content: "Tally Prime Topic 2 content..." },
    ]
  },
  {
    name: "MySQL",
    topics: [
      { title: "PGDCA Overview", content: "PGDCA Topic 1 content..." },
      { title: "Advanced Concepts", content: "PGDCA Topic 2 content..." },
    ]
  },
  {
    name: "GraphDB",
    topics: [
      { title: "Introduction to Computers", content: "This is DCA Topic 1 content..." },
      { title: "MS Office Basics", content: "This is DCA Topic 2 content..." },
    ]
  },
  {
    name: "OS Prime",
    topics: [
      { title: "Tally Installation", content: "Tally Prime Topic 1 content..." },
      { title: "Accounting Basics", content: "Tally Prime Topic 2 content..." },
    ]
  },
  {
    name: "COA",
    topics: [
      { title: "PGDCA Overview", content: "PGDCA Topic 1 content..." },
      { title: "Advanced Concepts", content: "PGDCA Topic 2 content..." },
    ]
  },
];

const Dashboard = () => {
  const [loading, setLoading] = useState(true);
  const [expandedCourse, setExpandedCourse] = useState(null);
  const [selectedTopic, setSelectedTopic] = useState(null);
  const [search, setSearch] = useState("");
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 800);
    return () => clearTimeout(timer);
  }, []);

  if (loading) return <Loader />;

  const toggleCourse = (courseName) => {
    setExpandedCourse(expandedCourse === courseName ? null : courseName);
  };

  const handleTopicClick = (topic) => {
    setSelectedTopic(topic);
    setMobileSidebarOpen(false);
  };

  const filteredCourses = coursesData.filter(course =>
    course.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="flex min-h-screen bg-slate-50 font-sans relative">
      {mobileSidebarOpen && (
        <div
          className="fixed inset-0 bg-black/40 z-40 md:hidden transition-opacity"
          onClick={() => setMobileSidebarOpen(false)}
        />
      )}

      <aside
        className={`
          fixed md:sticky md:top-0 left-0 inset-y-0 h-screen bg-white border-r border-slate-200 z-50
          w-72 shrink-0 transform transition-transform duration-300 ease-in-out flex flex-col min-h-0
          ${mobileSidebarOpen ? "translate-x-0" : "-translate-x-full"}
          md:translate-x-0
        `}
      >
        <div className="px-4 py-4 shrink-0 bg-white border-b border-slate-100 flex items-center gap-2">
          <div className="relative group flex-1">
            <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-slate-400">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </span>
            <input
              type="text"
              placeholder="Search courses..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-slate-100 border-none rounded-xl text-sm outline-none focus:ring-2 focus:ring-teal-500 transition-all"
            />
          </div>

          <button
            onClick={() => setMobileSidebarOpen(false)}
            className="md:hidden w-9 h-9 flex items-center justify-center rounded-xl text-slate-500 hover:text-slate-900 hover:bg-slate-100 transition-colors cursor-pointer shrink-0"
            aria-label="Close Sidebar"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <nav className="flex-1 min-h-0 overflow-y-auto px-4 py-3 pb-8 custom-scrollbar">
          {filteredCourses.length === 0 ? (
            <div className="text-center mt-10 text-slate-400 text-sm italic">No courses found</div>
          ) : (
            filteredCourses.map((course) => {
              const isExpanded = expandedCourse === course.name;
              return (
                <div key={course.name} className="mb-2">
                  <button
                    onClick={() => toggleCourse(course.name)}
                    className={`
                      w-full flex justify-between items-center px-4 py-3 rounded-xl transition-all duration-200 cursor-pointer
                      ${isExpanded ? "bg-teal-50 text-teal-700 shadow-sm" : "hover:bg-slate-50 text-slate-600"}
                    `}
                  >
                    <span className="font-medium text-sm">{course.name}</span>
                    <svg
                      className={`w-4 h-4 transition-transform duration-200 ${isExpanded ? "rotate-180" : ""}`}
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                    </svg>
                  </button>

                  {isExpanded && (
                    <div className="ml-4 mt-2 border-l-2 border-teal-100 space-y-1">
                      {course.topics.map((topic, idx) => (
                        <button
                          key={idx}
                          onClick={() => handleTopicClick(topic)}
                          className={`
                            w-full text-left px-5 py-2 text-xs transition-all cursor-pointer
                            ${selectedTopic?.title === topic.title
                              ? "text-teal-600 font-bold"
                              : "text-slate-500 hover:text-teal-500"}
                          `}
                        >
                          - {topic.title}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              );
            })
          )}
        </nav>
      </aside>

      <main className="flex-1 flex flex-col min-w-0">
        <header className="md:hidden flex items-center justify-between px-4 py-3 bg-white sticky top-0 z-20 border-b border-slate-100">
          <button
            onClick={() => setMobileSidebarOpen(!mobileSidebarOpen)}
            className="p-2 bg-teal-500 cursor-pointer text-white rounded-lg shadow-sm"
            aria-label="Toggle Courses Sidebar"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16m-7 6h7" />
            </svg>
          </button>
        </header>

        <div className="flex-1 p-4 sm:p-6 md:p-8 lg:p-12 bg-slate-50">
          {!selectedTopic ? (
            <div className="max-w-2xl mx-auto text-center py-12 md:py-20">
              <div className="w-20 h-20 md:w-24 md:h-24 bg-teal-100 text-teal-600 rounded-full flex items-center justify-center mx-auto mb-6">
                <svg className="w-10 h-10 md:w-12 md:h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
                  />
                </svg>
              </div>
              <h1 className="text-2xl sm:text-3xl font-black text-slate-800 mb-3">Master Your Skills</h1>
              <p className="text-sm sm:text-base text-slate-500 leading-relaxed">
                Welcome to your learning portal. Select a course from the sidebar to view detailed topics and start your journey today.
              </p>
            </div>
          ) : (
            <div className="max-w-4xl mx-auto">
              <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-5 sm:p-6 md:p-10">
                <div className="flex justify-between items-start gap-4 mb-6 border-b pb-6 border-slate-50">
                  <div>
                    <h4 className="text-teal-500 font-bold uppercase tracking-widest text-[10px] mb-1">Topic Lesson</h4>
                    <h1 className="text-xl sm:text-2xl md:text-3xl font-bold text-slate-800">{selectedTopic.title}</h1>
                  </div>
                  <button
                    onClick={() => setSelectedTopic(null)}
                    className="p-2 hover:bg-slate-100 rounded-full text-slate-400 transition-colors cursor-pointer shrink-0"
                    aria-label="Close Topic"
                  >
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </div>

                <div className="prose prose-teal max-w-none">
                  <p className="text-slate-600 leading-7 text-base sm:text-lg">
                    {selectedTopic.content}
                  </p>
                  <div className="mt-8 p-4 bg-slate-50 rounded-lg border-l-4 border-teal-500 italic text-slate-500 text-sm sm:text-base">
                    "Success is the sum of small efforts, repeated day in and day out."
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default Dashboard;