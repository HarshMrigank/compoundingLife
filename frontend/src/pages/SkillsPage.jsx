import React, { useState, useEffect } from 'react';
import { Plus } from 'lucide-react';
import { useSkillStore } from '../store/skillStore';
import SkillCard from '../components/skills/SkillCard';
import SkillForm from '../components/skills/SkillForm';
import Modal from '../components/ui/Modal';
import Card from '../components/ui/Card';

const SkillsPage = () => {
  const { skills, isLoading, fetchSkills, createSkill, updateSkill, deleteSkill, logSkillPractice } = useSkillStore();
  
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingSkill, setEditingSkill] = useState(null);
  const [loggingSkill, setLoggingSkill] = useState(null);
  
  // Practice log state
  const [practiceDuration, setPracticeDuration] = useState(30);
  const [practiceQuality, setPracticeQuality] = useState(3);
  const [practiceNotes, setPracticeNotes] = useState('');

  useEffect(() => {
    fetchSkills();
  }, [fetchSkills]);

  const handleCreate = async (data) => {
    await createSkill(data);
    setIsFormOpen(false);
  };

  const handleUpdate = async (data) => {
    await updateSkill(editingSkill._id || editingSkill.id, data);
    setEditingSkill(null);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this skill? All progress will be lost.')) {
      await deleteSkill(id);
    }
  };

  const openEditForm = (skill) => {
    setEditingSkill(skill);
  };

  const openLogModal = (skillId) => {
    setLoggingSkill(skillId);
    setPracticeDuration(30);
    setPracticeQuality(3);
    setPracticeNotes('');
  };

  const closeModals = () => {
    setIsFormOpen(false);
    setEditingSkill(null);
    setLoggingSkill(null);
  };

  const handleLogSubmit = async (e) => {
    e.preventDefault();
    if (!loggingSkill) return;
    
    // Calculate XP based on duration and quality
    // Base formula: (duration in mins) * quality_multiplier
    const qualityMultiplier = [0.5, 0.8, 1.0, 1.2, 1.5][practiceQuality - 1];
    const earnedXp = Math.round(practiceDuration * qualityMultiplier);

    await logSkillPractice(loggingSkill, {
      duration: practiceDuration,
      quality: practiceQuality,
      notes: practiceNotes,
      xpEarned: earnedXp
    });

    closeModals();
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-white mb-1">Skill Tree</h1>
          <p className="text-gray-400">Level up your real-world abilities.</p>
        </div>
        
        <button
          onClick={() => setIsFormOpen(true)}
          className="bg-purple-500 hover:bg-purple-600 text-white px-4 py-2 rounded-lg font-bold flex items-center gap-2 transition-all transform hover:scale-105 shadow-[0_0_15px_rgba(168,85,247,0.2)]"
        >
          <Plus size={20} />
          Add Skill
        </button>
      </div>

      {/* Skills Grid */}
      {isLoading && skills.length === 0 ? (
        <div className="flex justify-center py-20">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-500"></div>
        </div>
      ) : skills.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {skills.map(skill => (
            <SkillCard 
              key={skill._id || skill.id} 
              skill={skill} 
              onEdit={openEditForm}
              onDelete={handleDelete}
              onLogPractice={openLogModal}
            />
          ))}
        </div>
      ) : (
        <div className="text-center py-20 bg-dark-lighter border border-gray-800 rounded-2xl">
          <div className="text-6xl mb-4">🎸</div>
          <h3 className="text-xl font-bold text-white mb-2">No skills found</h3>
          <p className="text-gray-400 mb-6 max-w-md mx-auto">
            What do you want to master? Add a skill you're learning or practicing.
          </p>
          <button
            onClick={() => setIsFormOpen(true)}
            className="bg-dark border border-purple-500 text-purple-400 hover:bg-purple-500 hover:text-white px-6 py-2 rounded-lg font-bold transition-all"
          >
            Add Your First Skill
          </button>
        </div>
      )}

      {/* Skill Form Modal */}
      <Modal isOpen={isFormOpen || !!editingSkill} onClose={closeModals}>
        <SkillForm 
          initialData={editingSkill}
          onSubmit={editingSkill ? handleUpdate : handleCreate}
          onCancel={closeModals}
        />
      </Modal>

      {/* Practice Log Modal */}
      <Modal isOpen={!!loggingSkill} onClose={closeModals}>
        <Card className="max-w-md w-full mx-auto border-purple-500/30">
          <h2 className="text-xl font-bold text-white mb-6">Log Practice Session</h2>
          <form onSubmit={handleLogSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">
                Duration (minutes)
              </label>
              <input
                type="number"
                min="1"
                required
                value={practiceDuration}
                onChange={(e) => setPracticeDuration(parseInt(e.target.value) || 0)}
                className="w-full px-4 py-2 bg-dark border border-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500/50 text-white"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Session Quality (1-5)
              </label>
              <div className="flex justify-between gap-2">
                {[1, 2, 3, 4, 5].map(q => (
                  <button
                    key={q}
                    type="button"
                    onClick={() => setPracticeQuality(q)}
                    className={`flex-1 py-2 rounded-lg font-medium transition-colors ${
                      practiceQuality === q
                        ? 'bg-purple-500 text-white border-purple-500'
                        : 'bg-dark border border-gray-700 text-gray-400 hover:border-purple-500/50'
                    }`}
                  >
                    {q}
                  </button>
                ))}
              </div>
              <div className="flex justify-between text-xs text-gray-500 mt-1">
                <span>Distracted</span>
                <span>Deep Focus</span>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">
                Notes (optional)
              </label>
              <textarea
                value={practiceNotes}
                onChange={(e) => setPracticeNotes(e.target.value)}
                rows="2"
                className="w-full px-4 py-2 bg-dark border border-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500/50 text-white resize-none"
                placeholder="What did you work on?"
              ></textarea>
            </div>

            <div className="pt-4 flex gap-3">
              <button
                type="button"
                onClick={closeModals}
                className="flex-1 px-4 py-2 border border-gray-700 hover:bg-dark-lighter text-white rounded-lg transition-colors font-medium"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="flex-1 px-4 py-2 bg-purple-500 hover:bg-purple-600 text-white rounded-lg transition-colors font-bold"
              >
                Log Session
              </button>
            </div>
          </form>
        </Card>
      </Modal>
    </div>
  );
};

export default SkillsPage;
