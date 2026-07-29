import { Link } from "react-router-dom";

export default function WhySSPLivePage() {
  const points = [
    ["Clear Course Info", "Students see modules, topics, mentor, timing, seats, and price before submitting interest."],
    ["Live Learning", "Instructor-led sessions keep the experience practical and guided."],
    ["Fast Mobile Flow", "Clean cards, quick filters, and a short inquiry form for unauthenticated visitors."],
  ];

  return (
    <section className="problem-solution-section why-page-section">
      <div className="section-header center">
        <span className="accent-label">WHY SSPLIVE</span>
        <h2>Simple live course discovery</h2>
      </div>

      <div className="comparison-grid why-grid">
        {points.map(([title, text], index) => (
          <article className="comparison-card" key={title}>
            <div className="card-badge">0{index + 1}</div>
            <div className="comparison-split simple-benefit">
              <div className="side solution-side"><h4>{title}</h4><p>{text}</p></div>
            </div>
          </article>
        ))}
      </div>

      <div className="center-action-row">
        <Link to="/masterclasses" className="btn btn-primary btn-lg">View Masterclasses</Link>
      </div>
    </section>
  );
}
