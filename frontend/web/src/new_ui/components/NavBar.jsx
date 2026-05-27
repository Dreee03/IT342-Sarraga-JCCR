import React from 'react';
import { NavLink, Link } from 'react-router-dom';

export default function NavBar({ role = 'CUSTOMER', userEmail }) {
  return (
    <header className="w-full border-b border-jccr-border bg-jccr-bg px-4 py-3 md:px-6 md:py-4 flex items-center justify-between gap-4">
      <Link to="/dashboard" className="flex items-center gap-3 min-w-0 group">
        <img src="/logo192.png" alt="JCCR" className="w-10 h-10 rounded-md shrink-0" />
        <div className="leading-tight min-w-0">
          <div className="text-sm font-extrabold group-hover:text-jccr-accent transition-colors">JCCR</div>
          <div className="text-xs text-jccr-muted truncate">Johan's Cheap Car Rentals</div>
        </div>
      </Link>

      <nav className="flex items-center gap-3 md:gap-4 overflow-x-auto whitespace-nowrap">
        <NavLink to="/dashboard" className="px-3 py-2 rounded-md text-sm hover:text-jccr-accent">Dashboard</NavLink>
        <NavLink to="/booking" className="px-3 py-2 rounded-md text-sm hover:text-jccr-accent">Booking</NavLink>
        <NavLink to="/destinations" className="px-3 py-2 rounded-md text-sm hover:text-jccr-accent">Destinations</NavLink>
        {role === 'CAR_OWNER' && (
          <NavLink to="/owner/calendar" className="px-3 py-2 rounded-md text-sm hover:text-jccr-accent">📅 Host Management</NavLink>
        )}
        <div className="ml-4 flex items-center gap-2">
          <span className="text-xs text-jccr-muted truncate max-w-[12rem]">{userEmail}</span>
        </div>
      </nav>
    </header>
  );
}
