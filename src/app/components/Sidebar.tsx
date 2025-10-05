'use client';
import React from 'react';
import { LayoutDashboard, BarChart2, ShoppingCart, Settings, HelpCircle, LogOut } from 'lucide-react';
import { usePathname } from 'next/navigation';

const sidebarItems = [
  { name: 'Dashboard', icon: LayoutDashboard, path: '/dashboard' },
  { name: 'Analytics', icon: BarChart2, path: '/analytics' },
  { name: 'Products', icon: ShoppingCart, path: '/products' },
];

const Sidebar: React.FC = () => {
    const pathname = usePathname();

  return (
    <aside className="fixed top-0 left-0 w-64 h-full bg-sidebar-bg border-r border-border-color z-10">
      <div className="flex flex-col h-full">
        <div className="flex items-center justify-center h-20 border-b border-border-color">
          <h1 className="text-2xl font-bold text-text-primary">Salence</h1>
        </div>
        <nav className="flex-1 px-4 py-6 space-y-2">
          {sidebarItems.map((item) => (
            <a
              key={item.name}
              href={item.path}
              className={`flex items-center px-4 py-2.5 text-sm font-medium rounded-lg transition-colors
                ${pathname === item.path
                    ? 'bg-accent-green-light text-accent-green'
                    : 'text-text-secondary hover:bg-card-bg hover:text-text-primary'
                }`
              }
            >
              <item.icon className="w-5 h-5 mr-3" />
              {item.name}
            </a>
          ))}
        </nav>
        <div className="px-4 py-6 border-t border-border-color space-y-2">
            <a href="#" className="flex items-center px-4 py-2.5 text-sm font-medium text-text-secondary rounded-lg hover:bg-card-bg hover:text-text-primary">
                <Settings className="w-5 h-5 mr-3" />
                Settings
            </a>
            <a href="#" className="flex items-center px-4 py-2.5 text-sm font-medium text-text-secondary rounded-lg hover:bg-card-bg hover:text-text-primary">
                <HelpCircle className="w-5 h-5 mr-3" />
                Help
            </a>
            <a href="#" className="flex items-center px-4 py-2.5 text-sm font-medium text-text-secondary rounded-lg hover:bg-card-bg hover:text-text-primary">
                <LogOut className="w-5 h-5 mr-3" />
                Log out
            </a>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;