// Persistent footer with copyright and contact links
import { Link } from 'react-router-dom';

function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <p className="footer-copy">© 2026 Tiansheng Fu · Boston, MA</p>
        <div className="footer-links">
          <a href="mailto:tsf25@bu.edu" className="footer-link">
            BU Email
          </a>
          <a
            href="https://github.com/tsf25"
            target="_blank"
            rel="noreferrer"
            className="footer-link"
          >
            GitHub
          </a>
          <Link to="/contact" className="footer-link">
            Contact
          </Link>
        </div>
      </div>
    </footer>
  );
}

export default Footer;