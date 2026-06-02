import React, { useState, useEffect } from 'react';
import { Plus, Target } from 'lucide-react';
import { useGoalStore } from '../store/goalStore';
import GoalCard from '../components/goals/GoalCard';
import GoalForm from '../components/goals/GoalForm';
import Modal from '../components/ui/Modal';

const GoalsPage = () => {
  const { goals, isLoading, fetchGoals, createGoal, updateGoal, deleteGoal, toggleGoalStatus } = useGoalStore();
  
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingGoal, setEditingGoal] = useState(null);
  const [filter, setFilter] = useState('active');

  useEffect(() => {
    fetchGoals();
  }, [fetchGoals]);

  const handleCreate = async (data) => {
    await createGoal(data);
    setIsFormOpen(false);
  };

  const handleUpdate = async (data) => {
    await updateGoal(editingGoal._id || editingGoal.id, data);
    setEditingGoal(null);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this goal?')) {
      await deleteGoal(id);
    }
  };

  const openEditForm = (goal) => {
    setEditingGoal(goal);
  };

  const closeForm = () => {
    setIsFormOpen(false);
    setEditingGoal(null);
  };

  // Filter goals
  const filteredGoals = goals.filter(goal => {
    if (filter === 'active') return goal.status !== 'completed';
    if (filter === 'completed') return goal.status === 'completed';
    return true; // 'all'
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-white mb-1">Goals & Quests</h1>
          <p className="text-gray-400">Set targets and track your progress to victory.</p>
        </div>
        
        <button
          onClick={() => setIsFormOpen(true)}
          className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg font-bold flex items-center gap-2 transition-all transform hover:scale-105 shadow-[0_0_15px_rgba(59,130,246,0.2)]"
        >
          <Plus size={20} />
          New Goal
        </button>
      </div>

      {/* Filters */}
      <div className="flex gap-2 border-b border-gray-800 pb-2">
        <button 
          onClick={() => setFilter('all')}
          className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${filter === 'all' ? 'bg-dark-lighter text-white border border-gray-700' : 'text-gray-400 hover:text-white'}`}
        >
          All
        </button>
        <button 
          onClick={() => setFilter('active')}
          className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${filter === 'active' ? 'bg-dark-lighter text-white border border-gray-700' : 'text-gray-400 hover:text-white'}`}
        >
          Active Quests
        </button>
        <button 
          onClick={() => setFilter('completed')}
          className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${filter === 'completed' ? 'bg-dark-lighter text-white border border-gray-700' : 'text-gray-400 hover:text-white'}`}
        >
          Completed
        </button>
      </div>

      {/* Goals Grid */}
      {isLoading && goals.length === 0 ? (
        <div className="flex justify-center py-20">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
        </div>
      ) : filteredGoals.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredGoals.map(goal => (
            <GoalCard 
              key={goal._id || goal.id} 
              goal={goal} 
              onEdit={openEditForm}
              onDelete={handleDelete}
              onToggleStatus={toggleGoalStatus}
            />
          ))}
        </div>
      ) : (
        <div className="text-center py-20 bg-dark-lighter border border-gray-800 rounded-2xl">
          <Target className="text-gray-600 mb-4 mx-auto" size={64} />
          <h3 className="text-xl font-bold text-white mb-2">No quests found</h3>
          <p className="text-gray-400 mb-6 max-w-md mx-auto">
            {filter === 'all' 
              ? "Every hero needs a quest. What's your next big objective?"
              : `You don't have any ${filter} goals.`}
          </p>
          {filter === 'all' && (
            <button
              onClick={() => setIsFormOpen(true)}
              className="bg-dark border border-blue-500 text-blue-400 hover:bg-blue-500 hover:text-white px-6 py-2 rounded-lg font-bold transition-all"
            >
              Start a New Quest
            </button>
          )}
        </div>
      )}

      {/* Modals */}
      <Modal isOpen={isFormOpen || !!editingGoal} onClose={closeForm}>
        <GoalForm 
          initialData={editingGoal}
          onSubmit={editingGoal ? handleUpdate : handleCreate}
          onCancel={closeForm}
        />
      </Modal>
    </div>
  );
};

export default GoalsPage;
