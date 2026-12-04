export default function PageHeader({ crumb = 'SST / SESMT', title, subtitle, children }) {
  return (
    <div className="page-header">
      <div>
        <span className="crumb">{crumb}</span>
        <h1>{title}</h1>
        {subtitle && <p className="muted">{subtitle}</p>}
      </div>
      {children}
    </div>
  );
}
