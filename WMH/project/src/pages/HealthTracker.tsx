import React, { useState, useEffect } from 'react';
import { Calendar, Clock, Activity, Heart, Droplet, Moon, Sun, Coffee, Apple, Trash2, Edit2, RotateCcw } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import HealthGoals from '../components/health/HealthGoals';
import HealthReminders from '../components/health/HealthReminders';
import MoodJournal from '../components/health/MoodJournal';

interface Note {
  id: string;
  date: string;
  content: string;
  createdAt: string;
}

interface HealthData {
  date: string;
  menstrualFlow: 'light' | 'medium' | 'heavy' | 'none';
  mood: 'happy' | 'neutral' | 'sad' | 'anxious';
  symptoms: string[];
  sleep: number;
  water: number;
  exercise: number;
  nutrition: {
    breakfast: boolean;
    lunch: boolean;
    dinner: boolean;
    snacks: number;
  };
  notes: string;
}

const defaultEntry: HealthData = {
  date: new Date().toISOString().split('T')[0],
  menstrualFlow: 'none',
  mood: 'neutral',
  symptoms: [],
  sleep: 0,
  water: 0,
  exercise: 0,
  nutrition: {
    breakfast: false,
    lunch: false,
    dinner: false,
    snacks: 0
  },
  notes: ''
};

const HealthTracker: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'daily' | 'calendar' | 'insights' | 'notes' | 'goals' | 'reminders' | 'journal'>('daily');
  const [healthData, setHealthData] = useState<HealthData[]>(() => {
    const saved = localStorage.getItem('healthData');
    return saved ? JSON.parse(saved) : [];
  });
  const [currentEntry, setCurrentEntry] = useState<HealthData>(defaultEntry);
  const [notes, setNotes] = useState<Note[]>(() => {
    const saved = localStorage.getItem('healthNotes');
    return saved ? JSON.parse(saved) : [];
  });
  const [editingNote, setEditingNote] = useState<Note | null>(null);

  useEffect(() => {
    localStorage.setItem('healthData', JSON.stringify(healthData));
    localStorage.setItem('healthNotes', JSON.stringify(notes));
  }, [healthData, notes]);

  const handleReset = () => {
    if (window.confirm('Are you sure you want to reset all fields? Your note will be saved.')) {
      const noteToSave = currentEntry.notes.trim();
      if (noteToSave) {
        const newNote: Note = {
          id: Date.now().toString(),
          date: currentEntry.date,
          content: noteToSave,
          createdAt: new Date().toISOString()
        };
        setNotes(prev => [newNote, ...prev]);
      }
      setCurrentEntry(defaultEntry);
    }
  };

  const handleDeleteNote = (noteId: string) => {
    if (window.confirm('Are you sure you want to delete this note?')) {
      setNotes(prev => prev.filter(note => note.id !== noteId));
    }
  };

  const handleEditNote = (note: Note) => {
    setEditingNote(note);
  };

  const handleSaveEdit = (noteId: string, newContent: string) => {
    setNotes(prev => prev.map(note => 
      note.id === noteId 
        ? { ...note, content: newContent }
        : note
    ));
    setEditingNote(null);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setHealthData(prev => [...prev, currentEntry]);
    if (currentEntry.notes.trim()) {
      const newNote: Note = {
        id: Date.now().toString(),
        date: currentEntry.date,
        content: currentEntry.notes,
        createdAt: new Date().toISOString()
      };
      setNotes(prev => [newNote, ...prev]);
    }
    setCurrentEntry(defaultEntry);
  };

  const handleDeleteEntry = (date: string) => {
    if (window.confirm('Are you sure you want to delete this entry?')) {
      setHealthData(prev => prev.filter(entry => entry.date !== date));
    }
  };

  const handleResetInsights = () => {
    if (window.confirm('Are you sure you want to reset all health data? This cannot be undone.')) {
      setHealthData([]);
      localStorage.removeItem('healthData');
    }
  };

  const symptoms = [
    'Cramps', 'Headache', 'Fatigue', 'Bloating', 'Backache',
    'Breast Tenderness', 'Mood Swings', 'Acne', 'Insomnia'
  ];

  const getChartData = (): { date: string; sleep: number; water: number; exercise: number; }[] => {
    return healthData.slice(-7).map(entry => ({
      date: entry.date,
      sleep: entry.sleep,
      water: entry.water,
      exercise: entry.exercise
    }));
  };

  return (
    <div className="max-w-7xl mx-auto p-6">
      <h1 className="text-3xl font-bold text-purple-600 mb-8">Women's Health Tracker</h1>

      <div className="flex space-x-4 mb-8 overflow-x-auto pb-2">
        <button
          onClick={() => setActiveTab('daily')}
          className={`px-4 py-2 rounded-lg whitespace-nowrap ${
            activeTab === 'daily' ? 'bg-purple-600 text-white' : 'bg-gray-100'
          }`}
        >
          Daily Log
        </button>
        <button
          onClick={() => setActiveTab('calendar')}
          className={`px-4 py-2 rounded-lg whitespace-nowrap ${
            activeTab === 'calendar' ? 'bg-purple-600 text-white' : 'bg-gray-100'
          }`}
        >
          Calendar View
        </button>
        <button
          onClick={() => setActiveTab('insights')}
          className={`px-4 py-2 rounded-lg whitespace-nowrap ${
            activeTab === 'insights' ? 'bg-purple-600 text-white' : 'bg-gray-100'
          }`}
        >
          Insights
        </button>
        <button
          onClick={() => setActiveTab('notes')}
          className={`px-4 py-2 rounded-lg whitespace-nowrap ${
            activeTab === 'notes' ? 'bg-purple-600 text-white' : 'bg-gray-100'
          }`}
        >
          Notes
        </button>
        <button
          onClick={() => setActiveTab('goals')}
          className={`px-4 py-2 rounded-lg whitespace-nowrap ${
            activeTab === 'goals' ? 'bg-purple-600 text-white' : 'bg-gray-100'
          }`}
        >
          Goals
        </button>
        <button
          onClick={() => setActiveTab('reminders')}
          className={`px-4 py-2 rounded-lg whitespace-nowrap ${
            activeTab === 'reminders' ? 'bg-purple-600 text-white' : 'bg-gray-100'
          }`}
        >
          Reminders
        </button>
        <button
          onClick={() => setActiveTab('journal')}
          className={`px-4 py-2 rounded-lg whitespace-nowrap ${
            activeTab === 'journal' ? 'bg-purple-600 text-white' : 'bg-gray-100'
          }`}
        >
          Mood Journal
        </button>
      </div>

      {activeTab === 'daily' && (
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-semibold mb-4">Menstrual Flow</h2>
            <div className="flex space-x-4">
              {['none', 'light', 'medium', 'heavy'].map((flow) => (
                <button
                  key={flow}
                  type="button"
                  onClick={() => setCurrentEntry({ ...currentEntry, menstrualFlow: flow as any })}
                  className={`px-4 py-2 rounded-lg ${
                    currentEntry.menstrualFlow === flow
                      ? 'bg-pink-600 text-white'
                      : 'bg-gray-100'
                  }`}
                >
                  {flow.charAt(0).toUpperCase() + flow.slice(1)}
                </button>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-semibold mb-4">Mood</h2>
            <div className="flex space-x-4">
              {['happy', 'neutral', 'sad', 'anxious'].map((mood) => (
                <button
                  key={mood}
                  type="button"
                  onClick={() => setCurrentEntry({ ...currentEntry, mood: mood as any })}
                  className={`px-4 py-2 rounded-lg ${
                    currentEntry.mood === mood
                      ? 'bg-purple-600 text-white'
                      : 'bg-gray-100'
                  }`}
                >
                  {mood.charAt(0).toUpperCase() + mood.slice(1)}
                </button>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-semibold mb-4">Symptoms</h2>
            <div className="grid grid-cols-3 gap-4">
              {symptoms.map((symptom) => (
                <label
                  key={symptom}
                  className="flex items-center space-x-2 cursor-pointer"
                >
                  <input
                    type="checkbox"
                    checked={currentEntry.symptoms.includes(symptom)}
                    onChange={(e) => {
                      const newSymptoms = e.target.checked
                        ? [...currentEntry.symptoms, symptom]
                        : currentEntry.symptoms.filter(s => s !== symptom);
                      setCurrentEntry({ ...currentEntry, symptoms: newSymptoms });
                    }}
                    className="form-checkbox h-5 w-5 text-purple-600"
                  />
                  <span>{symptom}</span>
                </label>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white rounded-lg shadow-md p-6">
              <h2 className="text-xl font-semibold mb-4">Sleep</h2>
              <div className="flex items-center space-x-2">
                <Moon className="text-purple-600" />
                <input
                  type="number"
                  min="0"
                  max="24"
                  value={currentEntry.sleep}
                  onChange={(e) => setCurrentEntry({ ...currentEntry, sleep: Number(e.target.value) })}
                  className="form-input w-full rounded-lg"
                  placeholder="Hours of sleep"
                />
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-md p-6">
              <h2 className="text-xl font-semibold mb-4">Water Intake</h2>
              <div className="flex items-center space-x-2">
                <Droplet className="text-blue-600" />
                <input
                  type="number"
                  min="0"
                  value={currentEntry.water}
                  onChange={(e) => setCurrentEntry({ ...currentEntry, water: Number(e.target.value) })}
                  className="form-input w-full rounded-lg"
                  placeholder="Glasses of water"
                />
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-md p-6">
              <h2 className="text-xl font-semibold mb-4">Exercise</h2>
              <div className="flex items-center space-x-2">
                <Activity className="text-green-600" />
                <input
                  type="number"
                  min="0"
                  value={currentEntry.exercise}
                  onChange={(e) => setCurrentEntry({ ...currentEntry, exercise: Number(e.target.value) })}
                  className="form-input w-full rounded-lg"
                  placeholder="Minutes of exercise"
                />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-semibold mb-4">Nutrition</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <label className="flex items-center space-x-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={currentEntry.nutrition.breakfast}
                  onChange={(e) => setCurrentEntry({
                    ...currentEntry,
                    nutrition: { ...currentEntry.nutrition, breakfast: e.target.checked }
                  })}
                  className="form-checkbox h-5 w-5 text-purple-600"
                />
                <span>Breakfast</span>
              </label>
              <label className="flex items-center space-x-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={currentEntry.nutrition.lunch}
                  onChange={(e) => setCurrentEntry({
                    ...currentEntry,
                    nutrition: { ...currentEntry.nutrition, lunch: e.target.checked }
                  })}
                  className="form-checkbox h-5 w-5 text-purple-600"
                />
                <span>Lunch</span>
              </label>
              <label className="flex items-center space-x-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={currentEntry.nutrition.dinner}
                  onChange={(e) => setCurrentEntry({
                    ...currentEntry,
                    nutrition: { ...currentEntry.nutrition, dinner: e.target.checked }
                  })}
                  className="form-checkbox h-5 w-5 text-purple-600"
                />
                <span>Dinner</span>
              </label>
              <div className="flex items-center space-x-2">
                <label>Snacks:</label>
                <input
                  type="number"
                  min="0"
                  value={currentEntry.nutrition.snacks}
                  onChange={(e) => setCurrentEntry({
                    ...currentEntry,
                    nutrition: { ...currentEntry.nutrition, snacks: Number(e.target.value) }
                  })}
                  className="form-input w-20 rounded-lg"
                />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-semibold">Notes</h2>
              <button
                type="button"
                onClick={handleReset}
                className="flex items-center space-x-2 text-purple-600 hover:text-purple-700"
              >
                <RotateCcw size={20} />
                <span>Reset Form</span>
              </button>
            </div>
            <textarea
              value={currentEntry.notes}
              onChange={(e) => setCurrentEntry({ ...currentEntry, notes: e.target.value })}
              className="form-textarea w-full rounded-lg"
              rows={3}
              placeholder="Add any additional notes about your day..."
            />
          </div>

          <button
            type="submit"
            className="w-full bg-purple-600 text-white py-2 px-4 rounded-lg hover:bg-purple-700 transition-colors"
          >
            Save Entry
          </button>
        </form>
      )}

      {activeTab === 'calendar' && (
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-xl font-semibold mb-4">Calendar View</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {healthData.map((entry) => (
              <div
                key={entry.date}
                className="p-4 border rounded-lg hover:shadow-md transition-shadow relative group"
              >
                <button
                  onClick={() => handleDeleteEntry(entry.date)}
                  className="absolute top-2 right-2 text-red-600 hover:text-red-700 opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  <Trash2 size={18} />
                </button>
                <div className="font-semibold">{new Date(entry.date).toLocaleDateString()}</div>
                <div className={`text-sm ${
                  entry.menstrualFlow === 'none' ? 'text-gray-400' : 'text-pink-600'
                }`}>
                  Flow: {entry.menstrualFlow.charAt(0).toUpperCase() + entry.menstrualFlow.slice(1)}
                </div>
                <div className="text-sm text-purple-600">Mood: {entry.mood}</div>
                {entry.symptoms.length > 0 && (
                  <div className="text-sm text-gray-600 mt-2">
                    Symptoms: {entry.symptoms.join(', ')}
                  </div>
                )}
                <div className="mt-2 text-sm">
                  <div>Sleep: {entry.sleep}hrs</div>
                  <div>Water: {entry.water} glasses</div>
                  <div>Exercise: {entry.exercise}min</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === 'insights' && (
        <div className="space-y-6">
          <div className="flex justify-between items-center">
            <h2 className="text-xl font-semibold">Health Insights</h2>
            <button
              onClick={handleResetInsights}
              className="flex items-center space-x-2 text-red-600 hover:text-red-700"
            >
              <RotateCcw size={20} />
              <span>Reset All Data</span>
            </button>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-semibold mb-4">Weekly Trends</h2>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={getChartData()}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="date" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Line type="monotone" dataKey="sleep" stroke="#8b5cf6" name="Sleep (hours)" />
                  <Line type="monotone" dataKey="water" stroke="#3b82f6" name="Water (glasses)" />
                  <Line type="monotone" dataKey="exercise" stroke="#10b981" name="Exercise (minutes)" />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-semibold mb-4">Summary</h2>
            {healthData.length === 0 ? (
              <p className="text-gray-500">No data available. Start tracking your health to see insights!</p>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div>
                  <h3 className="font-semibold text-gray-600">Most Common Symptoms</h3>
                  <ul className="mt-2 space-y-1">
                    {Object.entries(
                      healthData.reduce((acc, entry) => {
                        entry.symptoms.forEach(symptom => {
                          acc[symptom] = (acc[symptom] || 0) + 1;
                        });
                        return acc;
                      }, {} as Record<string, number>)
                    )
                      .sort(([, a], [, b]) => b - a)
                      .slice(0, 3)
                      .map(([symptom, count]) => (
                        <li key={symptom} className="text-sm">
                          {symptom}: {count} times
                        </li>
                      ))}
                  </ul>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-600">Average Sleep</h3>
                  <p className="mt-2">
                    {(healthData.reduce((acc, entry) => acc + entry.sleep, 0) / healthData.length || 0).toFixed(1)} hours
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-600">Exercise Consistency</h3>
                  <p className="mt-2">
                    {(healthData.filter(entry => entry.exercise > 0).length / healthData.length * 100 || 0).toFixed(0)}% of days
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {activeTab === 'notes' && (
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-xl font-semibold mb-4">Notes History</h2>
          {notes.length === 0 ? (
            <p className="text-gray-500">No notes yet. Start tracking your health journey!</p>
          ) : (
            <div className="space-y-4">
              {notes.map(note => (
                <div key={note.id} className="border-b pb-4">
                  <div className="flex justify-between items-start mb-2">
                    <div className="flex items-center space-x-2">
                      <span className="font-semibold">{new Date(note.date).toLocaleDateString()}</span>
                      <span className="text-sm text-gray-500">
                        {new Date(note.createdAt).toLocaleTimeString()}
                      </span>
                    </div>
                    <div className="flex space-x-2">
                      <button
                        onClick={() => handleEditNote(note)}
                        className="text-purple-600 hover:text-purple-700"
                      >
                        <Edit2 size={18} />
                      </button>
                      <button
                        onClick={() => handleDeleteNote(note.id)}
                        className="text-red-600 hover:text-red-700"
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </div>
                  {editingNote?.id === note.id ? (
                    <div className="space-y-2">
                      <textarea
                        value={editingNote.content}
                        onChange={(e) => setEditingNote({ ...editingNote, content: e.target.value })}
                        className="form-textarea w-full rounded-lg"
                        rows={3}
                      />
                      <div className="flex space-x-2">
                        <button
                          onClick={() => handleSaveEdit(note.id, editingNote.content)}
                          className="px-3 py-1 bg-purple-600 text-white rounded-lg hover:bg-purple-700"
                        >
                          Save
                        </button>
                        <button
                          onClick={() => setEditingNote(null)}
                          className="px-3 py-1 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300"
                        >
                          Cancel
                        </button>
                      </div>
                    </div>
                  ) : (
                    <p className="text-gray-700 whitespace-pre-wrap">{note.content}</p>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {activeTab === 'goals' && <HealthGoals />}
      {activeTab === 'reminders' && <HealthReminders />}
      {activeTab === 'journal' && <MoodJournal />}
    </div>
  );
};

export default HealthTracker;