import React from 'react';
import { useTheme } from '../../hooks/useTheme';
import { Moon, Sun, Palette } from 'lucide-react';

const ThemeSelector = () => {
  const { theme, setTheme } = useTheme();

  return (
    <div className="dropdown">
      <button 
        className="btn btn-outline-secondary rounded-pill dropdown-toggle d-flex align-items-center justify-content-center gap-2 px-3" 
        type="button" 
        data-bs-toggle="dropdown" 
        aria-expanded="false"
        title="Change Theme"
      >
        {theme === 'light' && <><Sun size={18} className="text-warning" /> <span className="small d-none d-md-inline fw-bold">Light</span></>}
        {theme === 'dark' && <><Moon size={18} className="text-secondary" /> <span className="small d-none d-md-inline fw-bold">Dark</span></>}
        {theme === 'rainbow' && <><Palette size={18} className="text-danger" /> <span className="small d-none d-md-inline fw-bold">Rainbow</span></>}
      </button>
      <ul className="dropdown-menu dropdown-menu-end shadow border-0" style={{ minWidth: '150px' }}>
        <li>
          <button className={`dropdown-item d-flex align-items-center gap-2 ${theme === 'light' ? 'active' : ''}`} onClick={() => setTheme('light')}>
            <Sun size={16} /> Light Mode
          </button>
        </li>
        <li>
          <button className={`dropdown-item d-flex align-items-center gap-2 ${theme === 'dark' ? 'active' : ''}`} onClick={() => setTheme('dark')}>
            <Moon size={16} /> Dark Mode
          </button>
        </li>
        <li>
          <button className={`dropdown-item d-flex align-items-center gap-2 ${theme === 'rainbow' ? 'active' : ''}`} onClick={() => setTheme('rainbow')}>
            <Palette size={16} /> Rainbow Mode
          </button>
        </li>
      </ul>
    </div>
  );
};

export default ThemeSelector;
