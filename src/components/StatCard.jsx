export default function StatCard({ label, value, note, icon, tone = "blue" }) {
  return (
    <article className="stat-card">
      <div className="stat-top">
        <span className="stat-label">{label}</span>
        <span className={`stat-icon ${tone}`}>{icon}</span>
      </div>
      <strong>{value}</strong>
      <span className="stat-note">{note}</span>
    </article>
  );
}
