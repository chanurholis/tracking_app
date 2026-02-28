import { useState, useEffect } from 'react';
import { HabitChecklist } from './components/HabitChecklist';
import { WeeklyChart } from './components/WeeklyChart';
import { AddHabitForm } from './components/AddHabitForm';
import { TrendingUp } from 'lucide-react';

interface Habit {
  id: string;
  name: string;
  createdAt: string;
}

interface Completions {
  [date: string]: string[]; // date -> array of habit IDs
}

function App() {
  const [habits, setHabits] = useState<Habit[]>([]);
  const [completions, setCompletions] = useState<Completions>({});

  // Load data from localStorage on mount
  useEffect(() => {
    const savedHabits = localStorage.getItem('habits');
    const savedCompletions = localStorage.getItem('completions');
    
    if (savedHabits) {
      setHabits(JSON.parse(savedHabits));
    }
    if (savedCompletions) {
      setCompletions(JSON.parse(savedCompletions));
    }
  }, []);

  // Save habits to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem('habits', JSON.stringify(habits));
  }, [habits]);

  // Save completions to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem('completions', JSON.stringify(completions));
  }, [completions]);

  const addHabit = (name: string) => {
    const newHabit: Habit = {
      id: Date.now().toString(),
      name,
      createdAt: new Date().toISOString(),
    };
    setHabits([...habits, newHabit]);
  };

  const toggleHabit = (habitId: string) => {
    const today = getTodayKey();
    const todayCompletions = completions[today] || [];
    
    if (todayCompletions.includes(habitId)) {
      // Remove from completed
      setCompletions({
        ...completions,
        [today]: todayCompletions.filter(id => id !== habitId),
      });
    } else {
      // Add to completed
      setCompletions({
        ...completions,
        [today]: [...todayCompletions, habitId],
      });
    }
  };

  const getTodayKey = () => {
    const today = new Date();
    return today.toISOString().split('T')[0];
  };

  const getWeekData = () => {
    const weekData = [];
    const today = new Date();
    
    for (let i = 6; i >= 0; i--) {
      const date = new Date(today);
      date.setDate(date.getDate() - i);
      const dateKey = date.toISOString().split('T')[0];
      const dayName = date.toLocaleDateString('en-US', { weekday: 'short' });
      
      const dayCompletions = completions[dateKey] || [];
      const completed = dayCompletions.length;
      const total = habits.length;
      const percentage = total > 0 ? Math.round((completed / total) * 100) : 0;
      
      weekData.push({
        day: dayName,
        completed,
        total,
        percentage,
      });
    }
    
    return weekData;
  };

  const todayCompletions = completions[getTodayKey()] || [];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50">
      <div className="max-w-6xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-2">
            <TrendingUp className="w-8 h-8 text-blue-600" />
            <h1 className="text-4xl font-bold text-gray-900">Habit Tracker</h1>
          </div>
          <p className="text-gray-600">Build better habits, one day at a time</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          {/* Daily Checklist */}
          <div>
            <HabitChecklist
              habits={habits}
              completedHabits={todayCompletions}
              onToggleHabit={toggleHabit}
            />
          </div>

          {/* Weekly Chart */}
          <div>
            <WeeklyChart weekData={getWeekData()} />
          </div>
        </div>

        {/* Add Habit Form */}
        <AddHabitForm onAddHabit={addHabit} />
      </div>
    </div>
  );
}

export default App;
