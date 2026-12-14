import { useState } from "react";
import "./Navbar.css";
import logo from "../../assets/css/images/uni black.png";

const LINKS = [
  { label: "Home", href: "/" },
  { label: "Solutions", href: "/solutions" },
  { label: "Products", href: "/products" },
  { label: "Work", href: "/work" },
  { label: "About Us", href: "/about" },
  { label: "Contact Us", href: "/contact" },
];

export default function Navbar({ active = "Home" }) {
  const [open, setOpen] = useState(false);

  return (
    <header className="nb">
      <div className="nb__inner">
        <a href="/" className="nb__brand" aria-label="UniForge home">
          <img src={logo} alt="UniForge" />
        </a>

        <nav className={`nb__links ${open ? "is-open" : ""}`}>
          {LINKS.map((l) => (
            <a
              key={l.label}
              href={l.href}
              className={l.label === active ? "is-active" : ""}
              onClick={() => setOpen(false)}
            >
              {l.label}
            </a>
          ))}
        </nav>

        <button
          className="nb__burger"
          aria-label="Toggle menu"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          <span />
          <span />
          <span />
        </button>
      </div>
    </header>
  );
}
