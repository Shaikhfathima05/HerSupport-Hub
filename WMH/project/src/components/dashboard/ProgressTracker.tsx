import React from 'react';
import { LineChart, Calendar, Trophy } from 'lucide-react';

export function ProgressTracker() {
  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <h2 className="text-xl font-semibold mb-4">Your Progress</h2>
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Calendar className="text-purple-600" size={20} />
            <span>Streak</span>
          </div>
          <span className="font-semibold">7 days</span>
        </div>
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Trophy className="text-purple-600" size={20} />
            <span>Completed Activities</span>
          </div>
          <span className="font-semibold">12</span>
        </div>
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <LineChart className="text-purple-600" size={20} />
            <span>Mood Trend</span>
          </div>
          <span className="text-green-600 font-semibold">↑ Improving</span>
        </div>
      </div>
    </div>
  );
}