import { useState, useEffect } from 'react';
import Sidebar from './Sidebar';
import Navbar from './Navbar';
import { Outlet } from 'react-router-dom';
import { ThemeContext } from '../../hooks/useTheme';

export default function Layout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(() => localStorage.getItem('theme') !== 'light');

  useEffect(() => {
    localStorage.setItem('theme', darkMode ? 'dark' : 'light');
    if (darkMode) {
      document.documentElement.classList.add('dark');
      document.documentElement.classList.remove('light');
    } else {
      document.documentElement.classList.remove('dark');
      document.documentElement.classList.add('light');
    }
  }, [darkMode]);

  const bgStyle = darkMode
    ? { background: 'linear-gradient(135deg, #0a0f1e 0%, #0f172a 50%, #0a0f1e 100%)' }
    : { background: 'linear-gradient(135deg, #f8fafc 0%, #f1f5f9 50%, #f8fafc 100%)' };

  const sidebarBg = darkMode ? '#080d1a' : '#ffffff';
  const navbarBg = darkMode ? 'rgba(10, 15, 30, 0.95)' : 'rgba(255, 255, 255, 0.95)';

  return (
    <ThemeContext.Provider value={{ darkMode }}>
      <div className={`flex h-screen overflow-hidden ${darkMode ? 'dark' : 'light'}`}>
        <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} darkMode={darkMode} sidebarBg={sidebarBg} />
        <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
          <Navbar
            onMenuClick={() => setSidebarOpen(true)}
            darkMode={darkMode}
            onToggleDark={() => setDarkMode(d => !d)}
            navbarBg={navbarBg}
          />
          <main className="flex-1 overflow-y-auto p-4 sm:p-6" style={bgStyle}>
            <div className="max-w-7xl mx-auto animate-fade-in">
              <Outlet />
            </div>
          </main>
        </div>
      </div>
    </ThemeContext.Provider>
  );
}
