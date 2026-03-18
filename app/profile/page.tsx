import React from "react";
import Breadcrumbs from "../components/Breadcrumbs"
import { FiUser, FiMail, FiCalendar, FiShield } from "react-icons/fi";

const ProfilePage = () => {
  return (
    <div className="max-w-4xl mx-auto mt-10 p-6">
      {/* 1. Add the Breadcrumbs at the top */}
      <Breadcrumbs />

      {/* 2. Profile Card UI */}
      <div className="bg-white rounded-3xl shadow-xl shadow-indigo-100/50 border border-gray-100 overflow-hidden">
        {/* Header Decor */}
        <div className="h-32 bg-gradient-to-r from-indigo-500 to-purple-600"></div>
        
        <div className="px-8 pb-8">
          <div className="relative flex justify-between items-end -mt-12 mb-6">
            <div className="p-2 bg-white rounded-2xl shadow-lg">
              <div className="w-24 h-24 bg-indigo-100 rounded-xl flex items-center justify-center text-indigo-600">
                <FiUser size={48} />
              </div>
            </div>
            <button className="bg-indigo-600 text-white px-6 py-2 rounded-xl font-medium hover:bg-indigo-700 transition-all shadow-md">
              Edit Profile
            </button>
          </div>

          <h1 className="text-3xl font-bold text-gray-800">John Doe</h1>
          <p className="text-gray-500 mb-8 font-medium italic">Administrator</p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="flex items-center gap-4 p-4 bg-gray-50 rounded-2xl border border-gray-100 transition-all hover:border-indigo-200">
              <div className="p-3 bg-white rounded-xl text-indigo-500 shadow-sm"><FiMail size={20} /></div>
              <div>
                <p className="text-xs text-gray-400 uppercase font-bold tracking-wider">Email Address</p>
                <p className="text-gray-700 font-medium">john.doe@example.com</p>
              </div>
            </div>

            <div className="flex items-center gap-4 p-4 bg-gray-50 rounded-2xl border border-gray-100 transition-all hover:border-indigo-200">
              <div className="p-3 bg-white rounded-xl text-indigo-500 shadow-sm"><FiShield size={20} /></div>
              <div>
                <p className="text-xs text-gray-400 uppercase font-bold tracking-wider">Access Level</p>
                <p className="text-gray-700 font-medium">Full Access</p>
              </div>
            </div>

            <div className="flex items-center gap-4 p-4 bg-gray-50 rounded-2xl border border-gray-100 transition-all hover:border-indigo-200">
              <div className="p-3 bg-white rounded-xl text-indigo-500 shadow-sm"><FiCalendar size={20} /></div>
              <div>
                <p className="text-xs text-gray-400 uppercase font-bold tracking-wider">Joined Date</p>
                <p className="text-gray-700 font-medium">March 18, 2026</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;