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
import storeData from '@/data/store-revenue.json';

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

const StoreRevenueDistributionChart = () => {
  const data = {
    labels: storeData.labels,
    datasets: [
      {
        label: 'Revenue by Store',
        data: storeData.revenue,
        backgroundColor: [
            '#2f855a',
            '#38a169',
            '#48bb78',
            '#68d391',
            '#9ae6b4',
            '#c6f6d5',
            '#f0fff4',
        ],
        borderColor: '#2d3748',
        borderWidth: 1,
      },
    ],
  };

  const options = {
    indexAxis: 'y' as const,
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
                if (context.parsed.x !== null) {
                    label += new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR' }).format(context.parsed.x);
                }
                return label;
            }
        }
      }
    },
    scales: {
        x: {
            ticks: { color: '#e2e8f0' },
            grid: { color: '#4a5568' }
        },
        y: {
            ticks: { color: '#e2e8f0' },
            grid: { display: false }
        }
    }
  };

  return (
    <div className="bg-brand-secondary p-6 rounded-lg shadow-lg h-full flex flex-col">
       <h3 className="text-xl font-bold text-brand-text mb-4">Store Revenue Distribution</h3>
        <div className="flex-grow">
            <Bar options={options} data={data} />
        </div>
    </div>
  );
};

export default StoreRevenueDistributionChart;
