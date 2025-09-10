import React from 'react';
import { BsCurrencyDollar, BsPeople, BsPersonPlus, BsBoxSeam } from 'react-icons/bs';

const MetricsCard = ({ title, value, icon, color, iconBg, trend, trendText }) => {
  const icons = {
    'dollar': <BsCurrencyDollar className="h-5 w-5" />,
    'people': <BsPeople className="h-5 w-5" />,
    'personPlus': <BsPersonPlus className="h-5 w-5" />,
    'box': <BsBoxSeam className="h-5 w-5" />
  };

  return (
    <div className="bg-white p-6 rounded-xl shadow">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-gray-500">{title}</p>
          <p className="mt-1 text-2xl font-semibold text-gray-900">{value}</p>
          {trend && (
            <p className={`mt-1 text-sm ${trend.startsWith('+') ? 'text-green-600' : 'text-red-600'}`}>
              {trend} <span className="text-gray-500">{trendText}</span>
            </p>
          )}
        </div>
        <div className={`p-3 rounded-lg ${iconBg} bg-opacity-10`}>
          <div className={`h-10 w-10 rounded-lg ${color} flex items-center justify-center`}>
            {icons[icon] || <BsBoxSeam className="h-5 w-5 text-white" />}
          </div>
        </div>
      </div>
    </div>
  );
};

export default MetricsCard;
