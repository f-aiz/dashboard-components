import React from 'react';
import { TrendingUp, BarChart, Server } from 'lucide-react';
import activityData from '@/data/recent-activity.json';

const iconMap = {
  sale: <TrendingUp className="w-5 h-5 text-green-400" />,
  forecast: <BarChart className="w-5 h-5 text-blue-400" />,
  system: <Server className="w-5 h-5 text-yellow-400" />,
};

const RecentActivityFeed = () => {
  return (
    <div className="bg-brand-secondary p-6 rounded-lg shadow-lg h-full">
      <h3 className="text-xl font-bold text-brand-text mb-4">Recent Activity</h3>
      <ul className="space-y-4">
        {activityData.map((item, index) => (
          <li key={index} className="flex items-start space-x-4">
            <div className="flex-shrink-0 mt-1">
              {iconMap[item.type as keyof typeof iconMap]}
            </div>
            <div>
              <p className="text-sm text-brand-text">{item.description}</p>
              <p className="text-xs text-gray-400">{item.timestamp}</p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default RecentActivityFeed;
