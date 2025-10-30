
import React from 'react';
import { Page, User } from '../types';
import { HomeIcon, SparklesIcon, UserCircleIcon, BriefcaseIcon, AdminIcon } from './icons/Icons';

interface NavbarProps {
  activePage: Page;
  navigate: (page: Page) => void;
  currentUser: User;
}

const NavItem: React.FC<{
  label: string;
  icon: React.ReactNode;
  isActive: boolean;
  onClick: () => void;
}> = ({ label, icon, isActive, onClick }) => (
  <button
    onClick={onClick}
    className={`flex flex-col items-center justify-center w-full pt-2 pb-1 transition-colors duration-200 ${
      isActive ? 'text-primary' : 'text-gray-500 hover:text-primary'
    }`}
    aria-label={label}
  >
    {icon}
    <span className="text-xs font-medium">{label}</span>
  </button>
);

const Navbar: React.FC<NavbarProps> = ({ activePage, navigate, currentUser }) => {
  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white shadow-[0_-2px_10px_rgba(0,0,0,0.05)] z-50 border-t border-gray-200">
      <div className="max-w-4xl mx-auto flex justify-around">
        <NavItem label="Home" icon={<HomeIcon />} isActive={activePage === 'home'} onClick={() => navigate('home')} />
        <NavItem label="Skills" icon={<SparklesIcon />} isActive={activePage === 'skills'} onClick={() => navigate('skills')} />
        {!currentUser.isMonkMode && (
            <NavItem label="Earn" icon={<BriefcaseIcon />} isActive={activePage === 'earn'} onClick={() => navigate('earn')} />
        )}
        <NavItem label="Profile" icon={<UserCircleIcon />} isActive={activePage === 'profile'} onClick={() => navigate('profile')} />
        {currentUser.isAdmin && (
           <NavItem label="Admin" icon={<AdminIcon />} isActive={activePage === 'admin'} onClick={() => navigate('admin')} />
        )}
      </div>
    </nav>
  );
};

export default Navbar;