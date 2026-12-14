import "./Footer.css";
// Adjust this path to wherever your logo really lives in the repo.
import logo from "../../assets/css/images/uniforge-removebg-preview.png";

const QUICK = [
  ["Home", "/"],
  ["Solution", "/solutions"],
  ["Product", "/products"],
  ["Work", "/work"],
  ["About Us", "/about"],
  ["Contact Us", "/contact"],
];

const SERVICES = [
  "Custom Software",
  "Websites & Web App",
  "Mobile Apps",
  "Business Systems",
  "Automation & Integration",
];

// Swap these dots for real icons (react-icons, etc.) and real links.
const SOCIALS = ["Instagram", "LinkedIn", "Facebook", "WhatsApp"];
const CONTACTS = ["Phone", "Email", "Location"];

export default function Footer() {
  return (
    <footer className="ft">
      <div className="ft__grid">
        <div className="ft__about">
          <img src={logo} alt="UniForge" />
          <p>
            UniForge provides innovative technology and digital solutions that
            help businesses build, grow and succeed in the digital world.
          </p>
          <div className="ft__socials">
            {SOCIALS.map((s) => (
              <a key={s} href="#" aria-label={s} className="ft__dot" />
            ))}
          </div>
        </div>

        <div>
          <h4>Quick Link</h4>
          <ul>
            {QUICK.map(([label, href]) => (
              <li key={label}>
                <a href={href}><span>&rsaquo;</span> {label}</a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4>Our Services</h4>
          <ul>
            {SERVICES.map((s) => (
              <li key={s}>
                <a href="/solutions"><span>&rsaquo;</span> {s}</a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4>Get In Touch</h4>
          <ul className="ft__contact">
            {CONTACTS.map((c) => (
              <li key={c}>
                <a href="#" aria-label={c} className="ft__dot" />
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="ft__bar">
        2026 All Right Reserved: <strong>Uniforge</strong>
      </div>
    </footer>
  );
}
