import { NavLink } from "react-router-dom";

function Navbar() {
  return (
    <header className="d-flex flex-wrap align-items-center justify-content-between py-3 mb-4 border-bottom container-fluid px-5">
      <div className="d-flex align-items-center">
        <i
          className="fa-solid fa-book-open-reader"
          style={{ color: "#5b83c8", fontSize: "30px" }}
        />
        <span className="ms-2 fs-4 fw-bold">Bookstore</span>
      </div>

      <ul className="nav col-12 col-md-auto mb-2 justify-content-center mb-md-0">
        <li>
          <NavLink to="/" end className="nav-link px-3">
            Home
          </NavLink>
        </li>
        <li>
          <NavLink to="/book" className="nav-link px-3">
            Book
          </NavLink>
        </li>
        <li>
          <NavLink to="/team" className="nav-link px-3">
            Team
          </NavLink>
        </li>
        <li>
          <NavLink to="/contact" className="nav-link px-3">
            Contact
          </NavLink>
        </li>
      </ul>

      <div className="text-end">
        <NavLink to="/login" className="btn btn-outline-primary me-2">
          Login
        </NavLink>
        <NavLink to="/register" className="btn btn-primary">
          Sign-up
        </NavLink>
      </div>
    </header>
  );
}

export default Navbar;
