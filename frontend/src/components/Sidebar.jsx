import { FaChartLine, FaTable, FaCreditCard, FaGlasses, FaSyncAlt, FaCog, FaSignInAlt, FaUserPlus } from 'react-icons/fa';
import React from 'react';

const Sidebar = () => {
  return (
    <aside className="w-64 bg-white shadow-md flex flex-col">
      <div className="px-6 py-4 font-bold text-lg border-b">
        Soft UI Dashboard
      </div>
      <nav className="flex-1 overflow-y-auto py-4">
        <div className="px-4 space-y-1">
          <a href="#" className="flex items-center px-4 py-3 text-sm font-medium text-blue-600 bg-blue-50 rounded-lg">
            <FaChartLine className="mr-3 text-blue-500" />
            Dashboard
          </a>
          <a href="#" className="flex items-center px-4 py-3 text-sm font-medium text-gray-600 hover:bg-gray-100 rounded-lg">
            <FaTable className="mr-3 text-gray-400" />
            Tables
          </a>
          <a href="#" className="flex items-center px-4 py-3 text-sm font-medium text-gray-600 hover:bg-gray-100 rounded-lg">
            <FaCreditCard className="mr-3 text-gray-400" />
            Billing
          </a>
          <a href="#" className="flex items-center px-4 py-3 text-sm font-medium text-gray-600 hover:bg-gray-100 rounded-lg">
            <FaGlasses className="mr-3 text-gray-400" />
            Virtual Reality
          </a>
        </div>
        
        <div className="px-4 mt-8">
          <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Account pages</h3>
          <div className="mt-2 space-y-1">
            <a href="#" className="flex items-center px-4 py-3 text-sm font-medium text-gray-600 hover:bg-gray-100 rounded-lg">
              <FaSignInAlt className="mr-3 text-gray-400" />
              Sign In
            </a>
            <a href="#" className="flex items-center px-4 py-3 text-sm font-medium text-gray-600 hover:bg-gray-100 rounded-lg">
              <FaUserPlus className="mr-3 text-gray-400" />
              Sign Up
            </a>
          </div>
        </div>
      </nav>
      <div className="p-4 border-t">
        <div className="flex items-center">
          <div className="w-10 h-10 rounded-full bg-blue-500 flex items-center justify-center text-white font-bold">
            U
          </div>
          <div className="ml-3">
            <p className="text-sm font-medium text-gray-700">User Name</p>
            <p className="text-xs text-gray-500">Admin</p>
          </div>
          <button className="ml-auto p-1 rounded-full text-gray-400 hover:bg-gray-100 hover:text-gray-500">
            <FaCog className="h-5 w-5" />
          </button>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
