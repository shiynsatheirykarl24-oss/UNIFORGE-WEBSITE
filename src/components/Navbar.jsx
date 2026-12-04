import { useState } from "react";
import logo from "../../assets/css/images/uniforge-removebg-preview.png";

const links = ["Home", "Solutions", "Products", "Work", "About Us", "Contact Us"];

export default function Navbar({ active }) {
  const [open, setOpen] = useState(false);

  return (
    <header className="navbar">
      <img src={logo} alt="UniForge" className="logo" />

      <button className="menu-btn" onClick={() => setOpen(!open)} aria-label="Menu">
        ☰
      </button>

      <nav className={open ? "nav-links open" : "nav-links"}>
        {links.map((link) => (
          <a key={link} href="#" className={link === active ? "active" : ""}>
            {link}
          </a>
        ))}
      </nav>
    </header>
  );
}