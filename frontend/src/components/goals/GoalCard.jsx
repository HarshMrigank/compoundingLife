import React from 'react';
import { Pencil, Trash2, CheckCircle2, Calendar, Target } from 'lucide-react';
import Card from '../ui/Card';
import ProgressBar from '../ui/ProgressBar';

const GoalCard = ({ goal, onEdit, onDelete, onToggleStatus }) => {
  const { title, description, targetDate, status, progress, target, type } = goal;

  const isCompleted = status === 'completed';
  const progressPercent = target > 0 ? Math.min(100, Math.max(0, (progress / target) * 100)) : 0;
  
  // Format date safely
  const formattedDate = targetDate ? new Date(targetDate).toLocaleDateString(undefined, {
    year: 'numeric',
    month: 'short',
    day: 'numeric'
  }) : 'No date set';

  const getTypeColor = () => {
    switch(type?.toLowerCase()) {
      case 'habit': return 'text-purple-400 bg-purple-400/10 border-purple-500/20';
      case 'skill': return 'text-blue-400 bg-blue-400/10 border-blue-500/20';
      default: return 'text-primary bg-primary/10 border-primary/20';
    }
  };

  return (
    <Card className={`relative overflow-hidden transition-all duration-300 ${
      isCompleted 
        ? 'opacity-70 border-emerald-500/30' 
        : 'hover:border-primary/50'
    }`}>
      {isCompleted && (
        <div className="absolute top-0 right-0 p-4">
          <CheckCircle2 className="text-emerald-500" size={32} opacity={0.2} />
        </div>
      )}

      <div className="flex justify-between items-start mb-3">
        <div className="pr-8">
          <div className="flex items-center gap-2 mb-1">
            <span className={`text-[10px] uppercase font-bold px-2 py-0.5 rounded border ${getTypeColor()}`}>
              {type || 'General'}
            </span>
            <span className="flex items-center text-xs text-gray-400">
              <Calendar size={12} className="mr-1" />
              {formattedDate}
            </span>
          </div>
          <h3 className={`text-lg font-bold ${isCompleted ? 'text-gray-300 line-through decoration-emerald-500/50' : 'text-white'}`}>
            {title}
          </h3>
        </div>
        
        <div className="flex items-center gap-1">
          <button 
            onClick={() => onEdit(goal)}
            className="p-1.5 text-gray-500 hover:text-white transition-colors"
          >
            <Pencil size={14} />
          </button>
          <button 
            onClick={() => onDelete(goal._id || goal.id)}
            className="p-1.5 text-gray-500 hover:text-red-500 transition-colors"
          >
            <Trash2 size={14} />
          </button>
        </div>
      </div>

      {description && (
        <p className={`text-sm mb-4 line-clamp-2 ${isCompleted ? 'text-gray-500' : 'text-gray-400'}`}>
          {description}
        </p>
      )}

      <div className="mt-4">
        <div className="flex justify-between items-end mb-2">
          <div className="flex items-center text-sm font-medium text-gray-300">
            <Target size={14} className="mr-1.5 text-primary" />
            {progress} / {target}
          </div>
          <div className="text-xs font-semibold text-primary">
            {Math.round(progressPercent)}%
          </div>
        </div>
        
        <ProgressBar 
          progress={progressPercent} 
          color={isCompleted ? 'success' : 'primary'} 
          size="sm" 
        />
      </div>

      <button
        onClick={() => onToggleStatus(goal._id || goal.id, isCompleted ? 'active' : 'completed')}
        className={`w-full mt-5 py-2 rounded-lg text-sm font-medium transition-all duration-200 border flex items-center justify-center gap-2
          ${isCompleted 
            ? 'bg-dark border-emerald-500/20 text-emerald-500 hover:bg-dark-lighter' 
            : 'bg-dark-lighter border-gray-700 text-gray-300 hover:text-white hover:border-primary/50'
          }`}
      >
        <CheckCircle2 size={16} className={isCompleted ? 'text-emerald-500' : ''} />
        {isCompleted ? 'Mark as Active' : 'Mark as Completed'}
      </button>
    </Card>
  );
};

export default GoalCard;
