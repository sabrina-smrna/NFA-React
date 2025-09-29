import { Link, NavLink } from "react-router-dom";

function Navbar() {
  return (
    <header className="d-flex flex-wrap align-items-center justify-content-between py-3 mb-4 border-bottom">
      <div className="col-md-3 mb-2 mb-md-0">
        <Link
          to="/"
          className="d-inline-flex align-items-center link-body-emphasis text-decoration-none"
        >
          <i
            className="fa-solid fa-book-open-reader"
            style={{ color: "#5b83c8", fontSize: "35px" }}
          />
          <span className="ms-2 fs-4 fw-bold">Bookstore</span>
        </Link>
      </div>

      <ul className="nav col-12 col-md-auto mb-2 justify-content-center mb-md-0">
        <li>
          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              `nav-link px-3 ${isActive ? "fw-bold text-primary" : ""}`
            }
          >
            Home
          </NavLink>
        </li>
        <li>
          <NavLink
            to="/team"
            className={({ isActive }) =>
              `nav-link px-3 ${isActive ? "fw-bold text-primary" : ""}`
            }
          >
            Team
          </NavLink>
        </li>
        <li>
          <NavLink
            to="/contact"
            className={({ isActive }) =>
              `nav-link px-3 ${isActive ? "fw-bold text-primary" : ""}`
            }
          >
            Contact
          </NavLink>
        </li>
      </ul>

      <div className="col-md-3 text-end">
        <button type="button" className="btn btn-outline-primary me-2">
          Login
        </button>
        <button type="button" className="btn btn-primary">
          Sign-up
        </button>
      </div>
    </header>
  );
}

export default Navbar;
