import React from 'react';
import { FileText } from 'lucide-react';

const Assignments = () => {
  return (
    <div className="p-4 lg:p-8 max-w-7xl mx-auto">
      <div className="flex items-center mb-6">
        <FileText className="w-8 h-8 text-yellow-600 mr-3" />
        <h1 className="text-3xl font-bold text-gray-900">Assignments</h1>
      </div>
      <div className="bg-white rounded-lg shadow p-6">
        <p className="text-gray-600">Assignments - Coming soon!</p>
      </div>
    </div>
  );
};

export default Assignments;
