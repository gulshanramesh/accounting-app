import {
  IconAccounts,
  IconDashboard,
  IconInvoices,
  IconPayments,
  IconReconciliation,
  IconReports,
  IconSettings,
  IconTransactions
} from './AppShellIcons.jsx';

const GENERAL = [
  { label: 'Dashboard', Icon: IconDashboard },
  { label: 'Accounts', Icon: IconAccounts },
  { label: 'Transactions', Icon: IconTransactions },
  { label: 'Invoices', Icon: IconInvoices },
  { label: 'Payments', Icon: IconPayments },
  { label: 'Reports', Icon: IconReports },
  { label: 'Reconciliation', Icon: IconReconciliation }
];

const SYSTEM = [{ label: 'Settings', Icon: IconSettings }];

function NavItem({ label, Icon, active, onNavigate }) {
  return (
    <a
      href="#"
      className={`ln-item${active ? ' active' : ''}`}
      title={label}
      aria-current={active ? 'page' : undefined}
      onClick={(e) => {
        e.preventDefault();
        onNavigate?.();
      }}
    >
      <Icon size={20} />
      <span className="ln-label">{label}</span>
    </a>
  );
}

export function LeftNav({ active = 'Accounts', onNavigate }) {
  return (
    <nav className="ln" aria-label="Sections">
      <p className="ln-section">GENERAL</p>
      {GENERAL.map((item) => (
        <NavItem key={item.label} {...item} active={item.label === active} onNavigate={onNavigate} />
      ))}
      <div className="ln-divider" />
      <p className="ln-section">SYSTEM</p>
      {SYSTEM.map((item) => (
        <NavItem key={item.label} {...item} active={item.label === active} onNavigate={onNavigate} />
      ))}
    </nav>
  );
}
