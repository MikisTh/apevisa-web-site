export default function Card({ title, text, action }) {
  return (
    <div className="card">
      <h4>{title}</h4>
      <p>{text}</p>
      <a href="#" className="btn">{action}</a>
    </div>
  );
}