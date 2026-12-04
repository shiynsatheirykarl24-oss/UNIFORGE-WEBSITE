import { useRef } from "react";
import Navbar from "../components/Navbar.jsx";
import SolutionCard from "../components/SolutionCard.jsx";
import Footer from "../components/Footer.jsx";
import "../styles/solutions.css";

const solutions = [
  {
    icon: "💻",
    title: "Business Systems",
    text: "Streamline your operations with tailored software solutions for your business.",
  },
  {
    icon: "⚙️",
    title: "Custom Software",
    text: "Get powerful, scalable software built for your unique needs.",
  },
  {
    icon: "📱",
    title: "Mobile Applications",
    text: "Modern, user-friendly mobile apps that keep you connected.",
  },
  {
    icon: "📣",
    title: "Digital Marketing",
    text: "Build your brand, reach your audience and increase your impact.",
  },
  {
    icon: "🔗",
    title: "Automation & Integration",
    text: "Connect your tools and automate repetitive tasks to save time.",
  },
];

export default function Solutions() {
  const track = useRef(null);

  const scroll = (direction) => {
    track.current.scrollBy({ left: direction * 260, behavior: "smooth" });
  };

  return (
    <>
      <Navbar active="Solutions" />

      <main className="solutions">
        <h1>OUR SOLUTIONS</h1>
        <p className="subtitle">
          Innovative solutions designed to help you work smarter,
          grow faster and achieve more.
        </p>

        <div className="carousel">
          <button className="arrow" onClick={() => scroll(-1)} aria-label="Previous">‹</button>
          <div className="track" ref={track}>
            {solutions.map((item) => (
              <SolutionCard key={item.title} {...item} />
            ))}
          </div>
          <button className="arrow" onClick={() => scroll(1)} aria-label="Next">›</button>
        </div>
      </main>

      <Footer />
    </>
  );
}