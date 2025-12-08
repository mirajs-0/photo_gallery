import { Link, useLocation } from 'react-router-dom';
import '../../styles/Navigation.css';

const Navigation = () => {
  const location = useLocation();

  const isActive = (path) => {
    return location.pathname === path ? 'active' : '';
  };

  return (
    <header className="navigation">
      <div className="header-container">
        {/* Logo */}
        <Link to="/" className="logo">
          <img src="/mjlogo.png" alt="MJ Photography Logo" />
        </Link>

        {/* Navigation Menu */}
        <nav>
          <ul className="navbar">
            <li>
              <Link to="/" className={`nav-link ${isActive('/')}`}>
                HOME
              </Link>
            </li>
            <li>
              <Link to="/info" className={`nav-link ${isActive('/info')}`}>
                INFO
              </Link>
            </li>
            <li>
              <Link to="/gallery" className={`nav-link ${isActive('/gallery')}`}>
                GALLERY
              </Link>
            </li>
            <li>
              <Link to="/services" className={`nav-link ${isActive('/services')}`}>
                SERVICES
              </Link>
            </li>
            <li>
              <Link to="/contact" className={`nav-link ${isActive('/contact')}`}>
                CONTACT
              </Link>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
};

export default Navigation;
