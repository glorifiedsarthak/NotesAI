
import React from 'react';
import { Subject, Chapter } from '../types';

interface ChapterSidebarProps {
  subject: Subject;
  selectedChapterId?: string;
  onSelectChapter: (chapter: Chapter) => void;
}

const ChapterSidebar: React.FC<ChapterSidebarProps> = ({ subject, selectedChapterId, onSelectChapter }) => {
  return (
    <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden h-full flex flex-col">
      <div className={`${subject.color} p-4 text-white`}>
        <h2 className="text-lg font-bold flex items-center gap-2">
          <span>{subject.icon}</span>
          {subject.name} Chapters
        </h2>
      </div>
      <div className="flex-1 overflow-y-auto p-2">
        {subject.chapters.map((chapter, index) => (
          <button
            key={chapter.id}
            onClick={() => onSelectChapter(chapter)}
            className={`w-full text-left p-4 mb-2 rounded-xl transition-all duration-200 flex items-start gap-3 group ${
              selectedChapterId === chapter.id
                ? 'bg-blue-50 text-blue-700 font-semibold border-l-4 border-blue-600'
                : 'hover:bg-gray-50 text-gray-700'
            }`}
          >
            <span className="text-xs font-mono text-gray-400 mt-1">{String(index + 1).padStart(2, '0')}</span>
            <span className="flex-1 text-sm">{chapter.title}</span>
          </button>
        ))}
      </div>
    </div>
  );
};

export default ChapterSidebar;
