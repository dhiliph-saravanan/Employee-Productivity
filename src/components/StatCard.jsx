function StatCard({ title, value, note, icon: Icon, onClick }) {
  return (
    <article
      className={`stat-card float-in ${onClick ? "clickable-stat" : ""}`}
      onClick={onClick}
      role={onClick ? "button" : undefined}
      tabIndex={onClick ? 0 : undefined}
      onKeyDown={(e) => {
        if (onClick && e.key === "Enter") onClick();
      }}
    >
      <div className="stat-icon">
        <Icon size={22} />
      </div>

      <div>
        <p>{title}</p>
        <h2>{value}</h2>
        <span>{note}</span>
      </div>
    </article>
  );
}

export default StatCard;