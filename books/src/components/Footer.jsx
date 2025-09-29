import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="py-3 my-4 border-top">
      <ul className="nav justify-content-center pb-3 mb-3">
        <li className="nav-item">
          <Link to="/" className="nav-link px-2 text-body-secondary">
            Home
          </Link>
        </li>
        <li className="nav-item">
          <Link to="/team" className="nav-link px-2 text-body-secondary">
            Team
          </Link>
        </li>
        <li className="nav-item">
          <Link to="/contact" className="nav-link px-2 text-body-secondary">
            Contact
          </Link>
        </li>
      </ul>
      <p className="text-center text-body-secondary">
        &copy; 2025 NF Academy Bookstore
      </p>
    </footer>
  );
}

export default Footer;
