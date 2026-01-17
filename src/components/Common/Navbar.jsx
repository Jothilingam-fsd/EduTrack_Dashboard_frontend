import React, { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../../context/AuthContext';
import '../../styles/Components.css';

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to={`/${user?.role}`} className="navbar-brand">
          Analytics Dashboard
        </Link>
        
        <div className="navbar-menu">
          <div className="navbar-links">
            {user?.role === 'teacher' && (
              <>
                <Link to="/teacher" className="nav-link">Dashboard</Link>
                <Link to="/teacher/articles" className="nav-link">My Articles</Link>
                <Link to="/teacher/create" className="nav-link">Create Article</Link>
              </>
            )}
            
            {user?.role === 'student' && (
              <>
                <Link to="/student" className="nav-link">Dashboard</Link>
                <Link to="/student/articles" className="nav-link">Browse Articles</Link>
                <Link to="/student/highlights" className="nav-link">My Highlights</Link>
              </>
            )}
          </div>
          
          <div className="navbar-user">
            <span className="user-name">{user?.name}</span>
            <span className="user-role">({user?.role})</span>
            <button onClick={handleLogout} className="btn-logout">
              Logout
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;