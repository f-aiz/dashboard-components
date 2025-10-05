import React from 'react';
import { Search, Bell, User } from 'lucide-react';

const Header: React.FC = () => {
  return (
    <header className="flex items-center justify-between h-20 px-8 border-b border-border-color">
      <div>
        <h2 className="text-xl font-semibold text-text-primary">Welcome back, Jenny!</h2>
        <p className="text-sm text-text-secondary">Here's what's happening with your store today.</p>
      </div>
      <div className="flex items-center space-x-6">
        <div className="relative">
          <Search className="absolute w-5 h-5 text-text-secondary top-2.5 left-3" />
          <input
            type="text"
            placeholder="Search..."
            className="w-64 pl-10 pr-4 py-2 text-sm text-text-primary bg-background border border-border-color rounded-lg focus:outline-none focus:ring-2 focus:ring-accent-green"
          />
        </div>
        <button className="relative text-text-secondary hover:text-text-primary">
          <Bell className="w-6 h-6" />
          <span className="absolute top-0 right-0 w-2 h-2 bg-red-500 rounded-full"></span>
        </button>
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-card-bg rounded-full flex items-center justify-center border border-border-color">
            <User className="w-6 h-6 text-text-secondary" />
          </div>
          <div>
            <p className="text-sm font-medium text-text-primary">Jenny Wilson</p>
            <p className="text-xs text-text-secondary">jenny@example.com</p>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;

