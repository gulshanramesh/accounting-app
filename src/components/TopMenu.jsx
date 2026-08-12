const ITEMS = ['Dashboard', 'Accounts', 'Transactions', 'Invoices', 'Reports', 'Settings'];

export function TopMenu({ active = 'Accounts' }) {
  return (
    <nav className="tm" aria-label="Primary">
      {ITEMS.map((label) => (
        <a
          key={label}
          href="#"
          className={`tm-item${label === active ? ' active' : ''}`}
          aria-current={label === active ? 'page' : undefined}
          onClick={(e) => e.preventDefault()}
        >
          <span className="tm-label">{label}</span>
          <span className="tm-bar" />
        </a>
      ))}
    </nav>
  );
}
