import React from 'react';

export const Input = ({ label, className = '', ...props }) => {
  return (
    <div className="flex flex-col">
      {label && <label className="text-xs font-semibold color:#6B7280 uppercase mb-1">{label}</label>}
      <input
        className={`w-full p-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white transition-shadow ${className}`}
        {...props}
      />
    </div>
  );
};

export const TextArea = ({ label, className = '', ...props }) => {
  return (
    <div className="flex flex-col">
      {label && <label className="text-xs font-semibold color:#6B7280 uppercase mb-1">{label}</label>}
      <textarea
        className={`w-full p-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white transition-shadow resize-none ${className}`}
        {...props}
      />
    </div>
  );
};