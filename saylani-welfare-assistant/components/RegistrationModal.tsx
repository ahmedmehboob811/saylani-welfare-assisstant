
import React, { useState } from 'react';
import type { Student } from '../types';
import { Course } from '../types';
import { AVAILABLE_COURSES } from '../constants';

interface RegistrationModalProps {
  onClose: () => void;
  onRegister: (student: Student) => void;
}

export const RegistrationModal: React.FC<RegistrationModalProps> = ({ onClose, onRegister }) => {
  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [course, setCourse] = useState<Course>(AVAILABLE_COURSES[0]);
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !contact.trim()) {
      setError('Please fill in all fields.');
      return;
    }
    setError('');
    const studentId = `SMIT-${Math.random().toString(36).substr(2, 6).toUpperCase()}`;
    onRegister({ name, contact, course, id: studentId });
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg shadow-xl p-8 w-full max-w-md relative animate-fade-in-up">
        <button onClick={onClose} className="absolute top-4 right-4 text-gray-500 hover:text-gray-800 text-2xl">&times;</button>
        <h2 className="text-3xl font-bold text-center text-gray-800 mb-6">IT Course Registration</h2>
        {error && <p className="text-red-500 text-center mb-4">{error}</p>}
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label htmlFor="name" className="block text-sm font-medium text-gray-700">Full Name</label>
            <input
              type="text"
              id="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-green-500 focus:border-green-500"
              placeholder="e.g., John Doe"
            />
          </div>
          <div>
            <label htmlFor="contact" className="block text-sm font-medium text-gray-700">Contact Number / Email</label>
            <input
              type="text"
              id="contact"
              value={contact}
              onChange={(e) => setContact(e.target.value)}
              className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-green-500 focus:border-green-500"
              placeholder="e.g., 0300-1234567"
            />
          </div>
          <div>
            <label htmlFor="course" className="block text-sm font-medium text-gray-700">Select Course</label>
            <select
              id="course"
              value={course}
              onChange={(e) => setCourse(e.target.value as Course)}
              className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-green-500 focus:border-green-500 sm:text-sm rounded-md"
            >
              {AVAILABLE_COURSES.map(c => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>
          <button type="submit" className="w-full bg-green-600 text-white font-bold py-3 px-4 rounded-md hover:bg-green-700 transition duration-300">
            Register
          </button>
        </form>
      </div>
    </div>
  );
};
