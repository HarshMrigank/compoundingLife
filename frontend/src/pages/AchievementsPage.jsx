import React from 'react';
import { Award, Lock, Star, Zap, Shield, Flame } from 'lucide-react';
import Card from '../components/ui/Card';

const AchievementsPage = () => {
  // Mock achievements data
  const achievements = [
    {
      id: 1,
      title: 'First Step',
      description: 'Log your very first habit.',
      icon: <Star size={24} />,
      color: 'text-yellow-400',
      bgColor: 'bg-yellow-400/10',
      borderColor: 'border-yellow-400/30',
      isUnlocked: true,
      unlockedAt: '2023-10-15',
      progress: 1,
      target: 1
    },
    {
      id: 2,
      title: 'On Fire',
      description: 'Maintain a 7-day streak on any habit.',
      icon: <Flame size={24} />,
      color: 'text-orange-500',
      bgColor: 'bg-orange-500/10',
      borderColor: 'border-orange-500/30',
      isUnlocked: true,
      unlockedAt: '2023-10-22',
      progress: 7,
      target: 7
    },
    {
      id: 3,
      title: 'Habit Master',
      description: 'Maintain a 30-day streak on any habit.',
      icon: <Award size={24} />,
      color: 'text-purple-500',
      bgColor: 'bg-purple-500/10',
      borderColor: 'border-purple-500/30',
      isUnlocked: false,
      progress: 14,
      target: 30
    },
    {
      id: 4,
      title: 'Skill Novice',
      description: 'Reach Level 5 in any skill.',
      icon: <Zap size={24} />,
      color: 'text-blue-500',
      bgColor: 'bg-blue-500/10',
      borderColor: 'border-blue-500/30',
      isUnlocked: true,
      unlockedAt: '2023-11-05',
      progress: 5,
      target: 5
    },
    {
      id: 5,
      title: 'Skill Adept',
      description: 'Reach Level 20 in any skill.',
      icon: <Shield size={24} />,
      color: 'text-emerald-500',
      bgColor: 'bg-emerald-500/10',
      borderColor: 'border-emerald-500/30',
      isUnlocked: false,
      progress: 12,
      target: 20
    },
    {
      id: 6,
      title: 'Polymath',
      description: 'Track 5 different skills at once.',
      icon: <Star size={24} />,
      color: 'text-indigo-500',
      bgColor: 'bg-indigo-500/10',
      borderColor: 'border-indigo-500/30',
      isUnlocked: false,
      progress: 3,
      target: 5
    }
  ];

  const unlockedCount = achievements.filter(a => a.isUnlocked).length;

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-white mb-1">Achievements</h1>
          <p className="text-gray-400">Badges earned through your hard work and dedication.</p>
        </div>
        <div className="bg-dark-lighter border border-gray-800 px-4 py-2 rounded-lg flex items-center gap-3">
          <Award className="text-yellow-400" size={24} />
          <div>
            <div className="text-xs text-gray-400 font-bold uppercase tracking-wider">Unlocked</div>
            <div className="text-xl font-bold text-white leading-none">{unlockedCount} <span className="text-gray-500 text-sm">/ {achievements.length}</span></div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {achievements.map((achievement) => (
          <Card 
            key={achievement.id}
            className={`relative overflow-hidden transition-all duration-300 ${
              achievement.isUnlocked 
                ? `border ${achievement.borderColor} bg-dark-lighter hover:shadow-[0_0_15px_rgba(255,255,255,0.05)]` 
                : 'border-gray-800 bg-dark opacity-60 grayscale hover:grayscale-0'
            }`}
          >
            {achievement.isUnlocked && (
              <div className={`absolute -right-10 -top-10 w-32 h-32 ${achievement.bgColor} rounded-full blur-2xl z-0`} />
            )}
            
            <div className="relative z-10 flex items-start gap-4">
              <div className={`p-4 rounded-2xl flex items-center justify-center shrink-0 ${
                achievement.isUnlocked ? `${achievement.bgColor} ${achievement.color}` : 'bg-gray-800 text-gray-500'
              }`}>
                {achievement.isUnlocked ? achievement.icon : <Lock size={24} />}
              </div>
              
              <div className="flex-1">
                <h3 className={`font-bold text-lg mb-1 ${achievement.isUnlocked ? 'text-white' : 'text-gray-400'}`}>
                  {achievement.title}
                </h3>
                <p className="text-sm text-gray-400 mb-3 line-clamp-2">
                  {achievement.description}
                </p>
                
                {!achievement.isUnlocked && (
                  <div>
                    <div className="flex justify-between text-xs mb-1">
                      <span className="text-gray-500">Progress</span>
                      <span className="text-gray-400 font-medium">{achievement.progress} / {achievement.target}</span>
                    </div>
                    <div className="w-full h-1.5 bg-gray-800 rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-gray-600 rounded-full" 
                        style={{ width: `${(achievement.progress / achievement.target) * 100}%` }}
                      ></div>
                    </div>
                  </div>
                )}
                
                {achievement.isUnlocked && achievement.unlockedAt && (
                  <div className="text-xs text-gray-500 font-medium">
                    Unlocked: {new Date(achievement.unlockedAt).toLocaleDateString()}
                  </div>
                )}
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default AchievementsPage;
