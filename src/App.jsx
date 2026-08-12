import { useState } from 'react';
import { DataGrid } from './components/DataGrid/DataGrid.jsx';
import { GlobalHeader } from './components/GlobalHeader.jsx';
import { TopMenu } from './components/TopMenu.jsx';
import { LeftNav } from './components/LeftNav.jsx';
import { AppFooter } from './components/AppFooter.jsx';
import { accounts, columns } from './data/accounts.js';
import './app.css';

export default function App() {
  const [navOpen, setNavOpen] = useState(false);

  return (
    <div className="app">
      <GlobalHeader onMenuClick={() => setNavOpen(true)} />
      <TopMenu active="Accounts" />
      <div className="app-body">
        <LeftNav active="Accounts" />
        {navOpen && (
          <>
            <div className="drawer-backdrop" onClick={() => setNavOpen(false)} />
            <aside className="drawer" aria-label="Navigation drawer">
              <LeftNav active="Accounts" onNavigate={() => setNavOpen(false)} />
            </aside>
          </>
        )}
        <main className="content">
          <div className="page-header">
            <p className="breadcrumb">Home&ensp;/&ensp;Accounting&ensp;/&ensp;Accounts</p>
            <div className="title-row">
              <h1 className="page-title">{accounts.length} Customer Accounts</h1>
              <div className="spacer" />
              <button type="button" className="btn-primary">+&ensp;New Account</button>
            </div>
          </div>
          <DataGrid
            columns={columns}
            data={accounts}
            density="standard"
            zebra
            sortable
            selectable
            pagination
            pageSize={20}
            autoHideColumns={false}
          />
        </main>
      </div>
      <AppFooter />
    </div>
  );
}
