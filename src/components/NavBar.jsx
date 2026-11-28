import React, { useState, useEffect } from "react";
import { NavLink, useLocation } from "react-router-dom";
import "./NavBar.css";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { pathname } = useLocation();
  const [isScrolled, setIsScrolled] = useState(false);
  const isHome = pathname === "/";

  const closeMenu = () => {
    setMenuOpen(false);
  };

  // Close menus when resizing back to desktop
  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth > 768) {
        setMenuOpen(false);
      }
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  useEffect(() => {
    if (!isHome) {
      return undefined;
    }

    const onScroll = () => {
      const spotlight = document.querySelector(".fh-spot");
      const exitProgress = spotlight
        ? Number.parseFloat(spotlight.style.getPropertyValue("--x")) || 0
        : 0;
      setIsScrolled(exitProgress >= 0.99);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [isHome]);

  return (
    <nav
      className={`navbar${isHome ? " navbar-home" : ""}${isHome && isScrolled ? " navbar-home-scrolled" : ""}`}
    >
      {/* LEFT LOGO */}
      <div className="nav-left">
        <img src="/logo_new.svg" alt="ENT Logo" className="logo-img" />
      </div>

      {/* HAMBURGER */}
      <button
        className={`hamburger ${menuOpen ? "is-open" : ""}`}
        aria-label="Toggle menu"
        aria-expanded={menuOpen}
        onClick={() => setMenuOpen((o) => !o)}
      >
        <span className="bar" />
        <span className="bar" />
        <span className="bar" />
      </button>

      {/* NAV LINKS */}
      <ul className={`nav-links ${menuOpen ? "open" : ""}`}>
        <li>
          <NavLink to="/" end onClick={closeMenu}>
            HOME
          </NavLink>
        </li>

        <li>
          <NavLink to="/about" onClick={closeMenu}>
            ABOUT
          </NavLink>
        </li>

        <li>
          <NavLink to="/studentVentures" onClick={closeMenu}>
            VENTURES
          </NavLink>
        </li>

        <li>
          <NavLink to="/recruitment" onClick={closeMenu}>
            RECRUITMENT
          </NavLink>
        </li>

        <li>
          <NavLink to="/brothers" onClick={closeMenu}>
            BROTHERS
          </NavLink>
        </li>

        {/*
        <li>
          <NavLink to="/newsletter" onClick={closeMenu}>
            NEWSLETTER
          </NavLink>
        </li>
        */}
      </ul>
    </nav>
  );
}
