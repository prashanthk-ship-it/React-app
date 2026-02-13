import { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import ThemeToggleIcon from './ThemeToggleIcon';
import UserProfileDropdown from './UserProfileDropdown';
import ConfirmModal from './ConfirmModal';
import './Navbar.css';

const Navbar = () => {
  const [userEmail, setUserEmail] = useState('');
  const [userFullName, setUserFullName] = useState('');
  const [userPicture, setUserPicture] = useState('');
  const [showLogoutModal, setShowLogoutModal] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const email = localStorage.getItem('userEmail');
    const fullName = localStorage.getItem('userFullName');
    const picture = localStorage.getItem('userPicture');
    
    setUserEmail(email || 'User');
    setUserFullName(fullName || email || 'User');
    setUserPicture(picture || '');
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('isAuthenticated');
    localStorage.removeItem('userEmail');
    localStorage.removeItem('userFirstName');
    localStorage.removeItem('userLastName');
    localStorage.removeItem('userFullName');
    localStorage.removeItem('userPicture');
    localStorage.removeItem('loginMethod');
    setShowLogoutModal(false);
    navigate('/');
  };

  const handleLogoutClick = () => {
    setShowLogoutModal(true);
  };

  const handleCancelLogout = () => {
    setShowLogoutModal(false);
  };

  return (
    <>
      <nav className={`app-navbar ${isScrolled ? 'scrolled' : ''}`}>
        <div className="nav-brand">
          <div className="brand-icon">
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 2L2 7l10 5 10-5-10-5z"/>
              <path d="M2 17l10 5 10-5"/>
              <path d="M2 12l10 5 10-5"/>
            </svg>
          </div>
          <h2>MyApp</h2>
        </div>
        <div className="nav-right">
          <ThemeToggleIcon />
          <UserProfileDropdown
            userFullName={userFullName}
            userEmail={userEmail}
            userPicture={userPicture}
            onLogout={handleLogoutClick}
          />
        </div>
      </nav>

      <ConfirmModal
        isOpen={showLogoutModal}
        title="Logout Confirmation"
        message="Do you want to log out?"
        confirmText="Logout"
        cancelText="Cancel"
        onConfirm={handleLogout}
        onCancel={handleCancelLogout}
      />
    </>
  );
};

export default Navbar;
