import { useState, useRef, useEffect } from 'react';
import './UserProfileDropdown.css';

interface UserProfileDropdownProps {
  userFullName: string;
  userEmail: string;
  userPicture: string;
  onLogout: () => void;
}

const UserProfileDropdown = ({
  userFullName,
  userEmail,
  userPicture,
  onLogout,
}: UserProfileDropdownProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const getInitials = () => {
    return userFullName.charAt(0).toUpperCase() || 'U';
  };

  return (
    <div className="user-profile-dropdown" ref={dropdownRef}>
      <button
        className="profile-trigger"
        onClick={() => setIsOpen(!isOpen)}
        aria-label="User menu"
      >
        {userPicture ? (
          <img src={userPicture} alt="User" className="profile-avatar" />
        ) : (
          <div className="profile-avatar-placeholder">
            {getInitials()}
          </div>
        )}
      </button>

      {isOpen && (
        <div className="profile-dropdown-menu">
          <div className="profile-header">
            {userPicture ? (
              <img src={userPicture} alt="User" className="profile-avatar-large" />
            ) : (
              <div className="profile-avatar-placeholder-large">
                {getInitials()}
              </div>
            )}
            <div className="profile-info">
              <h4>{userFullName}</h4>
              <p>{userEmail}</p>
            </div>
          </div>
          <div className="profile-divider"></div>
          <button className="profile-logout-btn" onClick={onLogout}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/>
              <polyline points="16 17 21 12 16 7"/>
              <line x1="21" y1="12" x2="9" y2="12"/>
            </svg>
            <span>Logout</span>
          </button>
        </div>
      )}
    </div>
  );
};

export default UserProfileDropdown;
