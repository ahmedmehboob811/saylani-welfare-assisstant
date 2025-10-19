
import React, { useState } from 'react';

interface DonationModalProps {
  onClose: () => void;
}

export const DonationModal: React.FC<DonationModalProps> = ({ onClose }) => {
  const [amount, setAmount] = useState(1000);
  const [customAmount, setCustomAmount] = useState('');

  const presetAmounts = [500, 1000, 2500, 5000];

  const handleAmountClick = (value: number) => {
    setAmount(value);
    setCustomAmount('');
  };

  const handleCustomAmountChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setCustomAmount(value);
    setAmount(Number(value));
  };
  
  const handleDonate = () => {
    // In a real app, this would integrate with a payment gateway
    alert(`Thank you for your generous donation of PKR ${amount}!`);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg shadow-xl p-8 w-full max-w-md relative animate-fade-in-up">
        <button onClick={onClose} className="absolute top-4 right-4 text-gray-500 hover:text-gray-800 text-2xl">&times;</button>
        <h2 className="text-3xl font-bold text-center text-gray-800 mb-2">Make a Donation</h2>
        <p className="text-center text-gray-600 mb-6">Your contribution makes a huge difference!</p>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
          {presetAmounts.map(preset => (
            <button
              key={preset}
              onClick={() => handleAmountClick(preset)}
              className={`p-3 border-2 rounded-lg font-semibold transition-colors ${amount === preset && customAmount === '' ? 'bg-green-600 text-white border-green-600' : 'bg-white text-gray-700 border-gray-300 hover:border-green-500'}`}
            >
              PKR {preset}
            </button>
          ))}
        </div>

        <div className="mb-6">
          <label htmlFor="customAmount" className="block text-sm font-medium text-gray-700">Or enter a custom amount</label>
          <input
            type="number"
            id="customAmount"
            value={customAmount}
            onChange={handleCustomAmountChange}
            className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-green-500 focus:border-green-500"
            placeholder="e.g., 7500"
          />
        </div>

        <button 
          onClick={handleDonate}
          className="w-full bg-green-600 text-white font-bold py-3 px-4 rounded-md hover:bg-green-700 transition duration-300 disabled:bg-gray-400"
          disabled={!amount || amount <= 0}
        >
          Donate PKR {amount || 0}
        </button>
         <p className="text-xs text-center text-gray-500 mt-4">
           You will be redirected to our secure payment partner.
        </p>
      </div>
    </div>
  );
};
