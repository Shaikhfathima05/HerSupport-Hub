import React, { useState, useEffect } from 'react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell
} from 'recharts';
import { motion } from 'framer-motion';

interface MoodEntry {
  date: string;
  mood: number;
  energy: number;
  sleep: number;
  anxiety: number;
  notes: string;
}

interface Goal {
  id: string;
  title: string;
  description: string;
  progress: number;
  target: number;
  category: string;
  completed: boolean;
  dueDate: string;
}

interface Habit {
  id: string;
  name: string;
  streak: number;
  totalDays: number;
  lastChecked: string;
  category: string;
}

interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string;
  category: string;
  completed: boolean;
}

const achievementsList: Achievement[] = [
  {
    id: '1',
    title: 'Mood Master',
    description: 'Track your mood for 7 consecutive days',
    icon: '📊',
    category: 'tracking',
    completed: false
  },
  {
    id: '2',
    title: 'Goal Getter',
    description: 'Complete 5 goals',
    icon: '🎯',
    category: 'goals',
    completed: false
  },
  {
    id: '3',
    title: 'Habit Hero',
    description: 'Maintain a 7-day streak for any habit',
    icon: '⭐',
    category: 'habits',
    completed: false
  },
  {
    id: '4',
    title: 'Mindfulness Master',
    description: 'Practice mindfulness regularly',
    icon: '🧘‍♀️',
    category: 'mindfulness',
    completed: false
  },
  {
    id: '5',
    title: 'Sleep Champion',
    description: 'Maintain healthy sleep habits',
    icon: '😴',
    category: 'tracking',
    completed: false
  }
];

const defaultAchievements: Achievement[] = [
  {
    id: 'mood-tracker-7',
    title: 'Mood Master',
    description: 'Track your mood for 7 consecutive days',
    icon: '📊',
    unlockedAt: null,
    category: 'tracking',
    progress: 0,
    target: 7,
    tasks: [
      { id: 'mood-1', description: 'Track your mood for 1 day', completed: false },
      { id: 'mood-3', description: 'Maintain a 3-day streak', completed: false },
      { id: 'mood-7', description: 'Complete a full week of tracking', completed: false }
    ]
  },
  {
    id: 'goal-master',
    title: 'Goal Getter',
    description: 'Complete 5 goals',
    icon: '🎯',
    unlockedAt: null,
    category: 'goals',
    progress: 0,
    target: 5,
    tasks: [
      { id: 'goal-1', description: 'Create your first goal', completed: false },
      { id: 'goal-3', description: 'Complete 3 goals', completed: false },
      { id: 'goal-5', description: 'Complete 5 goals', completed: false }
    ]
  },
  {
    id: 'habit-streak',
    title: 'Habit Hero',
    description: 'Maintain a 7-day streak for any habit',
    icon: '⭐',
    unlockedAt: null,
    category: 'habits',
    progress: 0,
    target: 7,
    tasks: [
      { id: 'habit-1', description: 'Create a new habit', completed: false },
      { id: 'habit-3', description: 'Maintain a 3-day streak', completed: false },
      { id: 'habit-7', description: 'Complete a 7-day streak', completed: false }
    ]
  },
  {
    id: 'mindfulness-master',
    title: 'Mindfulness Master',
    description: 'Practice mindfulness regularly',
    icon: '🧘‍♀️',
    unlockedAt: null,
    category: 'mindfulness',
    progress: 0,
    target: 10,
    tasks: [
      { id: 'mindful-1', description: 'Complete first mindfulness session', completed: false },
      { id: 'mindful-5', description: 'Practice for 5 days', completed: false },
      { id: 'mindful-note', description: 'Write a reflection note', completed: false }
    ]
  },
  {
    id: 'sleep-tracker',
    title: 'Sleep Champion',
    description: 'Maintain healthy sleep habits',
    icon: '😴',
    unlockedAt: null,
    category: 'tracking',
    progress: 0,
    target: 10,
    tasks: [
      { id: 'sleep-1', description: 'Track sleep for one night', completed: false },
      { id: 'sleep-quality', description: 'Achieve 8 hours of sleep', completed: false },
      { id: 'sleep-streak', description: 'Maintain good sleep for 5 days', completed: false }
    ]
  },
  {
    id: 'anxiety-manager',
    title: 'Anxiety Manager',
    description: 'Learn to manage anxiety effectively',
    icon: '🌟',
    unlockedAt: null,
    category: 'wellness',
    progress: 0,
    target: 7,
    tasks: [
      { id: 'anxiety-track', description: 'Track anxiety levels', completed: false },
      { id: 'anxiety-low', description: 'Keep anxiety below 5 for 3 days', completed: false },
      { id: 'anxiety-cope', description: 'Learn a coping technique', completed: false }
    ]
  },
  {
    id: 'gratitude-guru',
    title: 'Gratitude Guru',
    description: 'Practice daily gratitude',
    icon: '🙏',
    unlockedAt: null,
    category: 'mindfulness',
    progress: 0,
    target: 5,
    tasks: [
      { id: 'gratitude-1', description: 'Write first gratitude note', completed: false },
      { id: 'gratitude-3', description: 'Write 3 things you are grateful for', completed: false },
      { id: 'gratitude-share', description: 'Share gratitude with someone', completed: false }
    ]
  }
];

export default function Progress() {
  const [activeTab, setActiveTab] = useState('mood');
  const [moodEntries, setMoodEntries] = useState<MoodEntry[]>(() => {
    const saved = localStorage.getItem('moodEntries');
    return saved ? JSON.parse(saved) : [];
  });
  
  const [goals, setGoals] = useState<Goal[]>(() => {
    const saved = localStorage.getItem('goals');
    return saved ? JSON.parse(saved) : [];
  });
  
  const [habits, setHabits] = useState<Habit[]>(() => {
    const saved = localStorage.getItem('habits');
    return saved ? JSON.parse(saved) : [];
  });
  
  const [achievements, setAchievements] = useState<Achievement[]>(() => {
    const saved = localStorage.getItem('achievements');
    return saved ? JSON.parse(saved) : achievementsList;
  });

  const [selectedCategory, setSelectedCategory] = useState('all');

  const [newMoodEntry, setNewMoodEntry] = useState({
    mood: 5,
    energy: 5,
    sleep: 5,
    anxiety: 5,
    notes: ''
  });

  const [newGoal, setNewGoal] = useState({
    title: '',
    description: '',
    target: 100,
    category: 'wellness',
    dueDate: ''
  });

  const [newHabit, setNewHabit] = useState({
    name: '',
    category: 'health'
  });

  useEffect(() => {
    localStorage.setItem('moodEntries', JSON.stringify(moodEntries));
  }, [moodEntries]);

  useEffect(() => {
    localStorage.setItem('goals', JSON.stringify(goals));
  }, [goals]);

  useEffect(() => {
    localStorage.setItem('habits', JSON.stringify(habits));
  }, [habits]);

  useEffect(() => {
    localStorage.setItem('achievements', JSON.stringify(achievements));
  }, [achievements]);

  const resetMoodData = () => {
    if (window.confirm('Are you sure you want to reset all mood tracking data? This cannot be undone.')) {
      setMoodEntries([]);
      setNewMoodEntry({
        mood: 5,
        energy: 5,
        sleep: 5,
        anxiety: 5,
        notes: ''
      });
      localStorage.removeItem('moodEntries');
    }
  };

  const resetGoals = () => {
    if (window.confirm('Are you sure you want to reset all goals? This cannot be undone.')) {
      setGoals([]);
      setNewGoal({
        title: '',
        description: '',
        target: 100,
        category: 'wellness',
        dueDate: ''
      });
      localStorage.removeItem('goals');
    }
  };

  const resetHabits = () => {
    if (window.confirm('Are you sure you want to reset all habits? This cannot be undone.')) {
      setHabits([]);
      setNewHabit({
        name: '',
        category: 'health'
      });
      localStorage.removeItem('habits');
    }
  };

  const toggleAchievement = (id: string) => {
    const updatedAchievements = achievements.map(achievement =>
      achievement.id === id
        ? { ...achievement, completed: !achievement.completed }
        : achievement
    );
    setAchievements(updatedAchievements);
    localStorage.setItem('achievements', JSON.stringify(updatedAchievements));
  };

  const addMoodEntry = () => {
    const newEntry = {
      ...newMoodEntry,
      date: new Date().toISOString().split('T')[0]
    };
    setMoodEntries([...moodEntries, newEntry]);
    setNewMoodEntry({
      mood: 5,
      energy: 5,
      sleep: 5,
      anxiety: 5,
      notes: ''
    });
  };

  const addGoal = () => {
    const goal: Goal = {
      id: Date.now().toString(),
      ...newGoal,
      progress: 0,
      completed: false
    };
    setGoals([...goals, goal]);
    setNewGoal({
      title: '',
      description: '',
      target: 100,
      category: 'wellness',
      dueDate: ''
    });
  };

  const updateGoalProgress = (goalId: string, progress: number) => {
    setGoals(goals.map(goal => {
      if (goal.id === goalId) {
        const newProgress = Math.min(Math.max(0, progress), goal.target);
        return {
          ...goal,
          progress: newProgress,
          completed: newProgress >= goal.target
        };
      }
      return goal;
    }));
  };

  const addHabit = () => {
    const habit: Habit = {
      id: Date.now().toString(),
      ...newHabit,
      streak: 0,
      totalDays: 0,
      lastChecked: new Date().toISOString().split('T')[0]
    };
    setHabits([...habits, habit]);
    setNewHabit({
      name: '',
      category: 'health'
    });
  };

  const checkHabit = (habitId: string) => {
    const today = new Date().toISOString().split('T')[0];
    setHabits(habits.map(habit => {
      if (habit.id === habitId) {
        const lastCheckedDate = new Date(habit.lastChecked);
        const currentDate = new Date(today);
        const diffDays = Math.floor((currentDate.getTime() - lastCheckedDate.getTime()) / (1000 * 60 * 60 * 24));
        
        if (diffDays === 1) {
          return {
            ...habit,
            streak: habit.streak + 1,
            totalDays: habit.totalDays + 1,
            lastChecked: today
          };
        } else if (diffDays > 1) {
          return {
            ...habit,
            streak: 1,
            totalDays: habit.totalDays + 1,
            lastChecked: today
          };
        }
        return habit;
      }
      return habit;
    }));
  };

  const filteredAchievements = selectedCategory === 'all'
    ? achievements
    : achievements.filter(a => a.category === selectedCategory);

  const completedCount = achievements.filter(a => a.completed).length;
  const totalCount = achievements.length;
  const progressPercentage = Math.round((completedCount / totalCount) * 100);

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Tab Buttons */}
      <div className="flex justify-center mb-8">
        <div className="inline-flex rounded-lg border border-gray-200">
          {['mood', 'goals', 'habits', 'achievements'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-2 ${
                activeTab === tab
                  ? 'bg-blue-500 text-white'
                  : 'bg-white text-gray-600 hover:text-gray-800'
              } ${
                tab === 'mood'
                  ? 'rounded-l-lg'
                  : tab === 'achievements'
                  ? 'rounded-r-lg'
                  : ''
              }`}
            >
              {tab.charAt(0).toUpperCase() + tab.slice(1)}
            </button>
          ))}
        </div>
      </div>

      {activeTab === 'mood' && (
        <div className="space-y-8">
          <div className="bg-white p-6 rounded-lg shadow-lg">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-2xl font-bold">Daily Mood Tracker</h2>
              <button
                onClick={resetMoodData}
                className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors"
              >
                Reset Mood Data
              </button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4">
                {['mood', 'energy', 'sleep', 'anxiety'].map((metric) => (
                  <div key={metric}>
                    <label className="block text-sm font-medium text-gray-700">
                      {metric.charAt(0).toUpperCase() + metric.slice(1)} Level (1-10)
                    </label>
                    <input
                      type="range"
                      min="1"
                      max="10"
                      value={newMoodEntry[metric as keyof typeof newMoodEntry]}
                      onChange={(e) =>
                        setNewMoodEntry({
                          ...newMoodEntry,
                          [metric]: parseInt(e.target.value)
                        })
                      }
                      className="w-full"
                    />
                    <div className="text-center">
                      {newMoodEntry[metric as keyof typeof newMoodEntry]}
                    </div>
                  </div>
                ))}
                <div>
                  <label className="block text-sm font-medium text-gray-700">
                    Notes
                  </label>
                  <textarea
                    value={newMoodEntry.notes}
                    onChange={(e) =>
                      setNewMoodEntry({ ...newMoodEntry, notes: e.target.value })
                    }
                    className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
                    rows={3}
                  />
                </div>
                <button
                  onClick={addMoodEntry}
                  className="w-full bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600"
                >
                  Add Entry
                </button>
              </div>
              <div className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={moodEntries}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="date" />
                    <YAxis domain={[0, 10]} />
                    <Tooltip />
                    <Legend />
                    <Line type="monotone" dataKey="mood" stroke="#8884d8" />
                    <Line type="monotone" dataKey="energy" stroke="#82ca9d" />
                    <Line type="monotone" dataKey="sleep" stroke="#ffc658" />
                    <Line type="monotone" dataKey="anxiety" stroke="#ff7300" />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'goals' && (
        <div className="space-y-8">
          <div className="bg-white p-6 rounded-lg shadow-lg">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-2xl font-bold">Goals</h2>
              <button
                onClick={resetGoals}
                className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors"
              >
                Reset Goals
              </button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <input
                  type="text"
                  placeholder="Goal Title"
                  value={newGoal.title}
                  onChange={(e) => setNewGoal({ ...newGoal, title: e.target.value })}
                  className="w-full p-2 border rounded"
                />
                <textarea
                  placeholder="Goal Description"
                  value={newGoal.description}
                  onChange={(e) => setNewGoal({ ...newGoal, description: e.target.value })}
                  className="w-full p-2 border rounded"
                />
                <input
                  type="number"
                  placeholder="Target (e.g., 100)"
                  value={newGoal.target}
                  onChange={(e) => setNewGoal({ ...newGoal, target: parseInt(e.target.value) })}
                  className="w-full p-2 border rounded"
                />
                <select
                  value={newGoal.category}
                  onChange={(e) => setNewGoal({ ...newGoal, category: e.target.value })}
                  className="w-full p-2 border rounded"
                >
                  <option value="wellness">Wellness</option>
                  <option value="fitness">Fitness</option>
                  <option value="mental">Mental Health</option>
                  <option value="personal">Personal</option>
                </select>
                <input
                  type="date"
                  value={newGoal.dueDate}
                  onChange={(e) => setNewGoal({ ...newGoal, dueDate: e.target.value })}
                  className="w-full p-2 border rounded"
                />
                <button
                  onClick={addGoal}
                  className="w-full bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600"
                >
                  Add Goal
                </button>
              </div>
              <div className="space-y-4">
                {goals.map((goal) => (
                  <motion.div
                    key={goal.id}
                    className="bg-gray-50 p-4 rounded-lg"
                    whileHover={{ scale: 1.02 }}
                  >
                    <h3 className="font-bold">{goal.title}</h3>
                    <p className="text-sm text-gray-600">{goal.description}</p>
                    <div className="mt-2">
                      <div className="flex justify-between text-sm text-gray-600">
                        <span>{goal.progress}/{goal.target}</span>
                        <span>{Math.round((goal.progress / goal.target) * 100)}%</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2.5">
                        <div
                          className="bg-blue-500 h-2.5 rounded-full"
                          style={{ width: `${(goal.progress / goal.target) * 100}%` }}
                        ></div>
                      </div>
                    </div>
                    <div className="mt-2 flex justify-between">
                      <input
                        type="number"
                        value={goal.progress}
                        onChange={(e) => updateGoalProgress(goal.id, parseInt(e.target.value))}
                        className="w-20 p-1 border rounded"
                      />
                      <span className="text-sm text-gray-600">Due: {goal.dueDate}</span>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'habits' && (
        <div className="space-y-8">
          <div className="bg-white p-6 rounded-lg shadow-lg">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-2xl font-bold">Habits</h2>
              <button
                onClick={resetHabits}
                className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors"
              >
                Reset Habits
              </button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <input
                  type="text"
                  placeholder="Habit Name"
                  value={newHabit.name}
                  onChange={(e) => setNewHabit({ ...newHabit, name: e.target.value })}
                  className="w-full p-2 border rounded"
                />
                <select
                  value={newHabit.category}
                  onChange={(e) => setNewHabit({ ...newHabit, category: e.target.value })}
                  className="w-full p-2 border rounded"
                >
                  <option value="health">Health</option>
                  <option value="mindfulness">Mindfulness</option>
                  <option value="productivity">Productivity</option>
                  <option value="self-care">Self-Care</option>
                </select>
                <button
                  onClick={addHabit}
                  className="w-full bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600"
                >
                  Add Habit
                </button>
              </div>
              <div className="space-y-4">
                {habits.map((habit) => (
                  <motion.div
                    key={habit.id}
                    className="bg-gray-50 p-4 rounded-lg"
                    whileHover={{ scale: 1.02 }}
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="font-bold">{habit.name}</h3>
                        <p className="text-sm text-gray-600">
                          Current Streak: {habit.streak} days
                        </p>
                        <p className="text-sm text-gray-600">
                          Total Days: {habit.totalDays}
                        </p>
                      </div>
                      <button
                        onClick={() => checkHabit(habit.id)}
                        className="bg-green-500 text-white px-4 py-2 rounded-lg hover:bg-green-600"
                      >
                        Check In
                      </button>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'achievements' && (
        <div className="space-y-8">
          <div className="bg-white p-6 rounded-lg shadow-lg">
            {/* Progress Overview */}
            <div className="bg-gradient-to-r from-blue-500 to-purple-500 p-6 rounded-lg text-white mb-6">
              <h2 className="text-2xl font-bold mb-4">Achievements Progress</h2>
              <div className="text-3xl font-bold mb-2">{progressPercentage}% Complete</div>
              <div className="text-sm">{completedCount} of {totalCount} achievements unlocked</div>
              <div className="w-full bg-white/30 rounded-full h-4 mt-4">
                <div
                  className="bg-white rounded-full h-4 transition-all duration-500"
                  style={{ width: `${progressPercentage}%` }}
                />
              </div>
            </div>

            {/* Category Filter */}
            <div className="flex flex-wrap gap-2 mb-6">
              {['all', 'tracking', 'goals', 'habits', 'mindfulness'].map((category) => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-4 py-2 rounded-lg transition-colors ${
                    selectedCategory === category
                      ? 'bg-blue-500 text-white'
                      : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }`}
                >
                  {category.charAt(0).toUpperCase() + category.slice(1)}
                </button>
              ))}
            </div>

            {/* Achievements Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredAchievements.map((achievement) => (
                <motion.div
                  key={achievement.id}
                  className={`p-6 rounded-lg border-2 cursor-pointer ${
                    achievement.completed
                      ? 'bg-green-50 border-green-200'
                      : 'bg-gray-50 border-gray-200'
                  }`}
                  whileHover={{ scale: 1.02 }}
                  onClick={() => toggleAchievement(achievement.id)}
                >
                  <div className="flex items-center justify-between mb-4">
                    <div className="text-4xl">{achievement.icon}</div>
                    {achievement.completed ? (
                      <div className="bg-green-500 text-white px-3 py-1 rounded-full text-sm">
                        Completed ✨
                      </div>
                    ) : (
                      <div className="bg-blue-100 text-blue-600 px-3 py-1 rounded-full text-sm">
                        In Progress
                      </div>
                    )}
                  </div>
                  <h3 className="font-bold text-lg mb-2">{achievement.title}</h3>
                  <p className="text-gray-600">{achievement.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
