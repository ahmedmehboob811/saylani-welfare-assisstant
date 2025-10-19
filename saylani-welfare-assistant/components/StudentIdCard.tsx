
import React from 'react';
import type { Student } from '../types';

interface StudentIdCardProps {
  student: Student;
  onClose: () => void;
}

export const StudentIdCard: React.FC<StudentIdCardProps> = ({ student, onClose }) => {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg shadow-2xl w-full max-w-sm relative transform transition-all duration-300 scale-100 animate-fade-in-up">
        <div className="p-6">
            <h2 className="text-center text-2xl font-bold text-green-600 mb-4">Registration Successful!</h2>
            <div className="bg-gray-100 border-2 border-green-500 rounded-xl p-6 shadow-inner">
              <div className="flex items-center justify-between pb-4 border-b-2 border-gray-200">
                <div className="flex items-center space-x-2">
                   <svg className="h-8 w-8 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                  </svg>
                  <span className="font-bold text-lg text-gray-700">Saylani Mass IT Training</span>
                </div>
              </div>

              <div className="flex items-center space-x-6 mt-6">
                <div className="w-24 h-24 bg-gray-300 rounded-md flex items-center justify-center">
                   <img src={`https://i.pravatar.cc/150?u=${student.id}`} alt="Student" className="rounded-md w-full h-full object-cover"/>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900">{student.name}</h3>
                  <p className="text-gray-600">Student ID: {student.id}</p>
                </div>
              </div>

              <div className="mt-6 space-y-2">
                <div>
                  <p className="text-xs text-gray-500 font-semibold">COURSE</p>
                  <p className="text-md font-medium text-gray-800">{student.course}</p>
                </div>
                 <div>
                  <p className="text-xs text-gray-500 font-semibold">CONTACT</p>
                  <p className="text-md font-medium text-gray-800">{student.contact}</p>
                </div>
              </div>
            </div>
            <p className="text-center text-sm text-gray-600 mt-6">A confirmation has been sent to you. Please save a screenshot of this card.</p>
            <button
                onClick={onClose}
                className="w-full mt-4 bg-green-600 text-white font-bold py-3 px-4 rounded-md hover:bg-green-700 transition duration-300"
            >
                Close
            </button>
        </div>
      </div>
    </div>
  );
};
