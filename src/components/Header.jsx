export default function Header() {
  return (
    <header className="app-header">
      <div className="brand">
        <span className="brand-mark" aria-hidden="true">
          ✓
        </span>
        <div className="brand-text">
          <strong>TaskFlow</strong>
          <span className="brand-sub">nybo demo</span>
        </div>
      </div>
      <div className="header-right">
        <span className="avatar" aria-hidden="true">
          P
        </span>
      </div>
    </header>
  );
}
