import React from 'react';

export default function Loader() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[400px]">
      <div className="w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
      <p className="mt-4 text-gray-400 animate-pulse">Loading high-performance gear...</p>
    </div>
  );
}