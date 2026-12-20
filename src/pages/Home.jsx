import { useState } from "react";
import { Link } from "react-router-dom";
import "../styles/Home.css";
import heroImage from "../assets/css/images/hero_section_image.png";
import heroDots from "../assets/css/images/hero_section_image2.png";
import teamImage from "../assets/css/images/about_section_image1.jpg";
import shelfImage from "../assets/css/images/product_section_image1.png";
import boloImage from "../assets/css/images/product_section.png";
import workImage from "../assets/css/images/work_illustration.png";

const solutions = [
  ["▦", "Business Systems", "Enterprise software, CRM, ERP and custom management solutions for your business."],
  ["⚙", "Custom Software", "Bespoke software solutions tailored to your unique business requirements."],
  ["▣", "Mobile Applications", "Native and cross-platform iOS & Android apps built for excellence."],
  ["◈", "Digital Marketing", "Data-driven strategies to grow your brand and increase your online presence."],
];

const products = [
  { name: "BShelf", description: "A study app for all level of education", image: shelfImage, className: "home-product-shelf" },
  { name: "BOLO", description: "A career workspace and job platform", image: boloImage, className: "home-product-bolo" },
  { name: "Coming soon", description: "A new digital product from UniForge", className: "" },
  { name: "Coming soon", description: "More ideas are taking shape", className: "" },
];

export default function Home() {
  const [workTab, setWorkTab] = useState("Case Studies");
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event) {
    event.preventDefault();
    setSubmitted(true);
  }

  return (
    <main className="home-page">
      <section className="home-hero">
        <div className="home-container home-hero-inner">
          <div className="home-hero-copy">
            <img className="home-hero-dots" src={heroDots} alt="" aria-hidden="true" />
            <p className="home-eyebrow">Welcome to</p>
            <h1>UniForge<span>.</span></h1>
            <p>A software developers company concentrated in innovating. Discover the future of tech.</p>
            <small>From Thought To Tool</small>
            <a className="home-button" href="#home-contact">Get in Touch</a>
          </div>
          <div className="home-hero-art">
            <span className="home-hero-orange-card" />
            <img src={heroImage} alt="UniForge team collaborating around a table" />
          </div>
        </div>
      </section>

      <section className="home-section home-solutions" id="home-solutions">
        <div className="home-container">
          <header className="home-section-heading">
            <h2>Our Solutions</h2>
            <p>Innovation solutions designed to help you work smarter, grow faster and achieve more.</p>
          </header>
          <div className="home-solution-grid">
            {solutions.map(([icon, title, description]) => (
              <article className="home-solution-card" key={title}>
                <span className="home-icon-badge" aria-hidden="true">{icon}</span>
                <h3>{title}</h3><p>{description}</p>
                <Link to="/solutions">Read more <span aria-hidden="true">›</span></Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="home-section home-products">
        <div className="home-container">
          <header className="home-section-heading">
            <h2>Our Products</h2>
            <p>Digital products. Real World Impact. We build innovative digital products to simplify everyday activities, solve problems and create better experiences.</p>
          </header>
          <div className="home-product-grid">
            {products.map((product, index) => (
              <article className="home-product-card" key={`${product.name}-${index}`}>
                <div className={`home-product-preview ${product.className}`}>
                  {product.image ? <img src={product.image} alt={`${product.name} product preview`} /> : <span className="home-product-placeholder">UNIFORGE</span>}
                  {index === 0 && <strong>BShelf</strong>}
                  {index === 1 && <strong>BOLO</strong>}
                </div>
                <div className="home-product-info"><h3>{product.name}</h3><p>{product.description}</p><Link to="/products">View product <span>›</span></Link></div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="home-section home-work">
        <div className="home-container home-work-inner">
          <div className="home-work-art"><span className="home-work-diamond" /><img src={workImage} alt="Illustration of project planning and collaboration" /></div>
          <div className="home-work-content">
            <p className="home-eyebrow">What we do</p><h2>Work</h2>
            <p>Explore some of our recent work, including detailed case studies and exciting projects.</p>
            <div className="home-tabs" role="tablist" aria-label="Work categories">
              {["Case Studies", "Projects"].map((tab) => <button key={tab} type="button" role="tab" aria-selected={workTab === tab} className={workTab === tab ? "is-active" : ""} onClick={() => setWorkTab(tab)}>{tab}</button>)}
            </div>
            <div className="home-work-grid">
              {workTab === "Case Studies" ? <>
                <article className="home-work-card"><b className="home-work-logo">B</b><h3>BShelf</h3><p>A study app for all level of education</p><Link to="/work">View case study <span>›</span></Link></article>
                <article className="home-work-card"><b className="home-work-logo home-bolo-logo">B</b><h3>BOLO</h3><p>A digital solution that connects workers to jobs</p><Link to="/work">Download pitch <span>›</span></Link></article>
                <article className="home-work-empty" aria-label="Upcoming case study" /><article className="home-work-empty" aria-label="Upcoming case study" />
              </> : <><article className="home-work-card"><b className="home-work-logo">B</b><h3>BShelf</h3><p>Learning made easier for everyone.</p><Link to="/products">Explore product <span>›</span></Link></article><article className="home-work-card"><b className="home-work-logo home-bolo-logo">B</b><h3>BOLO</h3><p>Connecting talent with opportunity.</p><Link to="/products">Explore product <span>›</span></Link></article><article className="home-work-empty" /><article className="home-work-empty" /></>}
            </div>
          </div>
        </div>
      </section>

      <section className="home-section home-about">
        <div className="home-container">
          <h2>About Us</h2>
          <div className="home-about-inner">
            <div className="home-about-copy">
              <p>UniForge, is a technology company focused on innovation and building digital solutions. We bring together creativity, teamwork and technology to solve real-world problems and help businesses grow in a fast-changing digital world.</p>
              <div className="home-values">
                {[["◎", "Our Mission", "To deliver reliable and innovative digital solutions."], ["◉", "Our Vision", "To be a leading tech company shaping the digital future."], ["✦", "Our Values", "Innovation, integrity, excellence, and teamwork."]].map(([icon, title, copy]) => <article className="home-value-card" key={title}><span>{icon}</span><h3>{title}</h3><p>{copy}</p></article>)}
              </div>
              <Link className="home-button" to="/about">See More</Link>
            </div>
            <div className="home-about-photo"><img src={teamImage} alt="UniForge team at work" /></div>
          </div>
        </div>
      </section>

      <section className="home-section home-contact" id="home-contact">
        <div className="home-container home-contact-inner">
          <div className="home-contact-copy">
            <p className="home-eyebrow">Let’s make it happen</p><h2>Contact</h2>
            <h3>Tell Us about<br /><span>Your project.</span></h3>
            <p>At UniForge, we believe great ideas start with a conversation. Whether you're looking to build a website, develop a custom software solution, or explore a partnership, we're ready to listen and collaborate with you.</p>
            <div className="home-contact-details">
              <a href="tel:+2340000000000"><span>☎</span><b>Call Us</b><small>Let’s talk about your idea</small></a>
              <a href="mailto:hello@uniforge.com"><span>✉</span><b>Email</b><small>hello@uniforge.com</small></a>
              <div><span>⌖</span><b>Our Location</b><small>Cameroon</small></div>
            </div>
            <div className="home-follow"><b>Follow Us</b>{["in", "◎", "f", "✆"].map((social) => <a href="#home-contact" key={social} aria-label={`Follow us ${social}`}>{social}</a>)}</div>
          </div>
          <form className="home-contact-form" onSubmit={handleSubmit}>
            <span className="home-form-label">Send us a message</span><h3>Start a Conversation</h3>
            <p>Fill in the form below and tell us what you are looking for.</p>
            <div className="home-form-grid">
              <label>Full Name<input name="name" placeholder="Enter your name" required /></label>
              <label>Email Address<input name="email" type="email" placeholder="Enter your email" required /></label>
              <label>Phone Number<input name="phone" type="tel" placeholder="Enter your phone number" /></label>
              <label>Service<select name="service" defaultValue="" required><option value="" disabled>Select a service</option>{solutions.map(([, title]) => <option key={title}>{title}</option>)}</select></label>
              <label className="home-message-field">Your Message<textarea name="message" placeholder="Tell us about your project or requirement..." rows="4" required /></label>
            </div>
            <button className="home-button" type="submit">{submitted ? "Message Ready ✓" : "Send Message"}</button>
            {submitted && <p className="home-confirmation" role="status">Thanks for reaching out. We’ll be in touch soon.</p>}
          </form>
        </div>
      </section>
    </main>
  );
}
