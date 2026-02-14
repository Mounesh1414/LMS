import React from 'react';
import { ClipboardList } from 'lucide-react';

const TestsQuizzes = () => {
  return (
    <div className="p-4 lg:p-8 max-w-7xl mx-auto">
      <div className="flex items-center mb-6">
        <ClipboardList className="w-8 h-8 text-red-600 mr-3" />
        <h1 className="text-3xl font-bold text-gray-900">Tests & Assessments</h1>
      </div>
      <div className="bg-white rounded-lg shadow p-6">
        <p className="text-gray-600">Tests and Assessments - Coming soon!</p>
      </div>
    </div>
  );
};

export default TestsQuizzes;
