
import React from 'react';
import { Page } from '../types';

interface BottomNavProps {
  activePage: Page;
  onNavigate: (page: Page) => void;
}

const BottomNav: React.FC<BottomNavProps> = ({ activePage, onNavigate }) => {
  const tabs: { id: Page; label: string; icon: string }[] = [
    { id: 'home', label: 'Home', icon: 'fa-house' },
    { id: 'orders', label: 'Orders', icon: 'fa-rectangle-list' },
    { id: 'account', label: 'Account', icon: 'fa-user' },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-100 px-6 py-3 flex justify-between items-center z-50 safe-area-bottom shadow-[0_-1px_10px_rgba(0,0,0,0.05)]">
      {tabs.map((tab) => (
        <button
          key={tab.id}
          onClick={() => onNavigate(tab.id)}
          className={`flex flex-col items-center gap-1 transition-colors ${
            activePage === tab.id ? 'text-green-600' : 'text-gray-400'
          }`}
        >
          <i className={`fa-solid ${tab.icon} text-xl`}></i>
          <span className="text-xs font-medium">{tab.label}</span>
        </button>
      ))}
    </nav>
  );
};

export default BottomNav;
