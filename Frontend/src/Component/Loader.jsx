import { useEffect, useState } from "react";
import { Logo } from "./logo";

export default function Loader() {
  const [hide, setHide] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setHide(true);
    }, 200);

    return () => clearTimeout(timer);
  }, []);

  return (
    <div
      className={`fixed inset-0 bg-white flex items-center justify-center transition-all duration-700 z-[9999] ${
        hide ? "opacity-0 pointer-events-none" : "opacity-100"
      }`}
    >
      <div className="flex flex-col items-center gap-4">
        <div className="w-15 h-15 border-4 border-gray-300 border-t-teal-500 border-b-teal-500 rounded-full animate-spin"></div>
        <Logo></Logo>
      </div>
    </div>
  );
}
