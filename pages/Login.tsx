
import React, { useState } from 'react';
import { Logo, AppTitle } from '../components/Icons';

interface LoginProps {
  onLogin: () => void;
  onGoToSignup: () => void;
}

const Login: React.FC<LoginProps> = ({ onLogin, onGoToSignup }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  return (
    <div className="min-h-screen bg-white px-8 pt-12 flex flex-col items-center">
      <div className="flex items-center gap-3 mb-12 self-start">
        <Logo />
        <AppTitle />
      </div>

      <div className="w-full">
        <h1 className="text-3xl font-bold mb-8">Login</h1>

        <div className="space-y-4 mb-4">
          <input
            type="text"
            placeholder="Email or phone number"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full p-4 bg-gray-50 border border-gray-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-yellow-400"
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full p-4 bg-gray-50 border border-gray-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-yellow-400"
          />
        </div>

        <button className="text-sm text-gray-500 font-medium mb-8">Forgot password?</button>

        <button
          onClick={onLogin}
          className="w-full py-4 bg-[#FFEB3B] text-gray-800 font-bold rounded-xl shadow-lg active:scale-[0.98] transition-transform mb-6"
        >
          Login
        </button>

        <p className="text-center text-gray-600">
          Don't have an account?{' '}
          <button onClick={onGoToSignup} className="font-bold text-gray-800">Sign up</button>
        </p>
      </div>
    </div>
  );
};

export default Login;
