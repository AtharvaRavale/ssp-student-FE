import { Link, NavLink, Outlet } from "react-router-dom";
import InquiryPopup from "../components/InquiryPopup";

export default function PublicLayout() {
  return (
    <div className="public-site-wrapper">
      <header className="public-header">
        <div className="header-container">
          <Link to="/" className="logo-brand" aria-label="SSPlive home">
            <span className="logo-ssp">SSP</span>
            <span className="logo-live">
              live
              <span className="pulse-dot" />
            </span>
          </Link>

          <nav className="header-nav" aria-label="Public navigation">
            <NavLink
              to="/"
              end
              className={({ isActive }) =>
                `nav-link ${isActive ? "active" : ""}`
              }
            >
              Home
            </NavLink>

            <NavLink
              to="/masterclasses"
              className={({ isActive }) =>
                `nav-link ${isActive ? "active" : ""}`
              }
            >
              Masterclasses
            </NavLink>

            <NavLink
              to="/why-ssplive"
              className={({ isActive }) =>
                `nav-link ${isActive ? "active" : ""}`
              }
            >
              Why SSPlive
            </NavLink>
          </nav>

          <div className="header-actions">
            <Link to="/career" className="btn btn-secondary">
              Join as Trainer
            </Link>

            <Link to="/masterclasses" className="btn btn-primary">
              Register Interest
            </Link>
          </div>
        </div>
      </header>

      <main className="public-main-content">
        <Outlet />
      </main>

      <InquiryPopup />
    </div>
  );
}
