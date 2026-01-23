
import React from 'react';
import { Link, useLocation } from 'react-router-dom';

interface LayoutProps {
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  const location = useLocation();

  const navItems = [
    { label: 'Inicio', path: '/dashboard', icon: 'home' },
    { label: 'Rutinas', path: '/class-detail/2', icon: 'exercise' },
    { label: 'Progreso', path: '#', icon: 'bar_chart' },
    { label: 'Perfil', path: '#', icon: 'person' },
  ];

  return (
    <div className="flex flex-col flex-1 pb-24">
      <div className="flex-1 overflow-y-auto no-scrollbar">
        {children}
      </div>
      <nav className="fixed bottom-0 w-full max-w-[480px] bg-white/80 dark:bg-zinc-900/80 backdrop-blur-md border-t border-zinc-200 dark:border-zinc-800 px-6 pb-6 pt-3 flex justify-between items-center z-20 nav-shadow">
        {navItems.map((item) => {
          const isActive = location.pathname.startsWith(item.path) && item.path !== '#';
          return (
            <Link 
              key={item.label}
              to={item.path} 
              className={`flex flex-col items-center gap-1 transition-colors ${isActive ? 'text-primary' : 'text-zinc-400 dark:text-zinc-500'}`}
            >
              <span className={`material-symbols-outlined ${isActive ? 'font-variation-fill' : ''}`}>{item.icon}</span>
              <span className="text-[10px] font-medium">{item.label}</span>
            </Link>
          );
        })}
      </nav>
    </div>
  );
};

export default Layout;
