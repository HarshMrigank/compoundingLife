import React from 'react';
import { useForm } from 'react-hook-form';
import { Save, X } from 'lucide-react';
import Card from '../ui/Card';

const SkillForm = ({ initialData, onSubmit, onCancel }) => {
  const { register, handleSubmit, formState: { errors } } = useForm({
    defaultValues: initialData || {
      name: '',
      description: '',
      category: 'General',
      icon: '⭐'
    }
  });

  return (
    <Card className="max-w-md w-full mx-auto shadow-2xl border-primary/20">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-bold text-white">
          {initialData ? 'Edit Skill' : 'Create New Skill'}
        </h2>
        {onCancel && (
          <button 
            onClick={onCancel}
            className="text-gray-400 hover:text-white transition-colors"
          >
            <X size={20} />
          </button>
        )}
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-1">
            Skill Name
          </label>
          <input
            {...register('name', { required: 'Name is required' })}
            type="text"
            className={`w-full px-4 py-2 bg-dark border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50 text-white transition-colors ${
              errors.name ? 'border-red-500' : 'border-gray-700'
            }`}
            placeholder="e.g., Guitar, Python, Running"
          />
          {errors.name && (
            <p className="mt-1 text-xs text-red-500">{errors.name.message}</p>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-300 mb-1">
            Description
          </label>
          <textarea
            {...register('description')}
            rows="3"
            className="w-full px-4 py-2 bg-dark border border-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50 text-white transition-colors resize-none"
            placeholder="Why do you want to learn this?"
          ></textarea>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1">
              Category
            </label>
            <select
              {...register('category')}
              className="w-full px-4 py-2 bg-dark border border-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50 text-white transition-colors appearance-none"
            >
              <option value="General">General</option>
              <option value="Physical">Physical</option>
              <option value="Mental">Mental</option>
              <option value="Creative">Creative</option>
              <option value="Social">Social</option>
              <option value="Professional">Professional</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1">
              Icon (Emoji)
            </label>
            <input
              {...register('icon')}
              type="text"
              className="w-full px-4 py-2 bg-dark border border-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50 text-white transition-colors text-center text-xl"
              placeholder="🎸"
              maxLength={2}
            />
          </div>
        </div>

        <div className="pt-4 flex gap-3">
          {onCancel && (
            <button
              type="button"
              onClick={onCancel}
              className="flex-1 px-4 py-2 border border-gray-700 hover:bg-dark-lighter text-white rounded-lg transition-colors font-medium"
            >
              Cancel
            </button>
          )}
          <button
            type="submit"
            className="flex-1 px-4 py-2 bg-primary hover:bg-primary-dark text-dark rounded-lg transition-colors font-bold flex items-center justify-center gap-2"
          >
            <Save size={18} />
            {initialData ? 'Save Changes' : 'Create Skill'}
          </button>
        </div>
      </form>
    </Card>
  );
};

export default SkillForm;
