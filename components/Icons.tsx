
import React from 'react';

export const Logo: React.FC<{ className?: string }> = ({ className = "w-12 h-12" }) => (
  <div className={`relative ${className}`}>
    <div className="bg-green-600 rounded-lg p-1">
       <i className="fa-solid fa-basket-shopping text-white text-xl"></i>
    </div>
    <div className="absolute -top-1 -right-1 bg-red-500 rounded-full w-4 h-4 flex items-center justify-center">
       <i className="fa-solid fa-leaf text-white text-[8px]"></i>
    </div>
  </div>
);

export const AppTitle: React.FC = () => (
  <div className="flex flex-col">
    <span className="text-2xl font-bold leading-tight text-green-800">Ghar</span>
    <span className="text-2xl font-bold leading-tight text-green-800">Tak</span>
  </div>
);
