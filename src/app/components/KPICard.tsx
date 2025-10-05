import { ArrowUp, ArrowDown } from 'lucide-react';
import React from 'react';

// Define the "parameters" for our component using a TypeScript interface
interface KPICardProps {
  title: string;
  value: string;
  trend: string | null;
  trendDirection: 'up' | 'down' | null;
  note: string;
}

const KPICard: React.FC<KPICardProps> = ({ title, value, trend, trendDirection, note }) => {
  const isUp = trendDirection === 'up';
  
  // Determine the color for the trend text based on its direction
  const trendColor = isUp ? 'text-accent-green' : 'text-red-500';

  return (
    // We've added justify-between to push the top and bottom content apart
    // and a min-height to ensure the card has enough space for all content.
    <div className="bg-card-bg rounded-xl p-6 flex flex-col justify-between border border-border-color shadow-lg min-h-[150px]">
      
      {/* Top Section */}
      <div>
        <div className="text-sm font-medium text-text-secondary">{title}</div>
        <div className="text-3xl font-bold text-text-primary mt-2">{value}</div>
      </div>
      
      {/* Footer Section: Contains trend and note. */}
      <div className="flex items-center space-x-2 mt-4">
        {/* Conditionally render the trend info only if both trend and direction exist */}
        {trend && trendDirection && (
          <div className={`flex items-center text-sm font-semibold ${trendColor}`}>
            {isUp ? <ArrowUp className="w-4 h-4" /> : <ArrowDown className="w-4 h-4" />}
            <span>{trend}</span>
          </div>
        )}

        {/* The note will always be rendered, as it's not conditional */}
        <div className="text-xs text-text-secondary">{note}</div>
      </div>
    </div>
  );
};

export default KPICard;

