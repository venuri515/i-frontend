import React from 'react';
import { useNavigate } from 'react-router-dom';

export default function UserData() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user"));

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  if (!user) return null;

  return (
    <div className="flex items-center gap-4 bg-white/5 p-2 rounded-full border border-white/10">
      <img src={user.profilePic} alt="profile" className="w-8 h-8 rounded-full border border-blue-500" />
      <div className="hidden md:block">
        <p className="text-xs font-bold">{user.firstName}</p>
        <p className="text-[10px] text-gray-500 uppercase">{user.type}</p>
      </div>
      <button onClick={handleLogout} className="text-xs text-red-400 hover:text-red-300 px-2">
        Logout
      </button>
    </div>
  );
}