import React, { useState } from "react";
import { Link, NavLink, useNavigate, useLocation } from "react-router-dom";
import Logo from "./Logo";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const navLinks = [
    { name: "Home", to: "/" },
    { name: "About", to: "#about" },
    { name: "Contact", to: "#contact" },
  ];

  const navigate = useNavigate();
  const location = useLocation();

  const handleAnchorClick = (e, to) => {
    e.preventDefault();

    const id = to.replace("#", "");

    const scrollToId = () => {
      const element = document.getElementById(id);

      if (element) {
        element.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      }
    };

    if (location.pathname !== "/") {
      navigate("/");
      setTimeout(scrollToId, 200);
    } else {
      scrollToId();
    }
  };

 const navClass = ({ isActive } = { isActive: false }) =>
  `className="inline-flex items-center rounded-full px-5 py-2 text-base font-bold bg-slate-800 text-cyan-300 transition-all duration-300 hover:bg-cyan-400 hover:text-slate-950" ${
    isActive
      ? "bg-cyan-400 text-slate-950"
      : "bg-slate-800 text-cyan-300 hover:bg-cyan-400 hover:text-slate-950"
  }`;

  return (
    <header className="sticky top-0 z-50 w-full border-b border-slate-800 bg-slate-950/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        
        {/* Logo */}
        <Link to="/" className="flex items-center gap-3">
          <Logo className="h-11 w-11" />

          <div>
            <p className="text-sm font-bold uppercase tracking-wider text-cyan-300">
              Pravin Health Nexus
            </p>

            <p className="text-xs text-slate-400">
              Powered by Pravin Rathod
            </p>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-8 md:flex">
          <nav className="flex items-center gap-8">
            {navLinks.map((link) => {
              if (link.to.startsWith("#")) {
                return (
                  <a
                    key={link.to}
                    href={link.to}
                    onClick={(e) => handleAnchorClick(e, link.to)}
                    className="inline-flex items-center rounded-full px-5 py-2 text-base font-bold bg-slate-800 text-cyan-300 transition-all duration-300 hover:bg-cyan-400 hover:text-slate-950"
                  >
                    {link.name}
                  </a>
                );
              }

              return (
                <NavLink
                  key={link.to}
                  to={link.to}
                  state={link.to === "/" ? { scrollTop: true } : undefined}
                  className={navClass}
                  onClick={() => {
                    if (link.to === "/" && location.pathname === "/") {
                      window.scrollTo({ top: 0, behavior: "smooth" });
                    }
                  }}
                >
                  {link.name}
                </NavLink>
              );
            })}
          </nav>

          <Link
            to="/login"
            className="rounded-full bg-cyan-400 px-5 py-2 text-sm font-semibold text-slate-950 transition-all duration-300 hover:bg-cyan-300"
          >
            Sign In
          </Link>
        </div>

        {/* Mobile Button */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="flex h-11 w-11 items-center justify-center rounded-lg border border-slate-700 text-white md:hidden"
        >
          {menuOpen ? "✕" : "☰"}
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="border-t border-slate-800 bg-slate-950 md:hidden">
          <div className="flex flex-col gap-3 px-6 py-4">
            {navLinks.map((link) => {
              if (link.to.startsWith("#")) {
                return (
                  <a
                    key={link.to}
                    href={link.to}
                    onClick={(e) => {
                      setMenuOpen(false);
                      handleAnchorClick(e, link.to);
                    }}
                    className="inline-flex items-center rounded-full px-4 py-3 text-sm font-semibold bg-slate-900/80 text-cyan-300 transition-all duration-300 hover:bg-slate-800 hover:text-white"
                  >
                    {link.name}
                  </a>
                );
              }

              return (
                <NavLink
                  key={link.to}
                  to={link.to}
                  onClick={() => setMenuOpen(false)}
                  className={({ isActive }) =>
                    `rounded-lg px-4 py-3 text-sm font-semibold transition-all duration-300 ${
                      isActive
                        ? "bg-slate-900 text-yellow-400"
                        : "text-orange-400 hover:bg-slate-900 hover:text-yellow-300"
                    }`
                  }
                >
                  {link.name}
                </NavLink>
              );
            })}

            <Link
              to="/login"
              onClick={() => setMenuOpen(false)}
              className="rounded-lg bg-cyan-400 px-4 py-3 text-center text-sm font-semibold text-slate-950 hover:bg-cyan-300"
            >
              Sign In
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}

export default Navbar;