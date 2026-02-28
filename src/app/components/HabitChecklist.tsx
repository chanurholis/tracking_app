import { Check } from 'lucide-react';

interface Habit {
  id: string;
  name: string;
  createdAt: string;
}

interface HabitChecklistProps {
  habits: Habit[];
  completedHabits: string[];
  onToggleHabit: (habitId: string) => void;
}

export function HabitChecklist({ habits, completedHabits, onToggleHabit }: HabitChecklistProps) {
  const today = new Date().toLocaleDateString('en-US', { 
    weekday: 'long', 
    year: 'numeric', 
    month: 'long', 
    day: 'numeric' 
  });

  const completionPercentage = habits.length > 0 
    ? Math.round((completedHabits.length / habits.length) * 100) 
    : 0;

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <div className="mb-6">
        <h2 className="text-2xl font-semibold mb-2">Today's Habits</h2>
        <p className="text-gray-600 text-sm">{today}</p>
        <div className="mt-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-gray-600">Daily Progress</span>
            <span className="text-sm font-semibold text-blue-600">{completionPercentage}%</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div 
              className="bg-blue-600 h-2 rounded-full transition-all duration-300"
              style={{ width: `${completionPercentage}%` }}
            />
          </div>
        </div>
      </div>

      {habits.length === 0 ? (
        <div className="text-center py-8 text-gray-500">
          <p>No habits yet. Add your first habit to get started!</p>
        </div>
      ) : (
        <div className="space-y-3">
          {habits.map((habit) => {
            const isCompleted = completedHabits.includes(habit.id);
            return (
              <button
                key={habit.id}
                onClick={() => onToggleHabit(habit.id)}
                className={`w-full flex items-center gap-3 p-4 rounded-lg border-2 transition-all ${
                  isCompleted
                    ? 'border-green-500 bg-green-50'
                    : 'border-gray-200 bg-white hover:border-blue-300'
                }`}
              >
                <div
                  className={`flex items-center justify-center w-6 h-6 rounded-full border-2 transition-all ${
                    isCompleted
                      ? 'bg-green-500 border-green-500'
                      : 'border-gray-300'
                  }`}
                >
                  {isCompleted && <Check className="w-4 h-4 text-white" />}
                </div>
                <span
                  className={`flex-1 text-left ${
                    isCompleted
                      ? 'text-gray-500 line-through'
                      : 'text-gray-900'
                  }`}
                >
                  {habit.name}
                </span>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
