import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import Modal from '../ui/Modal.jsx';
import Input from '../ui/Input.jsx';
import Select from '../ui/Select.jsx';
import Textarea from '../ui/Textarea.jsx';
import Button from '../ui/Button.jsx';

const COLORS = [
  { value: 'indigo', label: 'Indigo', class: 'bg-indigo-500' },
  { value: 'violet', label: 'Violet', class: 'bg-violet-500' },
  { value: 'emerald', label: 'Emerald', class: 'bg-emerald-500' },
  { value: 'amber', label: 'Amber', class: 'bg-amber-500' },
  { value: 'red', label: 'Red', class: 'bg-red-500' },
  { value: 'blue', label: 'Blue', class: 'bg-blue-500' },
  { value: 'pink', label: 'Pink', class: 'bg-pink-500' },
  { value: 'teal', label: 'Teal', class: 'bg-teal-500' },
];

export default function HabitForm({ isOpen, onClose, onSubmit, habit, isLoading }) {
  const isEdit = !!habit;

  const {
    register,
    handleSubmit,
    reset,
    watch,
    setValue,
    formState: { errors },
  } = useForm({
    defaultValues: {
      name: '',
      description: '',
      frequency: 'DAILY',
      color: 'indigo',
    },
  });

  const selectedColor = watch('color');

  useEffect(() => {
    if (isOpen) {
      if (habit) {
        reset({
          name: habit.name || '',
          description: habit.description || '',
          frequency: habit.frequency || 'DAILY',
          color: habit.color || 'indigo',
        });
      } else {
        reset({ name: '', description: '', frequency: 'DAILY', color: 'indigo' });
      }
    }
  }, [isOpen, habit, reset]);

  const handleFormSubmit = (data) => {
    onSubmit(isEdit ? { id: habit.id, ...data } : data);
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={isEdit ? 'Edit Habit' : 'Create New Habit'}
      size="md"
    >
      <form onSubmit={handleSubmit(handleFormSubmit)} className="space-y-4">
        <Input
          label="Habit Name"
          placeholder="e.g. Morning Meditation"
          error={errors.name?.message}
          {...register('name', { required: 'Name is required', maxLength: { value: 80, message: 'Too long' } })}
        />

        <Textarea
          label="Description"
          placeholder="What's this habit about? (optional)"
          rows={2}
          {...register('description', { maxLength: { value: 200, message: 'Too long' } })}
        />

        <Select
          label="Frequency"
          error={errors.frequency?.message}
          {...register('frequency', { required: true })}
        >
          <option value="DAILY">Daily</option>
          <option value="WEEKLY">Weekly</option>
        </Select>

        {/* Color picker */}
        <div>
          <label className="text-sm font-medium text-gray-700 dark:text-gray-300 block mb-2">
            Color
          </label>
          <div className="flex flex-wrap gap-2">
            {COLORS.map((c) => (
              <button
                key={c.value}
                type="button"
                onClick={() => setValue('color', c.value)}
                className={[
                  'w-8 h-8 rounded-full transition-all duration-150',
                  c.class,
                  selectedColor === c.value
                    ? 'ring-2 ring-offset-2 ring-offset-white dark:ring-offset-gray-900 ring-gray-400 scale-110'
                    : 'hover:scale-105',
                ].join(' ')}
                title={c.label}
              />
            ))}
          </div>
        </div>

        <div className="flex justify-end gap-2 pt-2">
          <Button type="button" variant="secondary" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit" variant="primary" loading={isLoading}>
            {isEdit ? 'Save Changes' : 'Create Habit'}
          </Button>
        </div>
      </form>
    </Modal>
  );
}
