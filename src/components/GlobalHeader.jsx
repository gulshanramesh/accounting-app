import { Icon } from './DataGrid/icons.jsx';
import { IconBell, IconChevronDown, IconSearch, IconSettings } from './AppShellIcons.jsx';

export function GlobalHeader({ onMenuClick }) {
  return (
    <header className="gh">
      <button
        type="button"
        className="gh-iconbtn gh-menu"
        aria-label="Open navigation"
        onClick={onMenuClick}
      >
        <Icon name="densityStandard" size={22} />
      </button>
      <div className="gh-logo">C</div>
      <p className="gh-title">CWAN Accounting</p>
      <div className="spacer" />
      <div className="gh-search">
        <IconSearch size={16} />
        <input type="search" placeholder="Search accounts, transactions…" aria-label="Global search" />
      </div>
      <button type="button" className="gh-iconbtn" aria-label="Notifications">
        <IconBell size={20} />
      </button>
      <button type="button" className="gh-iconbtn gh-settings" aria-label="Settings">
        <IconSettings size={20} />
      </button>
      <div className="gh-avatar">GR</div>
      <button type="button" className="gh-iconbtn" aria-label="Account menu">
        <IconChevronDown size={16} />
      </button>
    </header>
  );
}
