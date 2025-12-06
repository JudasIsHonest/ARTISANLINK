import React from 'react';
import { Worker } from '../types';

interface WorkerCardProps {
  worker: Worker & { distance?: number };
  onClick: () => void;
}

const WorkerCard: React.FC<WorkerCardProps> = ({ worker, onClick }) => {
  return (
    <div 
      onClick={onClick} 
      className="flex items-center gap-4 rounded-xl bg-white p-4 shadow-sm cursor-pointer active:bg-gray-50 transition-colors duration-150"
    >
      <img src={worker.avatarUrl} alt={worker.name} className="w-14 h-14 rounded-full object-cover flex-shrink-0" />
      <div className="flex-1 min-w-0">
        <p className="text-gray-900 text-lg font-semibold truncate">{worker.name}</p>
        <p className="text-gray-500 text-sm truncate">{worker.role}</p>
      </div>
      {worker.distance !== undefined && (
        <p className="text-sm text-gray-600 font-medium whitespace-nowrap">
          {worker.distance.toFixed(1)} miles
        </p>
      )}
    </div>
  );
};

export default WorkerCard;