import { useState } from "react";
import {
  FaRocket,
  FaEye,
  FaGem,
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt,
  FaClock,
  FaInstagram,
  FaLinkedinIn,
  FaFacebookF,
  FaWhatsapp,
} from "react-icons/fa";
import "./About.css";

const cards = [
  {
    icon: <FaRocket />,
    title: "Our Mission",
    text: "To turn ideas into practical digital solutions.",
  },
  {
    icon: <FaEye />,
    title: "Our Vision",
    text: "To become a leading tech company for impactful solutions.",
  },
  {
    icon: <FaGem />,
    title: "Our Values",
    text: "Innovation, Excellence, Creativity, Integrity.",
  },
];

const contactInfo = [
  { icon: <FaPhoneAlt />, label: "Call Us", value: "+237 6XX XXX XXX" },
  { icon: <FaEnvelope />, label: "Email", value: "hello@uniforge.com" },
  { icon: <FaMapMarkerAlt />, label: "Our Location", value: "Add your address" },
  { icon: <FaClock />, label: "Working Hours", value: "Mon - Sat, 8am - 6pm" },
];

const socials = [
  { icon: <FaInstagram />, link: "#" },
  { icon: <FaLinkedinIn />, link: "#" },
  { icon: <FaFacebookF />, link: "#" },
  { icon: <FaWhatsapp />, link: "#" },
];

function About() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    service: "",
    message: "",
  });

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function handleSubmit(e) {
    e.preventDefault();
    console.log(form);
    setForm({ name: "", email: "", phone: "", service: "", message: "" });
  }

  return (
    <div className="about-page">
      <section className="about">
        <div className="about-text">
          <h1>About Us</h1>
          <p>
            <strong>Uniforge,</strong> is a technology company (start-up)
            focused on transforming ideas into meaningful digital solutions. We
            bring together creativity, innovation and technology to help
            businesses and individuals improve operations and grow in an
            increasingly digital world.
          </p>

          <div className="about-cards">
            {cards.map((card) => (
              <div className="about-card" key={card.title}>
                <span className="card-icon">{card.icon}</span>
                <h3>{card.title}</h3>
                <p>{card.text}</p>
              </div>
            ))}
          </div>

          <button className="btn">See more</button>
        </div>

        <div className="about-image">
          <img className="about-img" src="./assets/css/images/about_section_image1.jpg" alt="" />
        </div>
      </section>

      <section className="contact" id="contact">
        <div className="contact-info">
          <h2>Contact</h2>
          <h3>Tell Us about</h3>
          <h3 className="orange">Your project.</h3>
          <p>
            Whether you are starting a new business, improving an existing
            website or looking for a custom software solution, we will love to
            hear from you.
          </p>

          <ul>
            {contactInfo.map((item) => (
              <li key={item.label}>
                <span className="info-icon">{item.icon}</span>
                <div>
                  <strong>{item.label}</strong>
                  <span>{item.value}</span>
                </div>
              </li>
            ))}
          </ul>

          <div className="follow">
            <strong>Follow Us</strong>
            <div className="follow-icons">
              {socials.map((social, index) => (
                <a href={social.link} key={index}>
                  {social.icon}
                </a>
              ))}
            </div>
          </div>
        </div>

        <form className="contact-form" onSubmit={handleSubmit}>
          <small>SEND US A MESSAGE</small>
          <h2>Start a Conversation</h2>
          <p>Fill in the below and tell us what you are looking for.</p>

          <div className="form-grid">
            <label>
              Full Name:
              <input
                type="text"
                name="name"
                placeholder="Enter you name"
                value={form.name}
                onChange={handleChange}
                required
              />
            </label>

            <label>
              Email Address:
              <input
                type="email"
                name="email"
                placeholder="Enter your email"
                value={form.email}
                onChange={handleChange}
                required
              />
            </label>

            <label>
              Phone Number:
              <input
                type="tel"
                name="phone"
                placeholder="Enter your phone number"
                value={form.phone}
                onChange={handleChange}
              />
            </label>

            <label>
              Service:
              <select
                name="service"
                value={form.service}
                onChange={handleChange}
              >
                <option value="">Select a service</option>
                <option>Custom Software</option>
                <option>Websites & Web Apps</option>
                <option>Mobile Apps</option>
                <option>Business Systems</option>
                <option>Automation & Integration</option>
              </select>
            </label>

            <label className="full">
              Your Message:
              <textarea
                name="message"
                rows="5"
                placeholder="Tell us about your project or requirement..."
                value={form.message}
                onChange={handleChange}
                required
              ></textarea>
            </label>
          </div>

          <button className="btn send" type="submit">
            Send Message
          </button>
        </form>
      </section>
    </div>
  );
}

export default About;