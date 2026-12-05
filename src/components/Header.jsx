// Persistent top navigation bar with custom SVG logo and active route links
import { Link, NavLink } from 'react-router-dom';
import logo from '../assets/logo.svg';

function Header() {
  return (
    <header className="site-header">
      <div className="header-inner">
        <Link to="/" className="brand-link">
          <img src={logo} alt="Tiansheng Fu monogram" className="brand-logo" width="38" height="38" />
          <div className="brand-text">
            <span className="brand-name">Tiansheng Fu</span>
            <span className="brand-role">Software Development</span>
          </div>
        </Link>

        <nav className="main-nav" aria-label="Primary Navigation">
          <NavLink to="/" end className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}>
            Home
          </NavLink>
          <NavLink to="/about" className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}>
            About
          </NavLink>
          <NavLink to="/resume" className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}>
            Resume
          </NavLink>
          <NavLink to="/projects" className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}>
            Projects
          </NavLink>
          <NavLink to="/gallery" className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}>
            Gallery
          </NavLink>
          <NavLink to="/contact" className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}>
            Contact
          </NavLink>
        </nav>
      </div>
    </header>
  );
}

export default Header;