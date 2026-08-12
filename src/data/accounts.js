/*
 * Accounts dataset — mirrors the "312 Customer Accounts" page in the
 * CWAN-Exercise Figma file. The first 20 rows reproduce the mock verbatim;
 * the remainder is generated deterministically to fill all 312 accounts.
 * Status maps to the Status Badge variants: Active → success,
 * Pending → warning, Inactive → neutral, Suspended → error.
 */

/* Column widths follow the storybook convention: sized so the header
   (label + sort/filter icon + widest density padding) always fits —
   headers never truncate; only cell values do.
   `priority` drives responsive auto-hiding: 1 is the locked identity column,
   2–4 are core (never auto-hide), higher numbers drop first as the
   container narrows. */
export const columns = [
  { key: 'name', label: 'Customer Name', sortable: true, editable: true, width: 158, priority: 1 },
  { key: 'account', label: 'Account #', sortable: true, width: 128, priority: 4 },
  { key: 'type', label: 'Account Type', sortable: true, width: 150, priority: 6 },
  { key: 'status', label: 'Status', badge: true, sortable: false, filter: true, width: 130, priority: 3 },
  { key: 'balance', label: 'Balance', numeric: true, sortable: true, currencyFrom: 'currency', editable: true, width: 130, priority: 2 },
  { key: 'available', label: 'Available Balance', numeric: true, sortable: true, currencyFrom: 'currency', width: 172, priority: 5 },
  { key: 'currency', label: 'Currency', sortable: false, width: 102, priority: 11 },
  { key: 'lastActivity', label: 'Last Activity', sortable: true, width: 142, priority: 7 },
  { key: 'manager', label: 'Relationship Manager', sortable: true, width: 196, priority: 9 },
  { key: 'dateOpened', label: 'Date Opened', sortable: true, width: 138, priority: 10 },
  { key: 'country', label: 'Country', sortable: false, filter: true, width: 126, priority: 8 }
];

const row = (i, name, type, status, balance, available, currency, lastActivity, manager, dateOpened, country) => ({
  id: `a${i}`,
  name,
  account: `1001-${4820 + i}`,
  type,
  status,
  balance,
  available,
  currency,
  lastActivity,
  manager,
  dateOpened,
  country
});

/* Rows 1–20: verbatim from the Figma mock */
const mockRows = [
  row(0, 'Acme Corp', 'Business Checking', 'Active', 245800.5, 230150.0, 'USD', 'Aug 10, 2026', 'Sarah Mitchell', 'Jan 15, 2019', 'United States'),
  row(1, 'Olivia Chen', 'Personal Savings', 'Active', 87340.25, 87340.25, 'USD', 'Aug 09, 2026', 'James Rivera', 'Mar 22, 2020', 'Canada'),
  row(2, 'BrightWave Ltd', 'Business Savings', 'Active', 512000.0, 500000.0, 'GBP', 'Aug 08, 2026', 'Sarah Mitchell', 'Jun 05, 2018', 'United Kingdom'),
  row(3, 'Marcus Johnson', 'Personal Checking', 'Pending', 3100.0, null, 'USD', 'Jul 15, 2026', 'Emily Tanaka', 'Nov 12, 2021', 'United States'),
  row(4, 'Zephyr Analytics', 'Business Checking', 'Inactive', 1890500.0, 1850000.0, 'EUR', 'Aug 11, 2026', 'David Okonkwo', 'Feb 28, 2017', 'Germany'),
  row(5, 'Priya Sharma', 'Personal Savings', 'Active', 42670.9, 42670.9, 'USD', 'Aug 07, 2026', 'James Rivera', 'Sep 03, 2022', 'United States'),
  row(6, 'NovaEdge Inc', 'Money Market', 'Active', 2340000.0, 2300000.0, 'USD', 'Aug 10, 2026', 'Sarah Mitchell', 'Apr 18, 2016', 'United States'),
  row(7, "Liam O'Brien", 'Personal Checking', 'Suspended', -15980.4, 0.0, 'EUR', 'Jun 20, 2026', 'Emily Tanaka', 'Aug 09, 2023', 'Ireland'),
  row(8, 'Solaris Group', 'Business Savings', 'Active', 780250.0, 750000.0, 'CHF', 'Aug 09, 2026', 'David Okonkwo', 'Dec 01, 2019', 'Switzerland'),
  row(9, 'Amara Diallo', 'Personal Savings', 'Active', 28455.3, 28455.3, 'USD', 'Aug 05, 2026', 'James Rivera', 'Jul 14, 2021', 'Senegal'),
  row(10, 'TerraVerde SA', 'Business Checking', 'Active', 3450000.0, 3400000.0, 'BRL', 'Aug 11, 2026', 'Sarah Mitchell', 'May 20, 2015', 'Brazil'),
  row(11, 'Kenji Watanabe', 'Personal Checking', 'Active', 56120.0, 54800.0, 'JPY', 'Aug 08, 2026', 'Emily Tanaka', 'Oct 30, 2020', 'Japan'),
  row(12, 'Meridian Partners', 'Money Market', 'Pending', 900.0, null, 'USD', 'Aug 02, 2026', 'David Okonkwo', 'Jan 08, 2024', 'United States'),
  row(13, 'Sofia Petrov', 'Personal Savings', 'Active', 134500.75, 134500.75, 'EUR', 'Aug 06, 2026', 'James Rivera', 'Mar 15, 2019', 'Bulgaria'),
  row(14, 'CloudNine Tech', 'Business Checking', 'Inactive', 4120800.0, 4050000.0, 'USD', 'Aug 11, 2026', 'Sarah Mitchell', 'Sep 22, 2018', 'United States'),
  row(15, 'Fatima Al-Rashid', 'Personal Checking', 'Suspended', -15980.4, 18900.0, 'AED', 'Aug 04, 2026', 'Emily Tanaka', 'Feb 10, 2022', 'UAE'),
  row(16, 'Pinnacle Logistics', 'Business Savings', 'Active', 67500.0, 67500.0, 'CAD', 'May 18, 2026', 'David Okonkwo', 'Nov 25, 2020', 'Canada'),
  row(17, 'Elena Morales', 'Personal Savings', 'Active', 73890.2, 73890.2, 'MXN', 'Aug 09, 2026', 'James Rivera', 'Jun 30, 2023', 'Mexico'),
  row(18, 'Apex Digital AG', 'Business Checking', 'Pending', 1520000.0, null, 'EUR', 'Aug 10, 2026', 'Sarah Mitchell', 'Apr 05, 2017', 'Austria'),
  row(19, 'Daniel Kim', 'Personal Checking', 'Active', 41200.85, 40500.0, 'KRW', 'Aug 07, 2026', 'Emily Tanaka', 'Dec 19, 2021', 'South Korea')
];

/* Rows 21–312: generated deterministically so every page has data */
const firstNames = ['Ava', 'Noah', 'Mia', 'Lucas', 'Zoe', 'Ethan', 'Ines', 'Omar', 'Lena', 'Ravi', 'Nora', 'Felix'];
const lastNames = ['Anderson', 'Baptiste', 'Costa', 'Dubois', 'Eriksen', 'Fischer', 'Gupta', 'Haddad', 'Ivanov', 'Jensen', 'Kimura', 'Lopez'];
const companies = ['Northwind Traders', 'Bluepeak Holdings', 'Vertex Systems', 'Auric Capital', 'Silverline Media', 'Crestware Labs', 'Orbital Freight', 'Lumen Foods'];
const types = ['Business Checking', 'Personal Savings', 'Business Savings', 'Personal Checking', 'Money Market'];
const statuses = ['Active', 'Active', 'Active', 'Pending', 'Inactive', 'Active', 'Suspended', 'Active'];
const managers = ['Sarah Mitchell', 'James Rivera', 'Emily Tanaka', 'David Okonkwo'];
const countries = ['United States', 'Canada', 'United Kingdom', 'Germany', 'France', 'Japan', 'Brazil', 'Australia'];
const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

const generatedRows = Array.from({ length: 292 }, (_, n) => {
  const i = n + 20;
  const name =
    n % 3 === 2
      ? companies[n % companies.length]
      : `${firstNames[n % firstNames.length]} ${lastNames[(n * 7) % lastNames.length]}`;
  const status = statuses[n % statuses.length];
  const balance = Math.round((((n * 7919) % 4200000) + 500) * 100) / 100 * (status === 'Suspended' ? -0.01 : 1);
  const available = status === 'Pending' ? null : Math.round(balance * 0.96 * 100) / 100;
  return row(
    i,
    name,
    types[n % types.length],
    status,
    balance,
    available,
    'USD',
    `${months[6 + (n % 2)]} ${(n % 27) + 1< 10 ? '0' : ''}${(n % 27) + 1}, 2026`,
    managers[n % managers.length],
    `${months[n % 12]} ${(n % 27) + 1 < 10 ? '0' : ''}${(n % 27) + 1}, ${2015 + (n % 10)}`,
    countries[n % countries.length]
  );
});

export const accounts = [...mockRows, ...generatedRows];
