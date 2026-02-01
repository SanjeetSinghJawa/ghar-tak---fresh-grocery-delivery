
import React, { useState } from 'react';
import { Logo, AppTitle } from '../components/Icons';

interface SignupProps {
  onSignup: () => void;
}

const Signup: React.FC<SignupProps> = ({ onSignup }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: ''
  });

  return (
    <div className="min-h-screen bg-[#FFEB3B] px-8 pt-12 flex flex-col items-center">
      <div className="flex items-center gap-3 mb-12 self-start">
        <Logo />
        <AppTitle />
      </div>

      <div className="w-full">
        <h1 className="text-3xl font-bold mb-8">Sign up</h1>

        <div className="space-y-4 mb-8">
          <div className="relative">
            <i className="fa-solid fa-user absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"></i>
            <input
              type="text"
              placeholder="Name"
              className="w-full p-4 pl-12 bg-white rounded-xl focus:outline-none"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            />
          </div>
          <div className="relative">
            <i className="fa-solid fa-envelope absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"></i>
            <input
              type="text"
              placeholder="Email or phone number"
              className="w-full p-4 pl-12 bg-white rounded-xl focus:outline-none"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            />
          </div>
          <div className="relative">
            <i className="fa-solid fa-lock absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"></i>
            <input
              type="password"
              placeholder="Password"
              className="w-full p-4 pl-12 bg-white rounded-xl focus:outline-none"
              value={formData.password}
              onChange={(e) => setFormData({ ...formData, password: e.target.value })}
            />
          </div>
        </div>

        <div className="bg-white/30 backdrop-blur-sm rounded-2xl p-6 mb-8 flex items-center gap-4">
          <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center text-green-600 text-2xl">
            <i className="fa-solid fa-gift"></i>
          </div>
          <div>
            <p className="text-sm font-medium text-gray-800">Refer and get</p>
            <p className="text-2xl font-black text-gray-900">$40 off</p>
          </div>
        </div>

        <button
          onClick={onSignup}
          className="w-full py-4 bg-gray-900 text-white font-bold rounded-xl shadow-lg active:scale-[0.98] transition-transform"
        >
          Create Account
        </button>
      </div>
    </div>
  );
};

export default Signup;
