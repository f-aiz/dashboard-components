'use client';

import React, { useState } from 'react';
import { Line } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';
import salesData from '@/data/sales-overview.json';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

const SalesOverviewChart = () => {
  const [timeframe, setTimeframe] = useState<'last6M' | 'last1Y' | 'last2Y'>('last6M');

  const data = {
    labels: salesData[timeframe].labels,
    datasets: [
      {
        label: 'Monthly Revenue (in Lakhs)',
        data: salesData[timeframe].revenue,
        borderColor: '#38a169',
        backgroundColor: 'rgba(56, 161, 105, 0.2)',
        fill: true,
        tension: 0.4,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'top' as const,
        labels: {
            color: '#e2e8f0',
        }
      },
      title: {
        display: false,
      },
    },
    scales: {
        x: {
            ticks: { color: '#e2e8f0' },
            grid: { color: '#4a5568' }
        },
        y: {
            ticks: { color: '#e2e8f0' },
            grid: { color: '#4a5568' }
        }
    }
  };

  return (
    <div className="bg-brand-secondary p-6 rounded-lg shadow-lg h-full flex flex-col">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-xl font-bold text-brand-text">Sales Overview</h3>
        <div className="flex space-x-2">
          <button onClick={() => setTimeframe('last6M')} className={`px-3 py-1 text-sm rounded-md ${timeframe === 'last6M' ? 'bg-brand-highlight text-white' : 'bg-brand-accent text-gray-300'}`}>6M</button>
          <button onClick={() => setTimeframe('last1Y')} className={`px-3 py-1 text-sm rounded-md ${timeframe === 'last1Y' ? 'bg-brand-highlight text-white' : 'bg-brand-accent text-gray-300'}`}>1Y</button>
          <button onClick={() => setTimeframe('last2Y')} className={`px-3 py-1 text-sm rounded-md ${timeframe === 'last2Y' ? 'bg-brand-highlight text-white' : 'bg-brand-accent text-gray-300'}`}>2Y</button>
        </div>
      </div>
      <div className="flex-grow">
        <Line options={options} data={data} />
      </div>
    </div>
  );
};

export default SalesOverviewChart;
