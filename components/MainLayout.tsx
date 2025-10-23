import React, { useState } from 'react';
// FIX: Use namespace import for react-router-dom to resolve module issues.
import * as ReactRouterDom from 'react-router-dom';
import { Home, User, Award, Code, Image as ImageIcon, Menu, X } from 'lucide-react';
import useLocalStorage from '../hooks/useLocalStorage';

const navItems = [
  { path: '/', icon: Home, label: 'Home' },
  { path: '/about', icon: User, label: 'About Me' },
  { path: '/achievements', icon: Award, label: 'Achievements' },
  { path: '/projects', icon: Code, label: 'Projects' },
  { path: '/gallery', icon: ImageIcon, label: 'Gallery' },
];

const Sidebar: React.FC<{ isOpen: boolean; toggle: () => void; profileImage: string | null }> = ({ isOpen, toggle, profileImage }) => (
  <>
    <div className={`fixed top-0 left-0 h-full z-40 transition-transform duration-300 ease-in-out ${isOpen ? 'translate-x-0' : '-translate-x-full'} md:translate-x-0 w-64 glassmorphism p-4 flex flex-col`}>
      <div className="text-center mb-8">
        <img src={profileImage || 'https://picsum.photos/100'} alt="Profile" className="w-24 h-24 rounded-full mx-auto object-cover border-2 border-cyan-400 shadow-[0_0_15px_var(--glow-cyan)]" />
        <h2 className="mt-4 text-2xl font-display text-white">FionaVerse</h2>
      </div>
      <nav className="flex-grow">
        <ul>
          {navItems.map(item => (
            <li key={item.path}>
              <ReactRouterDom.NavLink 
                to={item.path} 
                className={({ isActive }) => `flex items-center p-3 my-2 rounded-lg transition-all duration-200 ${isActive ? 'bg-pink-500/30 text-white shadow-[0_0_10px_var(--glow-pink)]' : 'text-gray-300 hover:bg-cyan-500/20 hover:text-white'}`}
                onClick={() => window.innerWidth < 768 && toggle()}
              >
                <item.icon className="mr-3" />
                {item.label}
              </ReactRouterDom.NavLink>
            </li>
          ))}
        </ul>
      </nav>
      <div className="text-center text-xs text-gray-400">
        © 2024 FionaVerse. All Rights Reserved.
      </div>
    </div>
    {isOpen && <div onClick={toggle} className="fixed inset-0 bg-black/50 z-30 md:hidden"></div>}
  </>
);

const MainLayout: React.FC = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [profileImage] = useLocalStorage<string | null>('fionaVerse_loginImage', null);

  const toggleSidebar = () => setSidebarOpen(!sidebarOpen);

  return (
    <div className="flex h-screen bg-transparent">
      <Sidebar isOpen={sidebarOpen} toggle={toggleSidebar} profileImage={profileImage} />
      <main className="flex-1 md:ml-64 h-screen overflow-y-auto">
        <button onClick={toggleSidebar} className="fixed top-4 left-4 z-50 p-2 rounded-full glassmorphism md:hidden">
          {sidebarOpen ? <X className="text-white" /> : <Menu className="text-white" />}
        </button>
        <div className="p-4 sm:p-6 md:p-8">
          <ReactRouterDom.Outlet />
        </div>
      </main>
    </div>
  );
};

export default MainLayout;