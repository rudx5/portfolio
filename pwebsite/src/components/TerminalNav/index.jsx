import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import './styles.css';

// TerminalNav component provides navigation links styled like a terminal interface
const TerminalNav = () => {
  const location = useLocation();

  return (
    <nav className="terminal-nav">
      <div className="window-controls">
        <span className="control red" />
        <span className="control yellow" />
        <span className="control green" />
      </div>
      <div className="terminal-title">portfolio.exe</div>
      <div className="nav-links">
        <Link to="/" className={location.pathname === '/' ? 'active' : ''}>Home</Link>
        <Link to="/portfolio" className={location.pathname === '/portfolio' ? 'active' : ''}>Portfolio</Link>
        <Link to="/resume" className={location.pathname === '/resume' ? 'active' : ''}>Resume</Link>
        <Link to="/contact" className={location.pathname === '/contact' ? 'active' : ''}>Contact</Link>
      </div>
    </nav>
  );
};

export default TerminalNav;