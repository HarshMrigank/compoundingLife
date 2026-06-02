import React from 'react';
import { Pencil, Trash2, TrendingUp, Star } from 'lucide-react';
import Card from '../ui/Card';
import ProgressBar from '../ui/ProgressBar';

const SkillCard = ({ skill, onEdit, onDelete, onLogPractice }) => {
  const { name, description, level, currentXp, nextLevelXp, category, icon } = skill;

  // Calculate percentage of progress to next level
  const progressPercentage = Math.min(100, Math.max(0, (currentXp / nextLevelXp) * 100));

  const getCategoryColor = (cat) => {
    switch (cat?.toLowerCase()) {
      case 'physical': return 'text-orange-500 bg-orange-500/10';
      case 'mental': return 'text-blue-500 bg-blue-500/10';
      case 'creative': return 'text-purple-500 bg-purple-500/10';
      case 'social': return 'text-pink-500 bg-pink-500/10';
      case 'professional': return 'text-emerald-500 bg-emerald-500/10';
      default: return 'text-indigo-500 bg-indigo-500/10';
    }
  };

  return (
    <Card className="hover:border-primary/50 transition-colors flex flex-col h-full group relative overflow-hidden">
      {/* Decorative gradient background based on level */}
      <div className="absolute top-0 right-0 -mt-4 -mr-4 w-24 h-24 bg-gradient-to-br from-primary/20 to-secondary/20 rounded-full blur-2xl z-0" />
      
      <div className="relative z-10 flex-1 flex flex-col">
        <div className="flex justify-between items-start mb-4">
          <div className="flex items-center gap-3">
            <div className={`p-3 rounded-xl flex items-center justify-center ${getCategoryColor(category)}`}>
              {icon ? (
                <span className="text-xl">{icon}</span>
              ) : (
                <Star size={20} />
              )}
            </div>
            <div>
              <h3 className="text-lg font-bold text-white">{name}</h3>
              <div className="flex items-center gap-2 mt-1">
                <span className="text-xs px-2 py-0.5 rounded-full bg-dark-lighter text-gray-400 border border-dark-lighter">
                  {category || 'General'}
                </span>
                <span className="text-xs font-medium text-primary flex items-center">
                  <TrendingUp size={12} className="mr-1" />
                  Lvl {level}
                </span>
              </div>
            </div>
          </div>
          
          <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
            <button 
              onClick={() => onEdit(skill)}
              className="p-1.5 text-gray-400 hover:text-white bg-dark hover:bg-dark-lighter rounded-lg transition-colors"
              title="Edit Skill"
            >
              <Pencil size={14} />
            </button>
            <button 
              onClick={() => onDelete(skill._id || skill.id)}
              className="p-1.5 text-gray-400 hover:text-red-500 bg-dark hover:bg-dark-lighter rounded-lg transition-colors"
              title="Delete Skill"
            >
              <Trash2 size={14} />
            </button>
          </div>
        </div>

        {description && (
          <p className="text-sm text-gray-400 mb-6 flex-1 line-clamp-2">
            {description}
          </p>
        )}

        <div className="mt-auto">
          <div className="flex justify-between items-end mb-2">
            <div className="text-xs text-gray-400">
              Progress to Lvl {level + 1}
            </div>
            <div className="text-xs font-semibold text-white">
              {currentXp} / {nextLevelXp} XP
            </div>
          </div>
          
          <ProgressBar 
            progress={progressPercentage} 
            color="primary" 
            size="md" 
            animated={true}
          />
          
          <button
            onClick={() => onLogPractice(skill._id || skill.id)}
            className="w-full mt-4 py-2 bg-dark-lighter hover:bg-primary hover:text-dark text-white font-medium rounded-lg text-sm transition-all duration-200 border border-gray-800 hover:border-primary flex items-center justify-center gap-2"
          >
            <TrendingUp size={16} />
            Log Practice Session
          </button>
        </div>
      </div>
    </Card>
  );
};

export default SkillCard;
