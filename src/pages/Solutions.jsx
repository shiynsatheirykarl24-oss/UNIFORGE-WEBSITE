import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import "./Solutions.css";

const SOLUTIONS = [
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
];

export default function Solutions() {
  return (
    <>
      <Navbar active="Solutions" />

      <main className="sol">
        <section className="sol__head">
          <h1>OUR SOLUTIONS</h1>
          <span className="sol__bar" />
          <p>
            Innovation solutions designed to help you work smarter, grow faster
            and achieve more.
          </p>
        </section>

        <section className="sol__grid">
          {SOLUTIONS.map((s) => (
            <article className="sol__card" key={s.title}>
              <div className="sol__icon">{s.icon}</div>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
              <a href="/contact">Learn more →</a>
            </article>
          ))}
        </section>
      </main>

      <Footer />
    </>
  );
}
