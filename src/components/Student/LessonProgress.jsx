import React from 'react';
import { TrendingUp } from 'lucide-react';

const LessonProgress = () => {
  return (
    <div className="p-4 lg:p-8 max-w-7xl mx-auto">
      <div className="flex items-center mb-6">
        <TrendingUp className="w-8 h-8 text-purple-600 mr-3" />
        <h1 className="text-3xl font-bold text-gray-900">Lesson Progress</h1>
      </div>\n      <div className="bg-white rounded-lg shadow p-6">
        <p className="text-gray-600">Lesson progress tracking - Coming soon!</p>
      </div>
    </div>
  );
};

export default LessonProgress;
