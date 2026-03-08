import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './Navbar.css';

export default function Navbar() {
  const { user, logout, getInitials, getFirstName } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  if (!user) return null;

  return (
    <nav className="navbar" id="main-navbar">
      <div className="navbar-inner">
        <div className="navbar-left">
          <div className="navbar-avatar" title={user.full_name}>
            {getInitials(user.full_name)}
          </div>
          <span className="navbar-username">{getFirstName(user.full_name)}</span>
        </div>

        <div className="navbar-center">
          <div className="navbar-links">
            <NavLink 
              to="/feed" 
              className={({ isActive }) => `navbar-link ${isActive ? 'navbar-link-active' : ''}`}
              id="nav-feed"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2" y="3" width="20" height="14" rx="2" ry="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/>
              </svg>
              Feed
            </NavLink>
            <NavLink 
              to="/report" 
              className={({ isActive }) => `navbar-link ${isActive ? 'navbar-link-active' : ''}`}
              id="nav-report"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="12" y1="18" x2="12" y2="12"/><line x1="9" y1="15" x2="15" y2="15"/>
              </svg>
              Report
            </NavLink>
          </div>
        </div>

        <div className="navbar-right">
          <button className="btn btn-ghost navbar-logout" onClick={handleLogout} id="nav-logout">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/>
            </svg>
            <span className="logout-text">Logout</span>
          </button>
        </div>
      </div>
    </nav>
  );
}
