
import React from 'react';
import { Subject } from '../types';
import { SUBJECTS } from '../constants';

interface SubjectListProps {
  onSelect: (subject: Subject) => void;
  selectedId?: string;
}

const SubjectList: React.FC<SubjectListProps> = ({ onSelect, selectedId }) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 p-4">
      {SUBJECTS.map((subject) => (
        <button
          key={subject.id}
          onClick={() => onSelect(subject)}
          className={`group relative overflow-hidden rounded-2xl p-6 transition-all duration-300 hover:shadow-xl ${
            selectedId === subject.id 
              ? 'ring-4 ring-blue-400 scale-105' 
              : 'hover:scale-102 bg-white border border-gray-100'
          }`}
        >
          <div className={`absolute top-0 right-0 w-24 h-24 -mr-8 -mt-8 opacity-10 rounded-full ${subject.color}`}></div>
          <div className="flex flex-col items-center text-center space-y-3">
            <span className="text-4xl">{subject.icon}</span>
            <h3 className="text-xl font-bold text-gray-800">{subject.name}</h3>
            <p className="text-sm text-gray-500">{subject.chapters.length} Chapters</p>
          </div>
        </button>
      ))}
    </div>
  );
};

export default SubjectList;
