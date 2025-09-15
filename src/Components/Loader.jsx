// components/Loader.jsx
import React from "react";

const Loader = ({ text = "Loading...", overlay = false }) => {
  if (overlay) {
    // 🔹 Puri screen overlay loader
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
        <div className="bg-white/90 p-6 rounded-lg flex flex-col items-center gap-3 shadow-lg">
          <div className="w-12 h-12 border-4 border-t-blue-600 border-gray-200 rounded-full animate-spin" />
          <div className="text-sm text-gray-700">{text}</div>
        </div>
      </div>
    );
  }

  // 🔹 Sirf list ke andar loader (no overlay)
  return (
    <div className="flex flex-col items-center justify-center gap-3 py-10">
      <div className="w-10 h-10 border-4 border-t-blue-600 border-gray-200 rounded-full animate-spin" />
      <div className="text-sm text-gray-600">{text}</div>
    </div>
  );
};

export default Loader;
