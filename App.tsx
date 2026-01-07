
import React, { useState, useCallback, useEffect } from 'react';
import { Subject, Chapter } from './types';
import { SUBJECTS } from './constants';
import SubjectList from './components/SubjectList';
import ChapterSidebar from './components/ChapterSidebar';
import NoteViewer from './components/NoteViewer';
import { generateChapterNotes } from './services/geminiService';

const App: React.FC = () => {
  const [selectedSubject, setSelectedSubject] = useState<Subject | null>(null);
  const [selectedChapter, setSelectedChapter] = useState<Chapter | null>(null);
  const [notes, setNotes] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(false);
  const [searchQuery, setSearchQuery] = useState('');

  // Auto-generate notes when chapter changes
  useEffect(() => {
    const fetchNotes = async () => {
      if (selectedSubject && selectedChapter) {
        setLoading(true);
        try {
          const result = await generateChapterNotes(selectedSubject.name, selectedChapter.title);
          setNotes(result);
        } catch (error) {
          setNotes("Failed to load notes. Please check your API key.");
        } finally {
          setLoading(false);
        }
      }
    };

    if (selectedChapter) {
      fetchNotes();
    }
  }, [selectedChapter, selectedSubject]);

  const handleSubjectSelect = (subject: Subject) => {
    setSelectedSubject(subject);
    setSelectedChapter(null);
    setNotes('');
  };

  const handleBackToSubjects = () => {
    setSelectedSubject(null);
    setSelectedChapter(null);
    setNotes('');
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      {/* Header */}
      <header className="sticky top-0 z-30 bg-white border-b border-gray-200 shadow-sm px-6 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div 
            className="flex items-center gap-3 cursor-pointer group"
            onClick={handleBackToSubjects}
          >
            <div className="bg-blue-600 p-2 rounded-lg group-hover:bg-blue-700 transition-colors">
              <span className="text-white text-xl">📘</span>
            </div>
            <div>
              <h1 className="text-xl font-bold text-gray-900 tracking-tight">NCERT Notes <span className="text-blue-600">Pro</span></h1>
              <p className="text-xs text-gray-500 font-medium">Class 10 CBSE Curriculum</p>
            </div>
          </div>

          <div className="hidden md:flex items-center bg-gray-100 rounded-full px-4 py-2 w-1/3">
            <span className="text-gray-400 mr-2">🔍</span>
            <input 
              type="text" 
              placeholder="Search chapters..." 
              className="bg-transparent border-none focus:ring-0 text-sm w-full"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          <div className="flex gap-4">
            <button className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-blue-700 transition-colors shadow-lg shadow-blue-200">
              Download App
            </button>
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-7xl mx-auto w-full p-4 md:p-6 lg:p-8">
        {!selectedSubject ? (
          <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
            <div className="text-center space-y-4 py-8">
              <h2 className="text-4xl font-extrabold text-gray-900">Your Class 10th Study Buddy</h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                Comprehensive, well-organized short notes for every chapter in the NCERT Class 10 textbooks. 
                Perfect for quick revision and deep understanding.
              </p>
            </div>
            
            <SubjectList onSelect={handleSubjectSelect} />

            <div className="bg-gradient-to-br from-blue-600 to-indigo-700 rounded-3xl p-10 text-white overflow-hidden relative shadow-2xl">
              <div className="relative z-10">
                <h3 className="text-3xl font-bold mb-4">Board Exams are coming!</h3>
                <p className="text-blue-100 mb-8 max-w-xl text-lg leading-relaxed">
                  Join over 10,000+ students who use our AI-powered notes to score 95%+ in their boards. 
                  Quick, concise, and focused on the important topics.
                </p>
                <div className="flex flex-wrap gap-4">
                  <div className="bg-white/20 backdrop-blur-md px-6 py-3 rounded-2xl flex items-center gap-3">
                    <span className="text-2xl">✨</span>
                    <span className="font-semibold">Smart Revision</span>
                  </div>
                  <div className="bg-white/20 backdrop-blur-md px-6 py-3 rounded-2xl flex items-center gap-3">
                    <span className="text-2xl">⚡</span>
                    <span className="font-semibold">Instant Access</span>
                  </div>
                </div>
              </div>
              <div className="absolute top-0 right-0 w-1/2 h-full bg-white/10 -skew-x-12 transform translate-x-1/2"></div>
            </div>
          </div>
        ) : (
          <div className="flex flex-col md:flex-row gap-6 h-[calc(100vh-10rem)] min-h-[500px] animate-in fade-in duration-500">
            {/* Sidebar */}
            <div className="w-full md:w-80 flex-shrink-0">
              <button 
                onClick={handleBackToSubjects}
                className="mb-4 text-gray-600 hover:text-blue-600 flex items-center gap-2 font-medium transition-colors"
              >
                <span>←</span> Back to Subjects
              </button>
              <ChapterSidebar 
                subject={selectedSubject} 
                selectedChapterId={selectedChapter?.id}
                onSelectChapter={setSelectedChapter}
              />
            </div>

            {/* Content Area */}
            <div className="flex-1 overflow-y-auto">
              <NoteViewer 
                content={notes} 
                loading={loading}
                chapterTitle={selectedChapter?.title || ''}
                subjectName={selectedSubject.name}
              />
            </div>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-100 py-8 px-6 mt-12">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2">
            <span className="text-blue-600 font-bold">NCERT Pro</span>
            <span className="text-gray-400">|</span>
            <span className="text-sm text-gray-500">© 2024 Study Assistant</span>
          </div>
          <div className="flex gap-6 text-sm text-gray-500 font-medium">
            <a href="#" className="hover:text-blue-600">Privacy Policy</a>
            <a href="#" className="hover:text-blue-600">Terms of Service</a>
            <a href="#" className="hover:text-blue-600">Contact Us</a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
