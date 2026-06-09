import React from "react";

function Logo({ className = "h-11 w-11" }) {
  return (
    <div className={`inline-flex items-center justify-center rounded-3xl bg-gradient-to-br from-cyan-400 to-sky-500 p-2 shadow-lg shadow-cyan-500/20 ${className}`}>
      <svg viewBox="0 0 48 48" className="h-full w-full" aria-hidden="true">
        <defs>
          <linearGradient id="pr-logo-gradient" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#38bdf8" />
            <stop offset="100%" stopColor="#0ea5e9" />
          </linearGradient>
        </defs>
        <rect x="4" y="4" width="40" height="40" rx="14" fill="url(#pr-logo-gradient)" />
        <path d="M18 16v16h8a6 6 0 0 0 0-12h-8" stroke="white" strokeWidth="4" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M24 22h8M28 18v8" stroke="white" strokeWidth="4" strokeLinecap="round" />
      </svg>
    </div>
  );
}

export default Logo;
