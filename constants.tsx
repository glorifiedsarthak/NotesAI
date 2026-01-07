
import React from 'react';
import { Subject } from './types';

export const SUBJECTS: Subject[] = [
  {
    id: 'science',
    name: 'Science',
    icon: '🧪',
    color: 'bg-blue-500',
    chapters: [
      { id: 'sci-1', title: 'Chemical Reactions and Equations' },
      { id: 'sci-2', title: 'Acids, Bases and Salts' },
      { id: 'sci-3', title: 'Metals and Non-metals' },
      { id: 'sci-4', title: 'Carbon and its Compounds' },
      { id: 'sci-5', title: 'Life Processes' },
      { id: 'sci-6', title: 'Control and Coordination' },
      { id: 'sci-7', title: 'How do Organisms Reproduce?' },
      { id: 'sci-8', title: 'Heredity' },
      { id: 'sci-9', title: 'Light - Reflection and Refraction' },
      { id: 'sci-10', title: 'The Human Eye and the Colourful World' },
      { id: 'sci-11', title: 'Electricity' },
      { id: 'sci-12', title: 'Magnetic Effects of Electric Current' },
      { id: 'sci-13', title: 'Our Environment' }
    ]
  },
  {
    id: 'mathematics',
    name: 'Mathematics',
    icon: '📐',
    color: 'bg-indigo-500',
    chapters: [
      { id: 'math-1', title: 'Real Numbers' },
      { id: 'math-2', title: 'Polynomials' },
      { id: 'math-3', title: 'Pair of Linear Equations in Two Variables' },
      { id: 'math-4', title: 'Quadratic Equations' },
      { id: 'math-5', title: 'Arithmetic Progressions' },
      { id: 'math-6', title: 'Triangles' },
      { id: 'math-7', title: 'Coordinate Geometry' },
      { id: 'math-8', title: 'Introduction to Trigonometry' },
      { id: 'math-9', title: 'Some Applications of Trigonometry' },
      { id: 'math-10', title: 'Circles' },
      { id: 'math-11', title: 'Areas Related to Circles' },
      { id: 'math-12', title: 'Surface Areas and Volumes' },
      { id: 'math-13', title: 'Statistics' },
      { id: 'math-14', title: 'Probability' }
    ]
  },
  {
    id: 'social-science',
    name: 'Social Science',
    icon: '🌍',
    color: 'bg-emerald-500',
    chapters: [
      { id: 'ss-1', title: 'The Rise of Nationalism in Europe' },
      { id: 'ss-2', title: 'Nationalism in India' },
      { id: 'ss-3', title: 'The Making of a Global World' },
      { id: 'ss-4', title: 'Resources and Development' },
      { id: 'ss-5', title: 'Forest and Wildlife Resources' },
      { id: 'ss-6', title: 'Water Resources' },
      { id: 'ss-7', title: 'Agriculture' },
      { id: 'ss-8', title: 'Power Sharing' },
      { id: 'ss-9', title: 'Federalism' },
      { id: 'ss-10', title: 'Gender, Religion and Caste' },
      { id: 'ss-11', title: 'Development' },
      { id: 'ss-12', title: 'Sectors of the Indian Economy' },
      { id: 'ss-13', title: 'Money and Credit' }
    ]
  },
  {
    id: 'english',
    name: 'English',
    icon: '📚',
    color: 'bg-amber-500',
    chapters: [
      { id: 'eng-1', title: 'A Letter to God' },
      { id: 'eng-2', title: 'Nelson Mandela: Long Walk to Freedom' },
      { id: 'eng-3', title: 'Two Stories about Flying' },
      { id: 'eng-4', title: 'From the Diary of Anne Frank' },
      { id: 'eng-5', title: 'Glimpses of India' },
      { id: 'eng-6', title: 'The Sermon at Benares' },
      { id: 'eng-7', title: 'The Proposal' },
      { id: 'eng-8', title: 'The Triumph of Surgery' },
      { id: 'eng-9', title: 'The Thief\'s Story' },
      { id: 'eng-10', title: 'The Midnight Visitor' }
    ]
  }
];
