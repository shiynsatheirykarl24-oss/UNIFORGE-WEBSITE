import logo from "../../assets/css/images/uniforge-removebg-preview.png";

const quickLinks = ["Home", "Solution", "Product", "Work", "About Us", "Contact Us"];
const services = [
  "Custom Software",
  "Websites & Web App",
  "Mobile Apps",
  "Business Systems",
  "Automation & Integration",
];

function List({ title, items }) {
  return (
    <div>
      <h4>{title}</h4>
      <ul>
        {items.map((item) => (
          <li key={item}><a href="#">› {item}</a></li>
        ))}
      </ul>
    </div>
  );
}

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-grid">
        <div>
          <img src={logo} alt="UniForge" className="logo" />
          <p className="tagline">From Thought To Tool.</p>
          <p>
            UniForge provides innovative technology and digital solutions that help
            businesses build, grow and succeed in the digital world.
          </p>
          <div className="socials">
            <a href="#" aria-label="Instagram">IG</a>
            <a href="#" aria-label="LinkedIn">in</a>
            <a href="#" aria-label="Facebook">f</a>
            <a href="#" aria-label="WhatsApp">WA</a>
          </div>
        </div>

        <List title="Quick Link" items={quickLinks} />
        <List title="Our Services" items={services} />

        <div>
          <h4>Get In Touch</h4>
          <ul>
            <li>📞 Your phone number</li>
            <li>✉️ Your email</li>
            <li>📍 Your location</li>
          </ul>
        </div>
      </div>

      <p className="copyright">2026 All Rights Reserved: <span>UniForge</span></p>
    </footer>
  );
}