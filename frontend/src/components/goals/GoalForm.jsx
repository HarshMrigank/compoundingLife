import React from 'react';
import { useForm } from 'react-hook-form';
import { Save, X } from 'lucide-react';
import Card from '../ui/Card';

const GoalForm = ({ initialData, onSubmit, onCancel }) => {
  // Format date for datetime-local or date input
  const defaultDate = initialData?.targetDate 
    ? new Date(initialData.targetDate).toISOString().split('T')[0] 
    : '';

  const { register, handleSubmit, formState: { errors } } = useForm({
    defaultValues: {
      title: initialData?.title || '',
      description: initialData?.description || '',
      type: initialData?.type || 'General',
      targetDate: defaultDate,
      target: initialData?.target || 100,
      progress: initialData?.progress || 0
    }
  });

  return (
    <Card className="max-w-md w-full mx-auto shadow-2xl border-primary/20">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-bold text-white">
          {initialData ? 'Edit Goal' : 'Create New Goal'}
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
            Goal Title
          </label>
          <input
            {...register('title', { required: 'Title is required' })}
            type="text"
            className={`w-full px-4 py-2 bg-dark border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50 text-white transition-colors ${
              errors.title ? 'border-red-500' : 'border-gray-700'
            }`}
            placeholder="e.g., Run a Marathon, Learn React"
          />
          {errors.title && (
            <p className="mt-1 text-xs text-red-500">{errors.title.message}</p>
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
            placeholder="Details about your goal..."
          ></textarea>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1">
              Goal Type
            </label>
            <select
              {...register('type')}
              className="w-full px-4 py-2 bg-dark border border-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50 text-white transition-colors appearance-none"
            >
              <option value="General">General</option>
              <option value="Habit">Habit-based</option>
              <option value="Skill">Skill-based</option>
              <option value="Project">Project</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1">
              Target Date
            </label>
            <input
              {...register('targetDate', { required: 'Date is required' })}
              type="date"
              className="w-full px-4 py-2 bg-dark border border-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50 text-white transition-colors"
            />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1">
              Target Amount
            </label>
            <input
              {...register('target', { 
                required: 'Target is required',
                valueAsNumber: true,
                min: { value: 1, message: 'Must be at least 1' }
              })}
              type="number"
              className="w-full px-4 py-2 bg-dark border border-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50 text-white transition-colors"
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1">
              Current Progress
            </label>
            <input
              {...register('progress', { 
                valueAsNumber: true,
                min: { value: 0, message: 'Cannot be negative' }
              })}
              type="number"
              className="w-full px-4 py-2 bg-dark border border-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50 text-white transition-colors"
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
            {initialData ? 'Save Changes' : 'Create Goal'}
          </button>
        </div>
      </form>
    </Card>
  );
};

export default GoalForm;
