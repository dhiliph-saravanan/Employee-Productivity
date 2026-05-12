function PageHeader({ title, subtitle, action }) {
  return (
    <section className="page-header fade-in">
      <div>
        <p className="eyebrow">Employee Productivity Management</p>
        <h1>{title}</h1>
        <p>{subtitle}</p>
      </div>
      {action}
    </section>
  );
}

export default PageHeader;
