import './PageHeader.css';

export default function PageHeader({ title, subtitle, children }) {
  return (
    <header className="page-header section--dark">
      <div className="container">
        {children}
        <h1 className="page-header__title">{title}</h1>
        {subtitle && <p className="page-header__subtitle">{subtitle}</p>}
      </div>
    </header>
  );
}
