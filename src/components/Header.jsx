import { useState } from "react";

const Header = () => {
  const [open, setOpen] = useState(false);

  return (
    <header className="header">
      <div className="logo">BEST VISIONS</div>

      <nav className={`nav ${open ? "open" : ""}`}>
        <a href="#">Home</a>
        <a href="#">About us</a>
        <a href="#">Products</a>
        <a href="#">Contact</a>
      </nav>


<div className="right">
  <span className="icon">🌐</span>
  <span className="lang-text">EN</span>
  <span className="arrow">▼</span>
</div>
    <div className="nav-right">
        <input type="text" placeholder="🔍Search..." />
      </div>
      <button className="btn-dark desktop-only">Request Quote</button>

      {/* Hamburger */}
      <div
        className={`hamburger ${open ? "active" : ""}`}
        onClick={() => setOpen(!open)}
      >
        <span />
        <span />
        <span />
      </div>
    </header>
  );
};

export default Header;