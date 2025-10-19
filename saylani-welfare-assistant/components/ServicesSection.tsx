import React from 'react';

interface ServiceCardProps {
  // FIX: Replaced JSX.Element with React.ReactElement to resolve namespace issue.
  icon: React.ReactElement;
  title: string;
  description: string;
  buttonText: string;
  onClick: () => void;
  isExternalLink?: boolean;
  href?: string;
}

const ServiceCard: React.FC<ServiceCardProps> = ({ icon, title, description, buttonText, onClick, isExternalLink, href }) => (
  <div className="bg-white rounded-xl shadow-lg p-8 flex flex-col items-center text-center transform hover:-translate-y-2 transition-transform duration-300">
    <div className="bg-green-100 p-4 rounded-full mb-4">
      {icon}
    </div>
    <h3 className="text-2xl font-bold text-gray-900 mb-2">{title}</h3>
    <p className="text-gray-600 mb-6 flex-grow">{description}</p>
    {isExternalLink ? (
      <a href={href} target="_blank" rel="noopener noreferrer" className="mt-auto bg-green-600 text-white font-semibold py-2 px-6 rounded-full hover:bg-green-700 transition duration-300">
        {buttonText}
      </a>
    ) : (
      <button onClick={onClick} className="mt-auto bg-green-600 text-white font-semibold py-2 px-6 rounded-full hover:bg-green-700 transition duration-300">
        {buttonText}
      </button>
    )}
  </div>
);

interface ServicesSectionProps {
  onRegisterClick: () => void;
  onDonateClick: () => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({ onRegisterClick, onDonateClick }) => {
  const services = [
    {
      icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v.01" /></svg>,
      title: "Roti Bank",
      description: "Providing free, nutritious meals to the underprivileged across the country. Your donation can feed a family.",
      buttonText: "Donate Food",
      onClick: onDonateClick,
    },
    {
      icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>,
      title: "Mass IT Training",
      description: "Empowering the youth with in-demand IT skills to build a brighter future for Pakistan.",
      buttonText: "Register Now",
      onClick: onRegisterClick,
    },
    {
      icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>,
      title: "Appointments",
      description: "Schedule an appointment for collaboration or to discuss partnership opportunities with us via Calendly.",
      buttonText: "Schedule a Meeting",
      onClick: () => {},
      isExternalLink: true,
      href: "https://calendly.com/",
    },
  ];

  return (
    <section className="bg-gray-50 py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-extrabold text-gray-900">Our Core Services</h2>
          <p className="mt-4 text-lg text-gray-600">Making a difference through dedicated programs.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {services.map((service, index) => (
            <ServiceCard key={index} {...service} />
          ))}
        </div>
      </div>
    </section>
  );
};