export default function SolutionCard({ icon, title, text }) {
  return (
    <article className="card">
      <div className="card-icon">{icon}</div>
      <h3>{title}</h3>
      <p>{text}</p>
      <a href="#">Learn more...</a>
    </article>
  );
}