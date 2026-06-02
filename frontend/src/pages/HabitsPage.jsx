import React, { useState, useEffect } from 'react';
import { Plus } from 'lucide-react';
import { useHabitStore } from '../store/habitStore';
import HabitCard from '../components/habits/HabitCard';
import HabitForm from '../components/habits/HabitForm';
import Modal from '../components/ui/Modal';

const HabitsPage = () => {
  const { habits, isLoading, fetchHabits, createHabit, updateHabit, deleteHabit, logHabit } = useHabitStore();
  
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingHabit, setEditingHabit] = useState(null);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    fetchHabits();
  }, [fetchHabits]);

  const handleCreate = async (data) => {
    await createHabit(data);
    setIsFormOpen(false);
  };

  const handleUpdate = async (data) => {
    await updateHabit(editingHabit._id || editingHabit.id, data);
    setEditingHabit(null);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this habit? All history will be lost.')) {
      await deleteHabit(id);
    }
  };

  const handleLog = async (id, isCompleted) => {
    const today = new Date().toISOString().split('T')[0];
    await logHabit(id, {
      date: today,
      completed: isCompleted,
      notes: ''
    });
  };

  const openEditForm = (habit) => {
    setEditingHabit(habit);
  };

  const closeForm = () => {
    setIsFormOpen(false);
    setEditingHabit(null);
  };

  // Filter habits
  const filteredHabits = habits.filter(habit => {
    if (filter === 'active') return habit.isActive !== false;
    if (filter === 'archived') return habit.isActive === false;
    return true; // 'all'
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-white mb-1">Habit Tracker</h1>
          <p className="text-gray-400">Build consistency and earn XP every day.</p>
        </div>
        
        <button
          onClick={() => setIsFormOpen(true)}
          className="bg-primary hover:bg-primary-dark text-dark px-4 py-2 rounded-lg font-bold flex items-center gap-2 transition-all transform hover:scale-105 shadow-[0_0_15px_rgba(74,222,128,0.2)]"
        >
          <Plus size={20} />
          New Habit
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
          Active
        </button>
        <button 
          onClick={() => setFilter('archived')}
          className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${filter === 'archived' ? 'bg-dark-lighter text-white border border-gray-700' : 'text-gray-400 hover:text-white'}`}
        >
          Archived
        </button>
      </div>

      {/* Habits Grid */}
      {isLoading && habits.length === 0 ? (
        <div className="flex justify-center py-20">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
        </div>
      ) : filteredHabits.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredHabits.map(habit => (
            <HabitCard 
              key={habit._id || habit.id} 
              habit={habit} 
              onEdit={openEditForm}
              onDelete={handleDelete}
              onLog={handleLog}
            />
          ))}
        </div>
      ) : (
        <div className="text-center py-20 bg-dark-lighter border border-gray-800 rounded-2xl">
          <div className="text-6xl mb-4">🌱</div>
          <h3 className="text-xl font-bold text-white mb-2">No habits found</h3>
          <p className="text-gray-400 mb-6 max-w-md mx-auto">
            {filter === 'all' 
              ? "You haven't created any habits yet. Start by adding a daily routine you want to build."
              : `You don't have any ${filter} habits.`}
          </p>
          {filter === 'all' && (
            <button
              onClick={() => setIsFormOpen(true)}
              className="bg-dark border border-primary text-primary hover:bg-primary hover:text-dark px-6 py-2 rounded-lg font-bold transition-all"
            >
              Create Your First Habit
            </button>
          )}
        </div>
      )}

      {/* Modals */}
      <Modal isOpen={isFormOpen || !!editingHabit} onClose={closeForm}>
        <HabitForm 
          initialData={editingHabit}
          onSubmit={editingHabit ? handleUpdate : handleCreate}
          onCancel={closeForm}
        />
      </Modal>
    </div>
  );
};

export default HabitsPage;
