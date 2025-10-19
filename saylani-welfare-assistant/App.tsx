
import React, { useState } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { ServicesSection } from './components/ServicesSection';
import { Chatbot } from './components/Chatbot';
import { Footer } from './components/Footer';
import { RegistrationModal } from './components/RegistrationModal';
import { DonationModal } from './components/DonationModal';
import type { Student } from './types';
import { StudentIdCard } from './components/StudentIdCard';

export default function App() {
  const [isRegistrationOpen, setIsRegistrationOpen] = useState(false);
  const [isDonationOpen, setIsDonationOpen] = useState(false);
  const [registeredStudent, setRegisteredStudent] = useState<Student | null>(null);

  const handleRegister = (student: Student) => {
    setRegisteredStudent(student);
    setIsRegistrationOpen(false);
  };

  const handleCloseCard = () => {
    setRegisteredStudent(null);
  };

  return (
    <div className="min-h-screen bg-gray-50 font-sans text-gray-800">
      <Header />
      <main>
        <Hero onRegisterClick={() => setIsRegistrationOpen(true)} />
        <ServicesSection 
          onRegisterClick={() => setIsRegistrationOpen(true)} 
          onDonateClick={() => setIsDonationOpen(true)} 
        />
      </main>
      <Footer />
      <Chatbot />

      {isRegistrationOpen && (
        <RegistrationModal 
          onClose={() => setIsRegistrationOpen(false)} 
          onRegister={handleRegister} 
        />
      )}

      {isDonationOpen && (
        <DonationModal onClose={() => setIsDonationOpen(false)} />
      )}
      
      {registeredStudent && (
        <StudentIdCard student={registeredStudent} onClose={handleCloseCard} />
      )}
    </div>
  );
}
