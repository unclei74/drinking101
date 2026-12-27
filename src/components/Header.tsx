import React from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { SITE } from "../data";

function SearchIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M10 18a8 8 0 1 1 5.292-14.01A8 8 0 0 1 10 18Zm0-2a6 6 0 1 0-4.243-1.757A5.982 5.982 0 0 0 10 16Zm10.707 5.293-5.096-5.096 1.414-1.414 5.096 5.096-1.414 1.414Z"/>
    </svg>
  );
}

export default function Header() {
  const navigate = useNavigate();

  return (
    <header className="topbar">
      <div className="container">
        <div className="topbar-inner">
          <a className="brand" href="/" aria-label="Drinking 101 Home">
            {SITE.name}
          </a>

          <nav className="nav" aria-label="Primary">
            {SITE.nav.map((item) => (
              <NavLink
                key={item.href}
                to={item.href}
                className={({ isActive }) => (isActive ? "active" : undefined)}
                end={item.href === "/"}
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="actions">
            <button
              className="icon-btn"
              type="button"
              aria-label="Search"
              onClick={() => navigate("/what-is")}
              title="Search (opens What Is)"
            >
              <SearchIcon />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
