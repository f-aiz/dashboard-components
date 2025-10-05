'use client';

import React from 'react';
import { Bar } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';
import categoryData from '@/data/top-categories.json';

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

const TopPerformingCategoriesChart = () => {
  const data = {
    labels: categoryData.labels,
    datasets: [
      {
        label: 'Revenue',
        data: categoryData.revenue,
        backgroundColor: 'rgba(56, 161, 105, 0.6)',
        borderColor: '#38a169',
        borderWidth: 1,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false,
      },
      title: {
        display: false,
      },
      tooltip: {
        callbacks: {
            label: function(context: any) {
                let label = context.dataset.label || '';
                if (label) {
                    label += ': ';
                }
                if (context.parsed.y !== null) {
                    label += new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR' }).format(context.parsed.y);
                }
                return label;
            }
        }
      }
    },
    scales: {
        x: {
            ticks: { color: '#e2e8f0' },
            grid: { display: false }
        },
        y: {
            ticks: { color: '#e2e8f0' },
            grid: { color: '#4a5568' }
        }
    }
  };

  return (
    <div className="bg-brand-secondary p-6 rounded-lg shadow-lg h-full flex flex-col">
       <h3 className="text-xl font-bold text-brand-text mb-4">Top Performing Categories</h3>
       <div className="flex-grow">
        <Bar options={options} data={data} />
       </div>
    </div>
  );
};

export default TopPerformingCategoriesChart;
