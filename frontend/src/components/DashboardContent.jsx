import React from 'react';
import { FaRocket } from 'react-icons/fa';
import MetricsCard from './MetricsCard';
import rocketImage from '../assets/rocketimage.jpg';
import barGraph from '../assets/bar-graph.svg';
import lineGraph from '../assets/line-graph.svg';

const DashboardContent = () => {
  return (
    <div className="flex-1 flex flex-col overflow-y-auto">
      <div className="p-6 space-y-6">
        {/* Metrics Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <MetricsCard 
            title="Today's Money" 
            value="$53,000" 
            icon="dollar" 
            color="bg-blue-500"
            iconBg="bg-blue-100"
            trend="+55%"
            trendText="than last week"
          />
          <MetricsCard 
            title="Today's Users" 
            value="2,300" 
            icon="people" 
            color="bg-red-500"
            iconBg="bg-red-100"
            trend="+3%"
            trendText="than last month"
          />
          <MetricsCard 
            title="New Clients" 
            value="+3,052" 
            icon="personPlus" 
            color="bg-orange-500"
            iconBg="bg-orange-100"
            trend="-2%"
            trendText="than yesterday"
          />
          <MetricsCard 
            title="Total Sales" 
            value="$173,000" 
            icon="box" 
            color="bg-teal-500"
            iconBg="bg-teal-100"
            trend="+5%"
            trendText="than yesterday"
          />
        </div>

        {/* Middle Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white p-6 rounded-xl shadow">
            <h2 className="text-xl font-semibold mb-4">Soft UI Dashboard</h2>
            <div className="flex flex-col md:flex-row items-center">
              <div className="md:w-2/3 mb-4 md:mb-0 md:pr-6">
                <p className="text-gray-600 mb-4">
                  This is a great way to start building your next project. The Soft UI Dashboard provides you with all the components you need to build beautiful and functional web applications.
                </p>
                <div className="flex space-x-2">
                  <button className="px-4 py-2 bg-blue-500 text-white rounded-md text-sm font-medium hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500">
                    Get Started
                  </button>
                  <button className="px-4 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500">
                    Learn More
                  </button>
                </div>
              </div>
              <div className="md:w-1/3 flex justify-center">
                <div className="relative w-full h-48 md:h-full">
                  <img 
                    src={rocketImage} 
                    alt="Rocket" 
                    className="w-full h-full object-cover rounded-lg"
                  />
                  <div className="absolute -top-4 -right-4 bg-blue-500 text-white p-2 rounded-full">
                    <FaRocket className="h-5 w-5" />
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-blue-500 to-blue-700 p-6 rounded-xl shadow text-white">
            <h2 className="text-xl font-semibold mb-4">Work with the rockets</h2>
            <p className="mb-6 text-blue-100">
              Wealth creation is an evolutionarily recent positive-sum game. It is all about who take the opportunity first.
            </p>
            <button className="px-4 py-2 bg-white text-blue-600 rounded-md text-sm font-medium hover:bg-blue-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500">
              Read More
            </button>
          </div>
        </div>

        {/* Graphs Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white p-6 rounded-xl shadow">
            <h3 className="font-semibold mb-4">Monthly Sales</h3>
            <div className="h-48">
              <img src={barGraph} alt="Monthly Sales Bar Chart" className="w-full h-full" />
            </div>
          </div>

          <div className="bg-white p-6 rounded-xl shadow">
            <h3 className="font-semibold mb-4">Revenue Trend</h3>
            <div className="h-48">
              <img src={lineGraph} alt="Revenue Trend Line Chart" className="w-full h-full" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardContent;
