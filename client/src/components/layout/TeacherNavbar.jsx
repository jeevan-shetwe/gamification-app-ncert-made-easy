import React from 'react';
import { NavLink, useLocation, useNavigate } from 'react-router-dom';
import { Home, Settings, Users, User, LogOut, MessageSquare, Info } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import ThemeSelector from '../common/ThemeSelector';

const TeacherNavbar = () => {
  const { user, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const navItems = [
    { name: 'Dashboard', path: '/teacher', icon: Home },
    { name: 'Students', path: '/teacher?tab=students', icon: Users },
    { name: 'Community', path: '/teacher/community', icon: MessageSquare },
    { name: 'Content', path: '/teacher?tab=content', icon: Settings },
    { name: 'Profile', path: '/teacher?tab=profile', icon: User },
    { name: 'About', path: '/teacher/about', icon: Info }
  ];

  const [isScrolled, setIsScrolled] = React.useState(false);

  React.useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className="sticky-top d-flex justify-content-between align-items-center mx-1 mx-md-4" style={{ zIndex: 1000, top: '10px', transition: 'all 0.3s ease-in-out', marginTop: isScrolled ? '5px' : '15px' }}>
      {/* Left Side - Profile Pill */}
      <div className={`bg-white shadow-sm d-none d-sm-flex align-items-center rounded-pill overflow-hidden`} style={{ transition: 'all 0.3s ease-in-out', padding: isScrolled ? '6px 12px' : '8px 20px 8px 8px' }}>
        <div className="bg-primary text-white rounded-circle d-flex align-items-center justify-content-center overflow-hidden flex-shrink-0" 
             style={{ width: isScrolled ? '36px' : '48px', height: isScrolled ? '36px' : '48px', transition: 'all 0.3s ease-in-out', border: '2px solid white' }}>
            {user?.avatar ? (
              <img src={`http://localhost:8005${user.avatar}`} alt="Avatar" className="w-100 h-100 object-fit-cover" />
            ) : (
              <span className="fw-bold">{user?.first_name?.[0]}{user?.last_name?.[0]}</span>
            )}
        </div>
        
        <div className="ms-3 text-start" style={{ 
          maxWidth: isScrolled ? '0px' : '150px', 
          opacity: isScrolled ? 0 : 1, 
          overflow: 'hidden', 
          transition: 'all 0.3s ease-in-out',
          whiteSpace: 'nowrap'
        }}>
          <h6 className="mb-0 fw-bold text-dark">{user?.first_name} {user?.last_name}</h6>
          <span className="text-success fw-bold" style={{ fontSize: '0.75rem' }}>
            Educator
          </span>
        </div>
      </div>

      {/* Right Side - Nav Links Pill */}
      <div className={`bg-white rounded-pill shadow-sm d-flex align-items-center`} style={{ transition: 'all 0.3s ease-in-out', padding: isScrolled ? '6px 12px' : '8px 16px', gap: isScrolled ? '8px' : '12px', width: '100%', maxWidth: 'max-content' }}>
        
        <style>{`.nav-scroll::-webkit-scrollbar { display: none; }`}</style>
        
        <div className="d-flex align-items-center nav-scroll" style={{ overflowX: 'auto', msOverflowStyle: 'none', scrollbarWidth: 'none', gap: isScrolled ? '8px' : '12px' }}>
        
        {navItems.map(item => {
          const itemPathname = item.path.split('?')[0];
          const itemSearch = item.path.split('?')[1] ? `?${item.path.split('?')[1]}` : '';
          const isActive = location.pathname === itemPathname && (itemSearch ? location.search === itemSearch : location.search === '');
          const Icon = item.icon;
          
          return (
            <NavLink 
              to={item.path} 
              key={item.name}
              className={`d-flex align-items-center flex-shrink-0 text-decoration-none rounded-pill ${isActive ? 'bg-primary text-white' : 'text-dark'}`}
              style={{ transition: 'all 0.3s ease-in-out', padding: isScrolled ? '6px' : '8px 16px' }}
              title={item.name}
            >
              <Icon size={isScrolled ? 18 : 20} strokeWidth={isActive ? 2.5 : 2} />
              <span className="fw-semibold ms-2 d-none d-lg-block" style={{ 
                maxWidth: (isScrolled || (!isActive && isScrolled)) ? '0px' : '100px', 
                opacity: (isScrolled) ? 0 : 1, 
                overflow: 'hidden', 
                transition: 'all 0.3s ease-in-out',
                whiteSpace: 'nowrap',
                display: isScrolled ? 'none' : 'block'
              }}>
                {item.name}
              </span>
            </NavLink>
          );
        })}

        </div>

        <ThemeSelector />

        <div className="border-start border-secondary" style={{ height: '20px', opacity: 0.2 }}></div>
        
        <button onClick={handleLogout} className="btn btn-link text-danger text-decoration-none d-flex align-items-center flex-shrink-0 rounded-pill" style={{ transition: 'all 0.3s ease-in-out', padding: isScrolled ? '6px' : '8px 16px', outline: 'none', border: 'none' }} title="Logout">
          <LogOut size={isScrolled ? 18 : 20} strokeWidth={2} />
          <span className="fw-semibold ms-2 d-none d-lg-block" style={{ 
            maxWidth: isScrolled ? '0px' : '100px', 
            opacity: isScrolled ? 0 : 1, 
            overflow: 'hidden', 
            transition: 'all 0.3s ease-in-out',
            whiteSpace: 'nowrap',
            display: isScrolled ? 'none' : 'block'
          }}>
            Logout
          </span>
        </button>
        <div style={{ width: '4px', flexShrink: 0 }}></div>
      </div>
    </nav>
  );
};

export default TeacherNavbar;
