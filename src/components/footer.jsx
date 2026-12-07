import { Link } from "react-router";
import {
  FaAngleRight,
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt,
  FaInstagram,
  FaLinkedinIn,
  FaFacebook,
  FaWhatsapp,
} from "react-icons/fa";
import logo from "../assets/logo.png";
import "./Footer.css";

const quickLinks = [
  { name: "Home", path: "/" },
  { name: "Solution", path: "/solution" },
  { name: "Product", path: "/product" },
  { name: "Work", path: "/work" },
  { name: "About Us", path: "/about" },
  { name: "Contact Us", path: "/about#contact" },
];

const services = [
  "Custom Software",
  "Websites & Web App",
  "Mobile Apps",
  "Business Systems",
  "Automation & Integration",
];

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-top">
        <div className="footer-brand">
          <img src={logo} alt="UniForge logo" />
          <p>
            Uniforge provides innovative technology and digital solutions that
            help businesses build, grow and succeed in the digital world.
          </p>
          <div className="footer-socials">
            <a href="#" aria-label="Instagram">
              <FaInstagram />
            </a>
            <a href="#" aria-label="LinkedIn">
              <FaLinkedinIn />
            </a>
            <a href="#" aria-label="Facebook">
              <FaFacebook />
            </a>
            <a href="#" aria-label="WhatsApp">
              <FaWhatsapp />
            </a>
          </div>
        </div>

        <div className="footer-col">
          <h3>Quick Link</h3>
          <ul>
            {quickLinks.map((link) => (
              <li key={link.name}>
                <FaAngleRight />
                <Link to={link.path}>{link.name}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="footer-col">
          <h3>Our Services</h3>
          <ul>
            {services.map((service) => (
              <li key={service}>
                <FaAngleRight />
                <span>{service}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="footer-col">
          <h3>Get In Touch</h3>
          <ul className="touch">
            <li>
              <FaPhoneAlt />
              <span>+237 6XX XXX XXX</span>
            </li>
            <li>
              <FaEnvelope />
              <span>hello@uniforge.com</span>
            </li>
            <li>
              <FaMapMarkerAlt />
              <span>Add your address</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <p>
          2026 All Rights Reserved: <span>Uniforge</span>
        </p>
      </div>
    </footer>
  );
}

export default Footer;