import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Target, TrendingUp, Award, Clock, ChevronRight } from 'lucide-react';
import { useHabitStore } from '../store/habitStore';
import { useSkillStore } from '../store/skillStore';
import { useGoalStore } from '../store/goalStore';
import { useAuth } from '../hooks/useAuth';
import Card from '../components/ui/Card';
import ProgressBar from '../components/ui/ProgressBar';

const DashboardPage = () => {
  const { user } = useAuth();
  
  // Stores
  const habits = useHabitStore((state) => state.habits);
  const fetchHabits = useHabitStore((state) => state.fetchHabits);
  const logHabit = useHabitStore((state) => state.logHabit);
  const skills = useSkillStore((state) => state.skills);
  const fetchSkills = useSkillStore((state) => state.fetchSkills);
  const goals = useGoalStore((state) => state.goals);
  const fetchGoals = useGoalStore((state) => state.fetchGoals);

  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      try {
        await Promise.all([
          fetchHabits(),
          fetchSkills(),
          fetchGoals()
        ]);
      } catch (error) {
        console.error("Failed to fetch dashboard data", error);
      } finally {
        setIsLoading(false);
      }
    };
    
    loadData();
  }, [fetchHabits, fetchSkills, fetchGoals]);

  // Derived data
  const today = new Date().toISOString().split('T')[0];
  
  // Get active habits and their completion status for today
  const activeHabits = habits.filter(h => h.isActive !== false);
  
  // Calculate completion stats for today
  const completedTodayCount = activeHabits.filter(h => {
    // Check if there's an entry for today
    return h.entries?.some(e => {
      const entryDate = new Date(e.date).toISOString().split('T')[0];
      return entryDate === today && e.completed;
    });
  }).length;
  
  const dailyProgress = activeHabits.length > 0 
    ? (completedTodayCount / activeHabits.length) * 100 
    : 0;

  // Active goals
  const activeGoals = goals.filter(g => g.status !== 'completed').slice(0, 3);

  // Top skills by level
  const topSkills = [...skills].sort((a, b) => b.level - a.level).slice(0, 3);

  const handleHabitToggle = async (habitId, isCompleted) => {
    try {
      await logHabit(habitId, {
        date: today,
        completed: !isCompleted, // Toggle
        notes: ''
      });
    } catch (error) {
      console.error("Failed to log habit", error);
    }
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header section */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
        <div>
          <h1 className="text-3xl font-bold text-white mb-1">
            Welcome back, {user?.username || 'Player'}! 🎮
          </h1>
          <p className="text-gray-400">Here's your current character status and daily quests.</p>
        </div>
      </div>

      {/* Main Stats Row */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="bg-gradient-to-br from-dark to-dark-lighter border-primary/20 relative overflow-hidden">
          <div className="absolute -right-6 -top-6 w-24 h-24 bg-primary/10 rounded-full blur-xl"></div>
          <div className="flex items-center justify-between mb-4 relative z-10">
            <h3 className="text-lg font-bold text-white flex items-center gap-2">
              <TrendingUp className="text-primary" size={20} />
              Daily Quests
            </h3>
            <span className="text-2xl font-bold text-white">{completedTodayCount}<span className="text-gray-500 text-lg">/{activeHabits.length}</span></span>
          </div>
          <ProgressBar progress={dailyProgress} color="primary" size="lg" animated />
          <p className="text-sm text-gray-400 mt-3 text-center">
            {dailyProgress === 100 ? "All quests complete! Outstanding! 🌟" : "Keep going to maximize today's XP!"}
          </p>
        </Card>

        <Card className="bg-gradient-to-br from-dark to-dark-lighter border-secondary/20 relative overflow-hidden">
          <div className="absolute -right-6 -top-6 w-24 h-24 bg-secondary/10 rounded-full blur-xl"></div>
          <div className="flex items-center justify-between mb-4 relative z-10">
            <h3 className="text-lg font-bold text-white flex items-center gap-2">
              <Award className="text-secondary" size={20} />
              Current Streak
            </h3>
            <span className="text-3xl font-bold text-white">12<span className="text-gray-500 text-lg ml-1">Days</span></span>
          </div>
          <div className="flex justify-between items-center mt-4">
            {[...Array(5)].map((_, i) => (
              <div key={i} className={`w-10 h-10 rounded-lg flex items-center justify-center text-lg ${i < 4 ? 'bg-secondary/20 border border-secondary/40 text-secondary' : 'bg-dark-lighter border border-gray-800 text-gray-600'}`}>
                🔥
              </div>
            ))}
          </div>
        </Card>

        <Card className="bg-gradient-to-br from-dark to-dark-lighter border-blue-500/20 relative overflow-hidden">
          <div className="absolute -right-6 -top-6 w-24 h-24 bg-blue-500/10 rounded-full blur-xl"></div>
          <div className="flex items-center justify-between mb-4 relative z-10">
            <h3 className="text-lg font-bold text-white flex items-center gap-2">
              <Target className="text-blue-500" size={20} />
              Active Goals
            </h3>
            <span className="text-2xl font-bold text-white">{activeGoals.length}</span>
          </div>
          <div className="space-y-3 mt-4">
            {activeGoals.length > 0 ? (
              activeGoals.map(goal => {
                const percent = goal.target > 0 ? (goal.progress / goal.target) * 100 : 0;
                return (
                  <div key={goal._id || goal.id} className="relative">
                    <div className="flex justify-between text-xs mb-1">
                      <span className="text-gray-300 truncate w-32">{goal.title}</span>
                      <span className="text-blue-400 font-medium">{Math.round(percent)}%</span>
                    </div>
                    <ProgressBar progress={percent} color="info" size="xs" />
                  </div>
                )
              })
            ) : (
              <p className="text-sm text-gray-400 text-center py-2">No active goals. Time to set some!</p>
            )}
          </div>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Today's Habits */}
        <Card className="flex flex-col">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl font-bold text-white flex items-center gap-2">
              <Clock className="text-emerald-400" size={24} />
              Today's Action Plan
            </h2>
            <Link to="/habits" className="text-sm text-gray-400 hover:text-primary flex items-center transition-colors">
              View All <ChevronRight size={16} />
            </Link>
          </div>
          
          <div className="space-y-3 flex-1">
            {activeHabits.length > 0 ? (
              activeHabits.map(habit => {
                const isCompleted = habit.entries?.some(e => {
                  const entryDate = new Date(e.date).toISOString().split('T')[0];
                  return entryDate === today && e.completed;
                });

                return (
                  <div 
                    key={habit._id || habit.id}
                    className={`flex items-center justify-between p-4 rounded-xl border transition-all ${
                      isCompleted 
                        ? 'bg-emerald-500/10 border-emerald-500/30' 
                        : 'bg-dark-lighter border-gray-800 hover:border-gray-600'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <button
                        onClick={() => handleHabitToggle(habit._id || habit.id, isCompleted)}
                        className={`w-6 h-6 rounded flex items-center justify-center transition-colors ${
                          isCompleted
                            ? 'bg-emerald-500 text-dark'
                            : 'border-2 border-gray-600 hover:border-primary text-transparent'
                        }`}
                      >
                        {isCompleted && (
                          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" className="w-4 h-4">
                            <polyline points="20 6 9 17 4 12" />
                          </svg>
                        )}
                      </button>
                      <div>
                        <span className={`font-medium block ${isCompleted ? 'text-emerald-400 line-through opacity-80' : 'text-white'}`}>
                          {habit.name}
                        </span>
                        {habit.category && (
                          <span className="text-[10px] uppercase text-gray-500 font-bold">{habit.category}</span>
                        )}
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold text-primary flex items-center gap-1 bg-primary/10 px-2 py-1 rounded">
                        +{habit.xpReward || 10} XP
                      </span>
                    </div>
                  </div>
                );
              })
            ) : (
              <div className="flex flex-col items-center justify-center py-8 text-center bg-dark-lighter rounded-xl border border-gray-800 h-full">
                <Target className="text-gray-600 mb-3" size={32} />
                <p className="text-gray-400">No habits set up yet.</p>
                <Link to="/habits" className="text-primary hover:underline mt-2 text-sm">Create your first habit</Link>
              </div>
            )}
          </div>
        </Card>

        {/* Top Skills */}
        <Card className="flex flex-col">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl font-bold text-white flex items-center gap-2">
              <Award className="text-purple-400" size={24} />
              Skill Progression
            </h2>
            <Link to="/skills" className="text-sm text-gray-400 hover:text-purple-400 flex items-center transition-colors">
              Skill Tree <ChevronRight size={16} />
            </Link>
          </div>
          
          <div className="space-y-4 flex-1">
            {topSkills.length > 0 ? (
              topSkills.map(skill => {
                const progressPercentage = Math.min(100, Math.max(0, (skill.currentXp / skill.nextLevelXp) * 100));
                
                return (
                  <div key={skill._id || skill.id} className="bg-dark-lighter rounded-xl p-4 border border-gray-800">
                    <div className="flex justify-between items-center mb-2">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-lg bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-xl">
                          {skill.icon || '⭐'}
                        </div>
                        <div>
                          <h4 className="font-bold text-white leading-tight">{skill.name}</h4>
                          <span className="text-xs text-gray-400">Level {skill.level}</span>
                        </div>
                      </div>
                      <span className="text-sm font-medium text-purple-400">
                        {skill.currentXp} / {skill.nextLevelXp} XP
                      </span>
                    </div>
                    <ProgressBar progress={progressPercentage} color="purple" size="sm" />
                  </div>
                );
              })
            ) : (
              <div className="flex flex-col items-center justify-center py-8 text-center bg-dark-lighter rounded-xl border border-gray-800 h-full">
                <TrendingUp className="text-gray-600 mb-3" size={32} />
                <p className="text-gray-400">No skills added yet.</p>
                <Link to="/skills" className="text-purple-400 hover:underline mt-2 text-sm">Start tracking a skill</Link>
              </div>
            )}
          </div>
        </Card>
      </div>
    </div>
  );
};

export default DashboardPage;
