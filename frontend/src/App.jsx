import React from "react";
import Sidebar from "./components/Sidebar";
import Navbar from "./components/Navbar";
import MetricsCard from "./components/MetricsCard";
import DashboardContent from "./components/DashboardContent";

function App() {
  return (
    <div className="flex h-screen bg-gray-100">
      <Sidebar />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Navbar />
        <DashboardContent />
      </div>
    </div>
  );
}

export default App;
