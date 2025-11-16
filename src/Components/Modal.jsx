import React from "react";

export default function Modal({ store, onClose }) {
  if (!store) return null;
  
  return (
    <div
      className="fixed inset-0 bg-[#f7f7f7b7] flex items-center justify-center z-100"
      onClick={onClose}
    >
      <div
        className="bg-white p-8 rounded-xl min-w-[320px] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <h2 className="text-2xl font-semibold text-gray-800 mb-2">{store.name}</h2>
        <p className="text-gray-500 mb-6">{store.desc}</p>
        <button 
          onClick={onClose}
          className="px-6 py-2 bg-teal-600 text-white rounded-lg font-semibold hover:bg-teal-700 transition-colors"
        >
          Close
        </button>
      </div>
    </div>
  );
}

