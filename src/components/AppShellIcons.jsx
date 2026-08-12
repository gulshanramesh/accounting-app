/*
 * App shell icons — exported 1:1 from the CWAN-Exercise Figma file
 * (icon/search, icon/bell, icon/settings, icon/chevron-down, and the
 * Left Nav set). Each icon is a fixed square with absolutely positioned
 * vector layers, mirroring the Figma export geometry exactly.
 */

import chevronDown from '../assets/icons/chevron-down.svg';
import settingsGear from '../assets/icons/settings-gear.svg';
import settingsRing from '../assets/icons/settings-ring.svg';
import bellBody from '../assets/icons/bell-body.svg';
import bellClapper from '../assets/icons/bell-clapper.svg';
import searchGlass from '../assets/icons/search-glass.svg';
import searchHandle from '../assets/icons/search-handle.svg';
import reconArrows from '../assets/icons/recon-arrows.svg';
import reconCheck from '../assets/icons/recon-check.svg';
import reportsBar1 from '../assets/icons/reports-bar1.svg';
import reportsBar2 from '../assets/icons/reports-bar2.svg';
import reportsBar3 from '../assets/icons/reports-bar3.svg';
import paymentsLine from '../assets/icons/payments-line.svg';
import paymentsCard from '../assets/icons/payments-card.svg';
import invoicesDoc from '../assets/icons/invoices-doc.svg';
import invoicesFold from '../assets/icons/invoices-fold.svg';
import invoicesLine from '../assets/icons/invoices-line.svg';
import transactionsA from '../assets/icons/transactions-a.svg';
import transactionsB from '../assets/icons/transactions-b.svg';
import transactionsC from '../assets/icons/transactions-c.svg';
import transactionsD from '../assets/icons/transactions-d.svg';
import accountsCard from '../assets/icons/accounts-card.svg';
import accountsStripe from '../assets/icons/accounts-stripe.svg';
import dashboardSquare from '../assets/icons/dashboard-square.svg';

/* One vector layer: `inset` places the layer in the icon box, `bleed`
   expands it so the stroke isn't clipped (both straight from Figma). */
function Layer({ src, inset, bleed }) {
  return (
    <span style={{ position: 'absolute', inset }}>
      <span style={{ position: 'absolute', inset: bleed }}>
        <img
          src={src}
          alt=""
          style={{ display: 'block', width: '100%', height: '100%', maxWidth: 'none' }}
        />
      </span>
    </span>
  );
}

function IconBox({ size = 20, children }) {
  return (
    <span
      aria-hidden="true"
      style={{
        position: 'relative',
        display: 'block',
        width: size,
        height: size,
        overflow: 'clip',
        flex: 'none'
      }}
    >
      {children}
    </span>
  );
}

export const IconSearch = ({ size }) => (
  <IconBox size={size}>
    <Layer src={searchGlass} inset="12.5% 20.83% 20.83% 12.5%" bleed="-6.25%" />
    <Layer src={searchHandle} inset="69.37% 12.5% 12.5% 69.37%" bleed="-22.99%" />
  </IconBox>
);

export const IconBell = ({ size }) => (
  <IconBox size={size}>
    <Layer src={bellBody} inset="8.33% 12.5% 29.17% 12.5%" bleed="-6.67% -5.56%" />
    <Layer src={bellClapper} inset="87.5% 42.79% 8.35% 42.79%" bleed="-100.37% -28.91% -100.36% -28.91%" />
  </IconBox>
);

export const IconSettings = ({ size }) => (
  <IconBox size={size}>
    <Layer src={settingsGear} inset="37.5%" bleed="-16.67%" />
    <Layer src={settingsRing} inset="4.17%" bleed="-4.55%" />
  </IconBox>
);

export const IconChevronDown = ({ size }) => (
  <IconBox size={size}>
    <Layer src={chevronDown} inset="37.5% 25%" bleed="-16.67% -8.33%" />
  </IconBox>
);

export const IconDashboard = ({ size }) => (
  <IconBox size={size}>
    <Layer src={dashboardSquare} inset="12.5% 58.33% 58.33% 12.5%" bleed="-14.29%" />
    <Layer src={dashboardSquare} inset="12.5% 12.5% 58.33% 58.33%" bleed="-14.29%" />
    <Layer src={dashboardSquare} inset="58.33% 12.5% 12.5% 58.33%" bleed="-14.29%" />
    <Layer src={dashboardSquare} inset="58.33% 58.33% 12.5% 12.5%" bleed="-14.29%" />
  </IconBox>
);

export const IconAccounts = ({ size }) => (
  <IconBox size={size}>
    <Layer src={accountsCard} inset="16.67% 4.17%" bleed="-6.25% -4.55%" />
    <Layer src={accountsStripe} inset="41.67% 4.17% 58.33% 4.17%" bleed="-1px -4.55%" />
  </IconBox>
);

export const IconTransactions = ({ size }) => (
  <IconBox size={size}>
    <Layer src={transactionsA} inset="4.17% 12.5% 62.5% 70.83%" bleed="-12.5% -25%" />
    <Layer src={transactionsB} inset="20.83% 12.5% 54.17% 12.5%" bleed="-16.67% -5.56%" />
    <Layer src={transactionsC} inset="62.5% 70.83% 4.17% 12.5%" bleed="-12.5% -25%" />
    <Layer src={transactionsD} inset="54.17% 12.5% 20.83% 12.5%" bleed="-16.67% -5.56%" />
  </IconBox>
);

export const IconInvoices = ({ size }) => (
  <IconBox size={size}>
    <Layer src={invoicesDoc} inset="8.33% 16.67%" bleed="-5% -6.25%" />
    <Layer src={invoicesFold} inset="8.33% 16.67% 66.67% 58.33%" bleed="-16.67%" />
    <Layer src={invoicesLine} inset="54.17% 33.33% 45.83% 33.33%" bleed="-1px -12.5%" />
    <Layer src={invoicesLine} inset="70.83% 33.33% 29.17% 33.33%" bleed="-1px -12.5%" />
  </IconBox>
);

export const IconPayments = ({ size }) => (
  <IconBox size={size}>
    <Layer src={paymentsLine} inset="4.17% 50%" bleed="-4.55% -1px" />
    <Layer src={paymentsCard} inset="20.83% 25%" bleed="-7.14% -8.33%" />
  </IconBox>
);

export const IconReports = ({ size }) => (
  <IconBox size={size}>
    <Layer src={reportsBar1} inset="41.67% 25% 16.67% 75%" bleed="-10% -1px" />
    <Layer src={reportsBar2} inset="16.67% 50%" bleed="-6.25% -1px" />
    <Layer src={reportsBar3} inset="58.33% 75% 16.67% 25%" bleed="-16.67% -1px" />
  </IconBox>
);

export const IconReconciliation = ({ size }) => (
  <IconBox size={size}>
    <Layer src={reconArrows} inset="8.31% 8.33% 8.36% 8.33%" bleed="-5%" />
    <Layer src={reconCheck} inset="16.67% 8.33% 41.62% 37.5%" bleed="-9.99% -7.69%" />
  </IconBox>
);
