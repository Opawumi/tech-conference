import React, { useState } from 'react';

const Navbar = () => {
  const [open, setOpen] = useState(false);

  return (
    <nav className="navbar">
      <div className="logo">
      <img
        src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRwdsJXAx91_krsMOLcYvk25yU3eWSuDt44WQ&s"
        alt="UniqueTech Logo"
        className="logo-img"
        
      />
      UniqueTech
      </div>
      <button
        className="menu-toggle"
        aria-label="Toggle navigation"
        onClick={() => setOpen(!open)}
      >
        <span className="bar"></span>
        <span className="bar"></span>
        <span className="bar"></span>
      </button>
      <ul className={`nav-links${open ? ' open' : ''}`}>
        <li><a href="#register" onClick={() => setOpen(false)}>Register</a></li>
        <li><a href="#schedule" onClick={() => setOpen(false)}>Schedule</a></li>
        <li><a href="#faq" onClick={() => setOpen(false)}>FAQs</a></li>
      </ul>
    </nav>
  );
};

export default Navbar;