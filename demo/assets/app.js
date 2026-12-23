/* ICMIS interactive demo — client-side application
 * Static Netlify preview. All records are sample data stored in localStorage.
 */
(function () {
  "use strict";

  const ICONS = {
    dashboard: '<rect x="3" y="3" width="7" height="9" rx="1"/><rect x="14" y="3" width="7" height="5" rx="1"/><rect x="14" y="12" width="7" height="9" rx="1"/><rect x="3" y="16" width="7" height="5" rx="1"/>',
    "building-2": '<path d="M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z"/><path d="M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2"/><path d="M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2"/><path d="M10 6h4"/><path d="M10 10h4"/><path d="M10 14h4"/><path d="M10 18h4"/>',
    wallet: '<path d="M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2"/><path d="M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4"/>',
    package: '<path d="m7.5 4.27 9 5.15"/><path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"/><path d="m3.3 7 8.7 5 8.7-5"/><path d="M12 22V12"/>',
    users: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
    report: '<path d="M3 3v18h18"/><path d="M18 17V9"/><path d="M13 17V5"/><path d="M8 17v-3"/>',
    shield: '<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m9 12 2 2 4-4"/>',
    menu: '<line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="18" y2="18"/>',
    x: '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
    "chevron-down": '<path d="m6 9 6 6 6-6"/>',
    plus: '<path d="M5 12h14"/><path d="M12 5v14"/>',
    download: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" x2="12" y1="15" y2="3"/>',
    printer: '<polyline points="6 9 6 2 18 2 18 9"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect width="12" height="8" x="6" y="14"/>',
    rotate: '<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/>',
    search: '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',
    "map-pin": '<path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"/><circle cx="12" cy="10" r="3"/>',
    calendar: '<path d="M8 2v4"/><path d="M16 2v4"/><rect width="18" height="18" x="3" y="4" rx="2"/><path d="M3 10h18"/>',
    "arrow-up-right": '<path d="M7 17 17 7"/><path d="M7 7h10v10"/>',
    "arrow-down-right": '<path d="m7 7 10 10"/><path d="M17 7v10H7"/>',
    "alert-triangle": '<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"/><path d="M12 9v4"/><path d="M12 17h.01"/>',
    "check-circle": '<circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/>',
    clock: '<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>',
    receipt: '<path d="M4 2v20l2-1 2 1 2-1 2 1 2-1 2 1 2-1 2 1V2l-2 1-2-1-2 1-2-1-2 1-2-1-2 1Z"/><path d="M16 8h-6a2 2 0 1 0 0 4h4a2 2 0 1 1 0 4H8"/><path d="M12 17.5v-11"/>',
    truck: '<path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2"/><path d="M15 18H9"/><path d="M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14"/><circle cx="17" cy="18" r="2"/><circle cx="7" cy="18" r="2"/>',
    info: '<circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/>',
    "file-text": '<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M10 9H8"/><path d="M16 13H8"/><path d="M16 17H8"/>',
    "external-link": '<path d="M15 3h6v6"/><path d="M10 14 21 3"/><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>',
    layers: '<path d="M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z"/><path d="m22 17.65-9.17 4.16a2 2 0 0 1-1.66 0L2 17.65"/><path d="m22 12.65-9.17 4.16a2 2 0 0 1-1.66 0L2 12.65"/>',
    banknote: '<rect width="20" height="12" x="2" y="6" rx="2"/><circle cx="12" cy="12" r="2"/><path d="M6 12h.01M18 12h.01"/>',
    "hard-hat": '<path d="M2 18a1 1 0 0 0 1 1h18a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1H3a1 1 0 0 0-1 1z"/><path d="M10 10V5a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v5"/><path d="M4 15v-3a6 6 0 0 1 6-6"/><path d="M14 6a6 6 0 0 1 6 6v3"/>',
    clipboard: '<rect width="8" height="4" x="8" y="2" rx="1" ry="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><path d="M12 11h4"/><path d="M12 16h4"/><path d="M8 11h.01"/><path d="M8 16h.01"/>',
    "trend-up": '<polyline points="22 7 13.5 15.5 8.5 10.5 2 17"/><polyline points="16 7 22 7 22 13"/>',
    "trend-down": '<polyline points="22 17 13.5 8.5 8.5 13.5 2 7"/><polyline points="16 17 22 17 22 11"/>',
    "user-check": '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><polyline points="16 11 18 13 22 9"/>',
    boxes: '<path d="M2.97 12.92A2 2 0 0 0 2 14.63v3.24a2 2 0 0 0 .97 1.71l3 1.8a2 2 0 0 0 2.06 0L12 19v-5.5l-5-3-4.03 2.42Z"/><path d="m7 16.5-4.74-2.85"/><path d="m7 16.5 5-3"/><path d="M7 16.5v5.17"/><path d="M12 13.5V19l3.97 2.38a2 2 0 0 0 2.06 0l3-1.8a2 2 0 0 0 .97-1.71v-3.24a2 2 0 0 0-.97-1.71L17 10.5l-5 3Z"/><path d="m17 16.5-5-3"/><path d="m17 16.5 4.74-2.85"/><path d="M17 16.5v5.17"/><path d="M7.97 4.42A2 2 0 0 0 7 6.13v4.37l5 3 5-3V6.13a2 2 0 0 0-.97-1.71l-3-1.8a2 2 0 0 0-2.06 0l-3 1.8Z"/><path d="M12 8 7.26 5.15"/><path d="m12 8 4.74-2.85"/><path d="M12 13.5V8"/>',
    database: '<ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5V19A9 3 0 0 0 21 19V5"/><path d="M3 12A9 3 0 0 0 21 12"/>',
    lock: '<rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>'
  };

  const ROUTES = {
    dashboard: { module: "dashboard", title: "System Overview", section: "Overview" },
    projects: { module: "projects", title: "Project Operations", section: "Operations" },
    "budget/overview": { module: "budget", tab: "overview", title: "Budget Dashboard", section: "Budget & Cost Control" },
    "budget/proposals": { module: "budget", tab: "proposals", title: "Budget Proposals", section: "Budget & Cost Control" },
    "budget/expenses": { module: "budget", tab: "expenses", title: "Expense Tracker", section: "Budget & Cost Control" },
    "budget/reports": { module: "budget", tab: "reports", title: "Financial Reports", section: "Budget & Cost Control" },
    "procurement/inventory": { module: "procurement", tab: "inventory", title: "Inventory Masterlist", section: "Procurement & Inventory" },
    "procurement/orders": { module: "procurement", tab: "orders", title: "Purchase Orders", section: "Procurement & Inventory" },
    "procurement/stock-in": { module: "procurement", tab: "stock-in", title: "Stock In", section: "Procurement & Inventory" },
    "procurement/stock-out": { module: "procurement", tab: "stock-out", title: "Stock Out", section: "Procurement & Inventory" },
    "procurement/suppliers": { module: "procurement", tab: "suppliers", title: "Suppliers", section: "Procurement & Inventory" },
    "procurement/reports": { module: "procurement", tab: "reports", title: "Procurement Reports", section: "Procurement & Inventory" },
    "workforce/overview": { module: "workforce", tab: "overview", title: "Workforce Dashboard", section: "Labor & Workforce" },
    "workforce/employees": { module: "workforce", tab: "employees", title: "Employee Management", section: "Labor & Workforce" },
    "workforce/assignments": { module: "workforce", tab: "assignments", title: "Workforce Assignments", section: "Labor & Workforce" },
    "workforce/attendance": { module: "workforce", tab: "attendance", title: "Attendance Tracker", section: "Labor & Workforce" },
    "workforce/payroll": { module: "workforce", tab: "payroll", title: "Payroll Management", section: "Labor & Workforce" },
    "workforce/reports": { module: "workforce", tab: "reports", title: "Workforce Reports", section: "Labor & Workforce" },
    reports: { module: "reports", title: "Reports Center", section: "Insights & Governance" },
    audit: { module: "audit", title: "Audit Logs", section: "Insights & Governance" }
  };

  const NAV = [
    {
      label: "Workspace",
      items: [
        { path: "dashboard", label: "Dashboard", icon: "dashboard" },
        { path: "projects", label: "Project Operations", icon: "building-2" }
      ]
    },
    {
      label: "Operations",
      items: [
        {
          id: "budget",
          label: "Budget & Cost Control",
          icon: "wallet",
          children: [
            { path: "budget/overview", label: "Budget Dashboard" },
            { path: "budget/proposals", label: "Budget Proposals" },
            { path: "budget/expenses", label: "Expense Tracker" },
            { path: "budget/reports", label: "Financial Reports" }
          ]
        },
        {
          id: "procurement",
          label: "Procurement & Inventory",
          icon: "package",
          children: [
            { path: "procurement/inventory", label: "Inventory Masterlist" },
            { path: "procurement/orders", label: "Purchase Orders" },
            { path: "procurement/stock-in", label: "Stock In" },
            { path: "procurement/stock-out", label: "Stock Out" },
            { path: "procurement/suppliers", label: "Suppliers" },
            { path: "procurement/reports", label: "Procurement Reports" }
          ]
        },
        {
          id: "workforce",
          label: "Labor & Workforce",
          icon: "users",
          children: [
            { path: "workforce/overview", label: "Workforce Dashboard" },
            { path: "workforce/employees", label: "Employee Management" },
            { path: "workforce/assignments", label: "Workforce Assignments" },
            { path: "workforce/attendance", label: "Attendance Tracker" },
            { path: "workforce/payroll", label: "Payroll Management" },
            { path: "workforce/reports", label: "Workforce Reports" }
          ]
        }
      ]
    },
    {
      label: "Insights & Governance",
      items: [
        { path: "reports", label: "Reports Center", icon: "report" },
        { path: "audit", label: "Audit Logs", icon: "shield" }
      ]
    }
  ];

  const BUDGET_TABS = [
    { path: "budget/overview", label: "Overview" },
    { path: "budget/proposals", label: "Proposals" },
    { path: "budget/expenses", label: "Expenses" },
    { path: "budget/reports", label: "Reports" }
  ];
  const PROCUREMENT_TABS = [
    { path: "procurement/inventory", label: "Inventory" },
    { path: "procurement/orders", label: "Purchase Orders" },
    { path: "procurement/stock-in", label: "Stock In" },
    { path: "procurement/stock-out", label: "Stock Out" },
    { path: "procurement/suppliers", label: "Suppliers" },
    { path: "procurement/reports", label: "Reports" }
  ];
  const WORKFORCE_TABS = [
    { path: "workforce/overview", label: "Overview" },
    { path: "workforce/employees", label: "Employees" },
    { path: "workforce/assignments", label: "Assignments" },
    { path: "workforce/attendance", label: "Attendance" },
    { path: "workforce/payroll", label: "Payroll" },
    { path: "workforce/reports", label: "Reports" }
  ];

  const CATEGORIES = ["Materials", "Subcontract & Labor", "Equipment", "Professional & Other"];
  const CATEGORY_COLORS = ["#e9922c", "#1e293b", "#0f766e", "#94a3b8", "#6d28d9"];
  const SCOPE_MODULES = new Set(["dashboard", "budget", "procurement", "workforce"]);
  const STORAGE_KEY = "icmis-netlify-demo-v1";
  const PAYROLL_PERIOD = "Dec 1–15, 2026";

  const root = document.documentElement;
  const els = {};
  const ui = { selectedProject: "all", activeReport: null, lastFocus: null, currentRoute: "dashboard" };

  let state = loadState();

  /* ---------- Utilities ---------- */
  function esc(value) {
    return String(value == null ? "" : value).replace(/[&<>"']/g, (char) => ({
      "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
    }[char]));
  }

  function icon(name, className) {
    const path = ICONS[name] || ICONS.info;
    return `<svg class="icon${className ? " " + className : ""}" viewBox="0 0 24 24" aria-hidden="true" focusable="false">${path}</svg>`;
  }

  function paintStaticIcons(scope) {
    (scope || document).querySelectorAll("[data-icon]").forEach((node) => {
      node.innerHTML = icon(node.dataset.icon);
      const svg = node.firstElementChild;
      if (svg) {
        svg.classList.add("icon");
        node.removeAttribute("data-icon");
      }
    });
  }

  function money(value, compact) {
    const number = Number(value) || 0;
    if (!compact) return "₱" + Math.round(number).toLocaleString("en-PH");
    const abs = Math.abs(number);
    if (abs >= 1e9) return "₱" + (number / 1e9).toFixed(2).replace(/\.?0+$/, "") + "B";
    if (abs >= 1e6) return "₱" + (number / 1e6).toFixed(2).replace(/\.?0+$/, "") + "M";
    if (abs >= 1e3) return "₱" + (number / 1e3).toFixed(1).replace(/\.?0+$/, "") + "K";
    return "₱" + Math.round(number).toLocaleString("en-PH");
  }

  function pct(part, total) {
    if (!total) return 0;
    return Math.round((Number(part) / Number(total)) * 100);
  }

  function sum(items, selector) {
    return items.reduce((total, item) => total + Number(selector ? selector(item) : item) || 0, 0);
  }

  function toDate(value) {
    if (!value) return null;
    if (value instanceof Date) return value;
    return new Date(String(value).length <= 10 ? value + "T00:00:00" : value);
  }

  function fmtDate(value) {
    const date = toDate(value);
    if (!date || Number.isNaN(date.getTime())) return "—";
    return new Intl.DateTimeFormat("en-PH", { month: "short", day: "numeric", year: "numeric" }).format(date);
  }

  function fmtDateTime(value) {
    const date = toDate(value);
    if (!date || Number.isNaN(date.getTime())) return "—";
    return new Intl.DateTimeFormat("en-PH", { month: "short", day: "numeric", year: "numeric", hour: "numeric", minute: "2-digit" }).format(date);
  }

  function localISODate(date) {
    const value = date instanceof Date ? new Date(date.getTime()) : new Date();
    const year = value.getFullYear();
    const month = String(value.getMonth() + 1).padStart(2, "0");
    const day = String(value.getDate()).padStart(2, "0");
    return `${year}-${month}-${day}`;
  }

  function timeNow() {
    return new Intl.DateTimeFormat("en-PH", { hour: "2-digit", minute: "2-digit", hour12: false }).format(new Date());
  }

  function clone(value) {
    return JSON.parse(JSON.stringify(value));
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && parsed.version === 1 && parsed.data && Array.isArray(parsed.data.projects) && Array.isArray(parsed.data.expenses)) {
          return parsed.data;
        }
      }
    } catch (error) {
      /* storage can be unavailable in private or file contexts — continue with seed data */
    }
    return clone(window.ICMIS_SEED);
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ version: 1, data: state }));
    } catch (error) {
      /* ignore quota or privacy-mode errors */
    }
  }

  function addLog(action, detail) {
    state.auditLogs.unshift({
      id: "LOG-" + Date.now() + "-" + Math.floor(Math.random() * 1000),
      timestamp: new Date().toISOString(),
      actor: "Demo Admin",
      action,
      detail
    });
    if (state.auditLogs.length > 80) state.auditLogs.length = 80;
  }

  function nextCode(items, field, prefix, pad) {
    let max = 0;
    items.forEach((item) => {
      const value = String(item[field] || "");
      if (!value.startsWith(prefix)) return;
      const num = parseInt(value.slice(prefix.length).replace(/\D/g, ""), 10);
      if (!Number.isNaN(num)) max = Math.max(max, num);
    });
    return prefix + String(max + 1).padStart(pad || 3, "0");
  }

  /* ---------- State helpers ---------- */
  function scopeProject() {
    return ui.selectedProject !== "all" ? state.projects.find((project) => project.id === ui.selectedProject) || null : null;
  }

  function isScopeActive() {
    const route = ROUTES[currentRoute()];
    return Boolean(route && SCOPE_MODULES.has(route.module) && scopeProject());
  }

  function inScope(item, key) {
    if (!isScopeActive()) return true;
    return item[key || "projectId"] === ui.selectedProject;
  }

  function scoped() {
    const project = scopeProject();
    const inActiveScope = isScopeActive();
    return {
      projects: () => (inActiveScope ? [project] : state.projects),
      proposals: () => state.proposals.filter((item) => inScope(item)),
      expenses: () => state.expenses.filter((item) => inScope(item)),
      orders: () => state.purchaseOrders.filter((item) => inScope(item)),
      inventory: () => state.inventory.filter((item) => inScope(item)),
      movements: () => state.stockMovements.filter((item) => inScope(item)),
      employees: () => state.employees.filter((item) => inScope(item)),
      suppliers: () => {
        if (!inActiveScope) return state.suppliers;
        const code = "P" + (state.projects.findIndex((p) => p.id === project.id) + 1);
        return state.suppliers.filter((supplier) => supplier.projects.split(",").map((part) => part.trim()).includes(code));
      }
    };
  }

  function projectById(id) {
    return state.projects.find((project) => project.id === id) || null;
  }

  function projectName(id) {
    const project = projectById(id);
    return project ? project.name : "Unassigned";
  }

  function projectCode(id) {
    const project = projectById(id);
    return project ? project.code : "—";
  }

  function approvedExpenses(expenses) {
    return expenses.filter((expense) => expense.status === "Approved");
  }

  function projectSpend(projectId, expenses) {
    return sum(approvedExpenses(expenses || state.expenses).filter((expense) => expense.projectId === projectId), (expense) => expense.amount);
  }

  function currentRoute() {
    const raw = location.hash.replace(/^#\/?/, "") || "dashboard";
    return ROUTES[raw] ? raw : "dashboard";
  }

  function payrollFor(employee) {
    const days = employee.status === "On leave" ? 9 : 11;
    const gross = Math.round(employee.dailyRate * days);
    const sss = Math.min(1350, Math.round(gross * 0.045));
    const philhealth = Math.round(gross * 0.02);
    const pagibig = 200;
    const taxable = Math.max(0, gross - sss - philhealth - pagibig);
    const tax = taxable > 20000 ? Math.round((taxable - 20000) * 0.15) : 0;
    const deductions = sss + philhealth + pagibig + tax;
    return { days, gross, sss, philhealth, pagibig, tax, deductions, net: gross - deductions };
  }

  function payrollStatus(employeeId) {
    return state.payrollStatus[employeeId] || "Pending";
  }

  function stockState(item) {
    if (Number(item.stock) <= 0) return { label: "Out of stock", tone: "danger" };
    if (Number(item.stock) <= Number(item.reorder)) return { label: "Low stock", tone: "warn" };
    return { label: "In stock", tone: "success" };
  }

  function statusTone(status) {
    return ({
      "In Progress": "info",
      "Planning": "neutral",
      "Completed": "success",
      "On Hold": "warn",
      "Approved": "success",
      "Pending": "warn",
      "Rejected": "danger",
      "In Transit": "info",
      "Cancelled": "danger",
      "Paid": "success",
      "Present": "success",
      "Late": "warn",
      "Absent": "danger",
      "On leave": "neutral",
      "Active": "success",
      "Accredited": "success",
      "Under review": "warn"
    })[status] || "neutral";
  }

  function badge(status, label) {
    return `<span class="badge badge-${statusTone(status)}">${esc(label || status)}</span>`;
  }

  function auditBadge(action) {
    const text = String(action).toLowerCase();
    let tone = "neutral";
    if (text.includes("approv") || text.includes("paid") || text.includes("releas") || text.includes("receiv")) tone = "success";
    else if (text.includes("record") || text.includes("creat") || text.includes("submit")) tone = "info";
    else if (text.includes("proposal")) tone = "warn";
    else if (text.includes("stock")) tone = "orange";
    return `<span class="badge badge-${tone}">${esc(action)}</span>`;
  }

  function progressHtml(value, extraClass, tone) {
    const safe = Math.max(0, Math.min(100, Math.round(Number(value) || 0)));
    const fillClass = safe >= 100 ? "complete" : (tone === "planning" ? "planning" : "");
    return `<div class="progress ${extraClass || ""}" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${safe}"><span class="${fillClass}" style="width:${safe}%"></span></div>`;
  }

  function projectProgressHtml(project, extraClass) {
    return progressHtml(project.progress, extraClass, project.status === "Planning" ? "planning" : "");
  }

  /* ---------- Shell rendering ---------- */
  function buildSidebar() {
    els.nav.innerHTML = NAV.map((group) => `
      <div class="nav-group">
        <span class="nav-group-label">${esc(group.label)}</span>
        ${group.items.map((item) => {
          if (!item.children) {
            return `<a class="nav-link" href="#/${item.path}" data-path="${item.path}">${icon(item.icon)}<span>${esc(item.label)}</span></a>`;
          }
          return `
            <button class="nav-link nav-parent" type="button" data-submenu-toggle="submenu-${item.id}" aria-expanded="false" aria-controls="submenu-${item.id}">
              ${icon(item.icon)}<span>${esc(item.label)}</span>${icon("chevron-down", "nav-chevron")}
            </button>
            <div class="nav-submenu" id="submenu-${item.id}" hidden>
              ${item.children.map((child) => `<a href="#/${child.path}" data-path="${child.path}">${esc(child.label)}</a>`).join("")}
            </div>`;
        }).join("")}
      </div>`).join("");
  }

  function syncSidebar(activePath) {
    els.nav.querySelectorAll("a[data-path]").forEach((link) => {
      if (link.dataset.path === activePath) link.setAttribute("aria-current", "page");
      else link.removeAttribute("aria-current");
    });
    els.nav.querySelectorAll(".nav-submenu").forEach((submenu) => {
      const activeChild = submenu.querySelector('a[aria-current="page"]');
      const toggle = els.nav.querySelector(`[data-submenu-toggle="${submenu.id}"]`);
      if (!toggle) return;
      const isActiveGroup = Boolean(activeChild);
      if (isActiveGroup) {
        toggle.classList.add("has-active");
        submenu.hidden = false;
        toggle.setAttribute("aria-expanded", "true");
      } else {
        toggle.classList.remove("has-active");
        submenu.hidden = true;
        toggle.setAttribute("aria-expanded", "false");
      }
    });
  }

  function renderProjectOptions() {
    if (!els.projectSelector) return;
    const options = ['<option value="all">All projects</option>'].concat(
      state.projects.map((project) => `<option value="${esc(project.id)}">${esc(project.name)}</option>`)
    ).join("");
    els.projectSelector.innerHTML = options;
    if (ui.selectedProject !== "all" && !projectById(ui.selectedProject)) ui.selectedProject = "all";
    els.projectSelector.value = ui.selectedProject;
  }

  function syncChrome(routeKey, route) {
    const activeScope = isScopeActive();
    els.topbarGroup.textContent = route.section;
    els.topbarPage.textContent = route.title;
    document.title = `${route.title} | ICMIS Demo`;
    els.projectSwitcher.hidden = !SCOPE_MODULES.has(route.module);
    if (els.projectSelector) els.projectSelector.value = activeScope ? ui.selectedProject : ui.selectedProject;
    syncSidebar(routeKey);
  }

  function render() {
    const routeKey = currentRoute();
    ui.currentRoute = routeKey;
    const route = ROUTES[routeKey];
    syncChrome(routeKey, route);

    let html = "";
    if (route.module === "dashboard") html = renderDashboard(route);
    else if (route.module === "projects") html = renderProjects(route);
    else if (route.module === "budget") html = renderBudget(route);
    else if (route.module === "procurement") html = renderProcurement(route);
    else if (route.module === "workforce") html = renderWorkforce(route);
    else if (route.module === "reports") html = renderReports(route);
    else if (route.module === "audit") html = renderAudit(route);

    els.view.innerHTML = html;
    els.view.classList.remove("view-enter");
    void els.view.offsetWidth;
    els.view.classList.add("view-enter");
    paintStaticIcons(els.view);
    applyProjectFilters();
    document.querySelectorAll("table[data-filterable]").forEach(applyTableFilters);
  }

  /* ---------- Shared view components ---------- */
  function pageHead(options) {
    const scope = scopeChip();
    return `
      <div class="page-head">
        <div class="page-head-main">
          ${options.eyebrow ? `<div class="eyebrow">${esc(options.eyebrow)}</div>` : ""}
          <h1>${esc(options.title)}</h1>
          <p class="page-desc">${esc(options.desc)}</p>
        </div>
        <div class="page-head-side">
          ${scope}
          ${options.actions ? `<div class="page-actions">${options.actions}</div>` : ""}
        </div>
      </div>`;
  }

  function scopeChip() {
    const project = scopeProject();
    if (!project || !isScopeActive()) return "";
    return `<span class="scope-chip">${icon("building-2")}<span>${esc(project.name)}</span><button type="button" data-action="clear-scope" aria-label="Clear project filter">×</button></span>`;
  }

  function tabsHtml(tabs, activePath) {
    return `<nav class="tabs" aria-label="Section views">${tabs.map((tab) => `<a class="tab" href="#/${tab.path}"${tab.path === activePath ? ' aria-current="page"' : ""}>${esc(tab.label)}</a>`).join("")}</nav>`;
  }

  function kpiCard(options) {
    return `
      <article class="kpi-card tone-${options.tone || "orange"}">
        <div class="kpi-top">
          <p class="kpi-label">${esc(options.label)}</p>
          <span class="kpi-icon">${icon(options.iconName || "info")}</span>
        </div>
        <div class="kpi-value">${options.value}</div>
        ${options.meta ? `<div class="kpi-meta">${options.meta}</div>` : ""}
        ${typeof options.progress === "number" ? `<div class="kpi-progress" aria-hidden="true"><span style="width:${Math.max(0, Math.min(100, options.progress))}%"></span></div>` : ""}
      </article>`;
  }

  function searchBox(id, tableSelector, placeholder) {
    return `<div class="search-box">${icon("search")}<input class="field-input" id="${id}" type="search" placeholder="${esc(placeholder)}" aria-label="${esc(placeholder)}" data-table-search="${tableSelector}" autocomplete="off"></div>`;
  }

  function tableEmptyRow(colspan) {
    return `<tr class="table-empty" data-empty-row hidden><td colspan="${colspan}">No matching records. Try adjusting your search or filter.</td></tr>`;
  }

  function barsHtml(projects, expenses) {
    const maxBudget = Math.max(1, ...projects.map((project) => Number(project.budget) || 0));
    const rows = projects.map((project) => {
      const spent = projectSpend(project.id, expenses);
      const util = pct(spent, project.budget);
      return `
        <div class="bar-row">
          <div class="bar-row-head">
            <span class="bar-name" title="${esc(project.name)}">${esc(project.name)}</span>
            <span class="bar-figures"><strong>${money(spent, true)}</strong> of ${money(project.budget, true)} · ${util}%</span>
          </div>
          <div class="bar-track" aria-hidden="true"><span class="bar-fill budget" style="width:${(project.budget / maxBudget * 100).toFixed(1)}%"></span></div>
          <div class="bar-track" aria-hidden="true"><span class="bar-fill spend" style="width:${Math.min(100, spent / maxBudget * 100).toFixed(1)}%"></span></div>
        </div>`;
    }).join("");
    return `<div class="bar-list">${rows}</div>
      <div class="bar-legend">
        <span><span class="legend-dot" style="--dot-color:#334155"></span>Project budget</span>
        <span><span class="legend-dot" style="--dot-color:#e9922c"></span>Approved spend</span>
      </div>`;
  }

  function categoryTotals(expenses) {
    const map = new Map();
    approvedExpenses(expenses).forEach((expense) => {
      const category = expense.category || "Other";
      map.set(category, (map.get(category) || 0) + Number(expense.amount || 0));
    });
    return Array.from(map, ([category, value]) => ({ category, value })).sort((a, b) => b.value - a.value);
  }

  function donutHtml(expenses) {
    const totals = categoryTotals(expenses);
    const total = sum(totals, (item) => item.value);
    if (!total) {
      return `<div class="empty-state">${icon("wallet")}<strong>No approved expenses yet</strong><p>Add or approve an expense to populate this chart.</p></div>`;
    }
    let running = 0;
    const stops = totals.map((item, index) => {
      const start = running / total * 100;
      running += item.value;
      const end = running / total * 100;
      return `${CATEGORY_COLORS[index % CATEGORY_COLORS.length]} ${start.toFixed(2)}% ${end.toFixed(2)}%`;
    }).join(", ");
    const legend = totals.map((item, index) => `
      <li class="legend-row">
        <span class="legend-label"><span class="legend-dot" style="--dot-color:${CATEGORY_COLORS[index % CATEGORY_COLORS.length]}"></span><span>${esc(item.category)}</span></span>
        <span class="legend-value">${money(item.value, true)} <small>${pct(item.value, total)}%</small></span>
      </li>`).join("");
    return `
      <div class="donut-layout">
        <div class="donut" style="background:conic-gradient(${stops})" role="img" aria-label="Approved spending by category: ${esc(totals.map((item) => item.category + " " + pct(item.value, total) + "%").join(", "))}">
          <div class="donut-hole"><span>Approved spend</span><strong>${money(total, true)}</strong></div>
        </div>
        <ul class="legend-list">${legend}</ul>
      </div>`;
  }

  function countBarsHtml(items, valueFormatter) {
    const format = typeof valueFormatter === "function" ? valueFormatter : (value) => String(value);
    const max = Math.max(1, ...items.map((item) => item.count));
    return `<div class="bar-list">${items.map((item) => `
      <div class="bar-row">
        <div class="bar-row-head"><span class="bar-name">${esc(item.label)}</span><span class="bar-figures"><strong>${esc(format(item.count))}</strong>${item.note ? " · " + esc(item.note) : ""}</span></div>
        <div class="bar-track" aria-hidden="true"><span class="bar-fill ${item.fill || "spend"}" style="width:${(item.count / max * 100).toFixed(1)}%"></span></div>
      </div>`).join("")}</div>`;
  }

  /* ---------- Dashboard ---------- */
  function renderDashboard() {
    const data = scoped();
    const projects = data.projects();
    const proposals = data.proposals();
    const expenses = data.expenses();
    const orders = data.orders();
    const inventory = data.inventory();
    const employees = data.employees();

    const approved = approvedExpenses(expenses);
    const totalBudget = sum(projects, (project) => project.budget);
    const totalSpent = sum(approved, (expense) => expense.amount);
    const utilization = pct(totalSpent, totalBudget);
    const active = projects.filter((project) => project.status === "In Progress").length;
    const completed = projects.filter((project) => project.status === "Completed").length;
    const planning = projects.filter((project) => project.status === "Planning").length;
    const openOrders = orders.filter((order) => !["Completed", "Cancelled"].includes(order.status));
    const pendingOrders = openOrders.filter((order) => order.status === "Pending");
    const transitOrders = openOrders.filter((order) => order.status === "In Transit");
    const pendingProposals = proposals.filter((proposal) => proposal.status === "Pending");
    const pendingExpenses = expenses.filter((expense) => expense.status === "Pending");
    const lowItems = inventory.filter((item) => item.stock > 0 && item.stock <= item.reorder);
    const outItems = inventory.filter((item) => item.stock <= 0);
    const pendingPayroll = employees.filter((employee) => payrollStatus(employee.id) === "Pending");

    const kpis = [
      kpiCard({
        tone: "orange", iconName: "hard-hat", label: "Active sites", value: String(active),
        meta: `<span><strong>${completed}</strong> completed</span><span><strong>${planning}</strong> planning</span>`
      }),
      kpiCard({
        tone: "blue", iconName: "wallet", label: "Portfolio budget", value: money(totalBudget, true),
        meta: `<span><strong>${projects.length}</strong> project${projects.length === 1 ? "" : "s"} in view</span>`
      }),
      kpiCard({
        tone: "green", iconName: "banknote", label: "Approved spend", value: money(totalSpent, true),
        meta: `<span><strong>${utilization}%</strong> of budget utilized</span>`, progress: utilization
      }),
      kpiCard({
        tone: "violet", iconName: "truck", label: "Open purchase orders", value: String(openOrders.length),
        meta: `<span><strong>${pendingOrders.length}</strong> awaiting approval</span><span><strong>${transitOrders.length}</strong> in transit</span>`
      })
    ].join("");

    const alerts = [];
    if (pendingOrders.length) {
      alerts.push({ tone: "warn", iconName: "truck", title: `${pendingOrders.length} purchase order${pendingOrders.length === 1 ? "" : "s"} await approval`, text: pendingOrders.map((order) => order.poNumber).join(" · "), link: "#/procurement/orders", cta: "Review" });
    }
    if (lowItems.length || outItems.length) {
      alerts.push({ tone: outItems.length ? "danger" : "warn", iconName: "package", title: `${lowItems.length + outItems.length} inventory item${lowItems.length + outItems.length === 1 ? "" : "s"} need attention`, text: `${lowItems.length} low stock · ${outItems.length} out of stock`, link: "#/procurement/inventory", cta: "View stock" });
    }
    if (pendingProposals.length) {
      alerts.push({ tone: "info", iconName: "clipboard", title: `${pendingProposals.length} budget proposal${pendingProposals.length === 1 ? "" : "s"} pending`, text: pendingProposals.map((proposal) => proposal.code).join(" · "), link: "#/budget/proposals", cta: "Review" });
    }
    if (pendingExpenses.length) {
      alerts.push({ tone: "warn", iconName: "receipt", title: `${pendingExpenses.length} expense${pendingExpenses.length === 1 ? "" : "s"} waiting for approval`, text: `${money(sum(pendingExpenses, (item) => item.amount), true)} in pending claims`, link: "#/budget/expenses", cta: "Open" });
    }
    if (pendingPayroll.length) {
      alerts.push({ tone: "warn", iconName: "users", title: "Payroll is awaiting release", text: `${pendingPayroll.length} employee${pendingPayroll.length === 1 ? "" : "s"} · ${PAYROLL_PERIOD}`, link: "#/workforce/payroll", cta: "Process" });
    }
    const alertHtml = alerts.length
      ? alerts.slice(0, 5).map((item) => `
          <li class="alert-item tone-${item.tone === "danger" ? "red" : item.tone === "info" ? "blue" : "orange"}">
            <span class="alert-icon">${icon(item.iconName)}</span>
            <div class="alert-copy"><strong>${esc(item.title)}</strong><p>${esc(item.text)}</p></div>
            <a class="alert-link" href="${item.link}">${esc(item.cta)}</a>
          </li>`).join("")
      : `<li class="alert-item tone-green"><span class="alert-icon">${icon("check-circle")}</span><div class="alert-copy"><strong>Everything is on track</strong><p>No approvals or stock alerts need attention.</p></div></li>`;

    const attendanceCounts = { Present: 0, Late: 0, Absent: 0, "On leave": 0 };
    employees.forEach((employee) => {
      const status = state.attendance[employee.id] ? state.attendance[employee.id].status : "Absent";
      attendanceCounts[status] = (attendanceCounts[status] || 0) + 1;
    });
    const employeeTotal = Math.max(1, employees.length);
    const snapshotHtml = employees.length ? `
      <div class="snapshot-grid">
        <div class="snapshot-item"><strong>${attendanceCounts.Present}</strong><span>Present</span></div>
        <div class="snapshot-item"><strong>${attendanceCounts.Late}</strong><span>Late</span></div>
        <div class="snapshot-item"><strong>${attendanceCounts.Absent}</strong><span>Absent</span></div>
        <div class="snapshot-item"><strong>${attendanceCounts["On leave"]}</strong><span>On leave</span></div>
      </div>
      <div class="segmented-bar" aria-hidden="true">
        <span style="width:${attendanceCounts.Present / employeeTotal * 100}%;background:#15803d"></span>
        <span style="width:${attendanceCounts.Late / employeeTotal * 100}%;background:#e9922c"></span>
        <span style="width:${attendanceCounts.Absent / employeeTotal * 100}%;background:#dc2626"></span>
        <span style="width:${attendanceCounts["On leave"] / employeeTotal * 100}%;background:#94a3b8"></span>
      </div>
      <ul class="segmented-legend">
        <li><span class="legend-dot" style="--dot-color:#15803d"></span>Present</li>
        <li><span class="legend-dot" style="--dot-color:#e9922c"></span>Late</li>
        <li><span class="legend-dot" style="--dot-color:#dc2626"></span>Absent</li>
        <li><span class="legend-dot" style="--dot-color:#94a3b8"></span>On leave</li>
      </ul>` : `<div class="empty-state">${icon("users")}<strong>No workforce assigned</strong><p>This project has no employees assigned in the demo data.</p></div>`;

    const recentProjects = [...projects].sort((a, b) => b.budget - a.budget).slice(0, 5);
    const recentRows = recentProjects.map((project) => `
      <tr>
        <td><span class="cell-main">${esc(project.name)}</span><span class="cell-sub">${esc(project.code)} · ${esc(project.client)}</span></td>
        <td>${badge(project.status)}</td>
        <td><div style="min-width:130px">${projectProgressHtml(project)}<span class="cell-sub" style="margin-top:5px">${project.progress}% complete</span></div></td>
        <td class="num"><strong>${money(project.budget, true)}</strong></td>
      </tr>`).join("");

    return `
      ${pageHead({
        eyebrow: "Operations overview",
        title: "System Overview",
        desc: "A live snapshot of construction operations, financials and site activity across RKJ Construction.",
        actions: `<button class="btn btn-primary" type="button" data-action="open-new-expense">${icon("receipt")}Add expense</button>
                  <button class="btn btn-secondary" type="button" data-action="open-new-project">${icon("plus")}New project</button>`
      })}
      <section class="kpi-grid" aria-label="Key metrics">${kpis}</section>

      <section class="dash-grid" aria-label="Financial charts">
        <article class="card card-pad">
          <div class="card-head">
            <div><h2 class="card-title">Budget vs. approved spend</h2><p class="card-sub">Compare each project's allocated budget with actual approved expenses.</p></div>
          </div>
          ${barsHtml(projects, expenses)}
        </article>
        <article class="card card-pad">
          <div class="card-head">
            <div><h2 class="card-title">Where the money goes</h2><p class="card-sub">Approved expenses grouped by cost category.</p></div>
            <a class="link" href="#/budget/reports">Details ${icon("arrow-up-right")}</a>
          </div>
          ${donutHtml(expenses)}
        </article>
      </section>

      <section class="dash-bottom" aria-label="Projects and alerts">
        <article class="card card-pad table-card">
          <div class="card-head">
            <div><h2 class="card-title">Recent projects</h2><p class="card-sub">Largest active and completed projects in the current view.</p></div>
            <a class="link" href="#/projects">All projects ${icon("arrow-up-right")}</a>
          </div>
          <div class="table-wrap">
            <table class="data-table">
              <thead><tr><th>Project</th><th>Status</th><th>Progress</th><th class="num">Budget</th></tr></thead>
              <tbody>${recentRows || `<tr><td colspan="4"><div class="empty-state">No projects found.</div></td></tr>`}</tbody>
            </table>
          </div>
        </article>
        <div class="stack">
          <article class="card card-pad">
            <div class="card-head">
              <div><h2 class="card-title">Needs attention</h2><p class="card-sub">Approvals, stock and payroll items to review next.</p></div>
            </div>
            <ul class="alert-list">${alertHtml}</ul>
          </article>
          <article class="card card-pad">
            <div class="card-head">
              <div><h2 class="card-title">Today's workforce</h2><p class="card-sub">Attendance snapshot for ${PAYROLL_PERIOD.split("–")[0].trim()}.</p></div>
              <a class="link" href="#/workforce/attendance">Attendance ${icon("arrow-up-right")}</a>
            </div>
            ${snapshotHtml}
          </article>
        </div>
      </section>`;
  }

  /* ---------- Projects ---------- */
  function renderProjects() {
    const projects = state.projects;
    const cards = projects.map((project) => {
      const spent = projectSpend(project.id);
      const remaining = Math.max(0, project.budget - spent);
      const searchText = [project.name, project.code, project.client, project.location, project.manager, project.status].join(" ").toLowerCase();
      return `
        <article class="project-card" data-project="${esc(project.id)}" data-status="${esc(project.status)}" data-search="${esc(searchText)}">
          <div class="project-top"><span class="project-code">${esc(project.code)}</span>${badge(project.status)}</div>
          <h3 class="project-title">${esc(project.name)}</h3>
          <p class="project-client">${esc(project.client)}</p>
          <div class="project-meta-list">
            <span class="meta-line">${icon("map-pin")}${esc(project.location)}</span>
            <span class="meta-line">${icon("calendar")}${fmtDate(project.start)} – ${fmtDate(project.target)}</span>
            <span class="meta-line">${icon("users")}${project.team} team members</span>
          </div>
          <div class="project-progress">
            <div class="project-progress-head"><span>Overall progress</span><strong>${project.progress}%</strong></div>
            ${projectProgressHtml(project)}
          </div>
          <div class="project-stats">
            <div class="project-stat"><span>Budget</span><strong>${money(project.budget, true)}</strong></div>
            <div class="project-stat"><span>Approved spend</span><strong>${money(spent, true)}</strong></div>
            <div class="project-stat"><span>Remaining</span><strong>${money(remaining, true)}</strong></div>
          </div>
          <div class="project-foot">
            <div class="project-manager"><span>Project manager</span><strong>${esc(project.manager)}</strong></div>
            <button class="btn btn-secondary btn-sm" type="button" data-action="open-project" data-id="${esc(project.id)}">${icon("arrow-up-right")}Open workspace</button>
          </div>
        </article>`;
    }).join("");

    return `
      ${pageHead({
        eyebrow: "Project lifecycle",
        title: "Project Operations",
        desc: "Track project progress, budgets and phase completion from planning through turnover.",
        actions: `<button class="btn btn-primary" type="button" data-action="open-new-project">${icon("plus")}New project</button>
                  <button class="btn btn-secondary" type="button" data-action="export" data-kind="projects">${icon("download")}Export CSV</button>`
      })}
      <div class="toolbar">
        <div class="toolbar-group">
          <div class="search-box">${icon("search")}<input class="field-input" id="projectSearch" type="search" placeholder="Search projects or clients..." aria-label="Search projects" autocomplete="off"></div>
          <div class="filter-row">
            <select class="field-select" id="projectStatusFilter" aria-label="Filter projects by status">
              <option value="">All statuses</option>
              <option value="In Progress">In Progress</option>
              <option value="Planning">Planning</option>
              <option value="Completed">Completed</option>
              <option value="On Hold">On Hold</option>
            </select>
          </div>
        </div>
        <span class="toolbar-count" id="projectCount"></span>
      </div>
      <section class="project-grid" id="projectGrid" aria-label="Projects">${cards}</section>
      <div class="card empty-state" id="projectEmpty" hidden>${icon("search")}<strong>No projects match your filters</strong><p>Try a different search term or clear the status filter.</p></div>`;
  }

  function applyProjectFilters() {
    const search = document.getElementById("projectSearch");
    const status = document.getElementById("projectStatusFilter");
    if (!search || !status) return;
    const query = search.value.trim().toLowerCase();
    const wanted = status.value;
    const cards = Array.from(document.querySelectorAll("#projectGrid .project-card"));
    let visible = 0;
    cards.forEach((card) => {
      const show = (!query || (card.dataset.search || "").includes(query)) && (!wanted || card.dataset.status === wanted);
      card.hidden = !show;
      if (show) visible += 1;
    });
    const empty = document.getElementById("projectEmpty");
    if (empty) empty.hidden = visible > 0 || cards.length === 0;
    const count = document.getElementById("projectCount");
    if (count) count.innerHTML = `Showing <strong>${visible}</strong> of ${cards.length} project${cards.length === 1 ? "" : "s"}`;
  }

  function openProjectModal(projectId) {
    const project = projectById(projectId);
    if (!project) return;
    const spent = projectSpend(project.id);
    const remaining = Math.max(0, project.budget - spent);
    const phases = project.phases.map((phase) => {
      const stateLabel = phase.progress >= 100 ? "Done" : phase.progress > 0 ? "In progress" : "Planned";
      return `
        <div class="phase-item">
          <div class="phase-head"><strong>${esc(phase.name)}</strong><span>${phase.progress}% · ${stateLabel}</span></div>
          ${progressHtml(phase.progress)}
          <div class="phase-foot"><span>${icon("calendar")} ${fmtDate(phase.start)} – ${fmtDate(phase.end)}</span><span>${badge(stateLabel === "Done" ? "Completed" : stateLabel === "In progress" ? "In Progress" : "Planning", stateLabel)}</span></div>
        </div>`;
    }).join("");

    openModal({
      title: esc(project.name),
      subtitle: `${esc(project.code)} · ${esc(project.client)}`,
      size: "modal-lg",
      body: `
        <div class="modal-body">
          <div class="detail-meta">
            <div><span>Location</span><strong>${esc(project.location)}</strong></div>
            <div><span>Project manager</span><strong>${esc(project.manager)}</strong></div>
            <div><span>Schedule</span><strong>${fmtDate(project.start)} – ${fmtDate(project.target)}</strong></div>
            <div><span>Team size</span><strong>${project.team} members</strong></div>
          </div>
          <div class="detail-stats">
            <div class="detail-stat"><span>Approved budget</span><strong>${money(project.budget, true)}</strong></div>
            <div class="detail-stat"><span>Approved spend</span><strong>${money(spent, true)}</strong></div>
            <div class="detail-stat"><span>Remaining</span><strong>${money(remaining, true)}</strong></div>
          </div>
          <div class="project-progress-head"><span>Overall completion</span><strong>${project.progress}%</strong></div>
          ${projectProgressHtml(project)}
          <h3 class="detail-section-title">Project phases</h3>
          <div class="phase-list">${phases || `<div class="empty-state">No phases defined.</div>`}</div>
        </div>`,
      footer: `
        <button class="btn btn-ghost" type="button" data-modal-close>Close</button>
        <button class="btn btn-primary" type="button" data-action="open-new-expense" data-project="${esc(project.id)}">${icon("receipt")}Add expense to project</button>`
    });
  }

  /* ---------- Budget ---------- */
  function renderBudget(route) {
    const tab = route.tab || "overview";
    const data = scoped();
    const projects = data.projects();
    const proposals = data.proposals();
    const expenses = data.expenses();

    const headerMap = {
      overview: { eyebrow: "Cost control", title: "Budget Dashboard", desc: "Monitor approved budgets, actual spending and pending financial approvals at a glance.", actions: `<button class="btn btn-primary" type="button" data-action="open-new-expense">${icon("receipt")}Add expense</button>` },
      proposals: { eyebrow: "Cost control", title: "Budget Proposals", desc: "Review phase budget requests, check their status and approve pending proposals.", actions: `<button class="btn btn-secondary" type="button" data-action="export" data-kind="proposals">${icon("download")}Export CSV</button>` },
      expenses: { eyebrow: "Cost control", title: "Expense Tracker", desc: "Record project expenses, watch pending claims and approve spending before it affects utilization.", actions: `<button class="btn btn-primary" type="button" data-action="open-new-expense">${icon("receipt")}Add expense</button>` },
      reports: { eyebrow: "Cost control", title: "Financial Reports", desc: "Analyze budget utilization and spending mix, then generate a printable report or CSV export.", actions: `<button class="btn btn-secondary" type="button" data-action="open-report" data-report="budget">${icon("file-text")}Generate report</button><button class="btn btn-primary" type="button" data-action="export" data-kind="budget">${icon("download")}Export CSV</button>` }
    };
    const head = headerMap[tab] || headerMap.overview;
    let body = "";

    if (tab === "overview") {
      const approved = approvedExpenses(expenses);
      const totalBudget = sum(projects, (project) => project.budget);
      const totalSpent = sum(approved, (expense) => expense.amount);
      const remaining = Math.max(0, totalBudget - totalSpent);
      const pendingProposals = proposals.filter((proposal) => proposal.status === "Pending");
      const pendingAmount = sum(pendingProposals, (proposal) => proposal.amount);
      const pendingExpenses = expenses.filter((expense) => expense.status === "Pending");
      const recent = [...approved].sort((a, b) => String(b.date).localeCompare(String(a.date))).slice(0, 6);
      const recentRows = recent.map((expense) => `
        <tr>
          <td><span class="cell-main">${esc(expense.description)}</span><span class="cell-sub">${esc(expense.code)} · ${esc(expense.vendor)}</span></td>
          <td>${esc(shortProject(expense.projectId))}</td>
          <td><span class="badge badge-neutral no-dot">${esc(expense.category)}</span></td>
          <td class="num"><strong>${money(expense.amount, true)}</strong></td>
          <td class="nowrap">${fmtDate(expense.date)}</td>
        </tr>`).join("");
      const pendingRows = pendingProposals.map((proposal) => `
        <tr>
          <td><span class="cell-main">${esc(proposal.phase)}</span><span class="cell-sub">${esc(proposal.code)} · ${esc(shortProject(proposal.projectId))}</span></td>
          <td class="num"><strong>${money(proposal.amount, true)}</strong></td>
          <td class="num"><button class="btn btn-secondary btn-sm" type="button" data-action="approve-proposal" data-id="${esc(proposal.id)}">${icon("check-circle")}Approve</button></td>
        </tr>`).join("");
      body = `
        <section class="summary-grid" aria-label="Budget summary">
          ${kpiCard({ tone: "blue", iconName: "wallet", label: "Total budget", value: money(totalBudget, true), meta: `<span><strong>${projects.length}</strong> project${projects.length === 1 ? "" : "s"} in view</span>` })}
          ${kpiCard({ tone: "orange", iconName: "banknote", label: "Approved spend", value: money(totalSpent, true), meta: `<span><strong>${pct(totalSpent, totalBudget)}%</strong> utilized</span>`, progress: pct(totalSpent, totalBudget) })}
          ${kpiCard({ tone: "green", iconName: "layers", label: "Remaining budget", value: money(remaining, true), meta: `<span>Available for active phases</span>` })}
          ${kpiCard({ tone: "violet", iconName: "clipboard", label: "Pending approval", value: String(pendingProposals.length), meta: `<span><strong>${money(pendingAmount, true)}</strong> in proposals</span><span><strong>${pendingExpenses.length}</strong> expenses</span>` })}
        </section>
        <section class="split-grid">
          <article class="card card-pad">
            <div class="card-head"><div><h2 class="card-title">Utilization by project</h2><p class="card-sub">Approved spend against each project budget.</p></div><a class="link" href="#/budget/reports">Reports ${icon("arrow-up-right")}</a></div>
            ${barsHtml(projects, expenses)}
          </article>
          <article class="card card-pad table-card">
            <div class="card-head"><div><h2 class="card-title">Pending proposals</h2><p class="card-sub">Approve requests directly from this list.</p></div><a class="link" href="#/budget/proposals">All proposals ${icon("arrow-up-right")}</a></div>
            <div class="table-wrap">
              <table class="data-table">
                <thead><tr><th>Proposal</th><th class="num">Amount</th><th class="num">Action</th></tr></thead>
                <tbody>${pendingRows || `<tr><td colspan="3"><div class="empty-state">${icon("check-circle")}<strong>No pending proposals</strong><p>Every proposal in this view has been reviewed.</p></div></td></tr>`}</tbody>
              </table>
            </div>
          </article>
        </section>
        <article class="card card-pad table-card mt-18">
          <div class="card-head"><div><h2 class="card-title">Recent approved expenses</h2><p class="card-sub">Latest approved spending entries in the current view.</p></div><a class="link" href="#/budget/expenses">All expenses ${icon("arrow-up-right")}</a></div>
          <div class="table-wrap">
            <table class="data-table">
              <thead><tr><th>Expense</th><th>Project</th><th>Category</th><th class="num">Amount</th><th>Date</th></tr></thead>
              <tbody>${recentRows || `<tr><td colspan="5"><div class="empty-state">No approved expenses yet.</div></td></tr>`}</tbody>
            </table>
          </div>
        </article>`;
    }

    if (tab === "proposals") {
      const rows = [...proposals].sort((a, b) => String(b.date).localeCompare(String(a.date))).map((proposal) => `
        <tr data-row data-filter="${esc(proposal.status)}">
          <td><span class="cell-main">${esc(proposal.phase)}</span><span class="cell-sub">${esc(proposal.code)} · ${esc(proposal.requestedBy)}</span></td>
          <td>${esc(shortProject(proposal.projectId))}</td>
          <td class="nowrap">${fmtDate(proposal.date)}</td>
          <td class="num"><strong>${money(proposal.amount)}</strong></td>
          <td>${badge(proposal.status)}</td>
          <td class="num">${proposal.status === "Pending" ? `<button class="btn btn-secondary btn-sm" type="button" data-action="approve-proposal" data-id="${esc(proposal.id)}">${icon("check-circle")}Approve</button>` : `<span class="muted">—</span>`}</td>
        </tr>`).join("");
      body = `
        <div class="toolbar">
          <div class="toolbar-group">
            ${searchBox("proposalSearch", "#proposalsTable", "Search proposals...")}
            <div class="filter-row">
              <select class="field-select" data-table-select="#proposalsTable" aria-label="Filter proposals by status">
                <option value="">All statuses</option><option value="Approved">Approved</option><option value="Pending">Pending</option><option value="Rejected">Rejected</option>
              </select>
            </div>
          </div>
          <span class="toolbar-count">${proposals.length} proposal${proposals.length === 1 ? "" : "s"} in view</span>
        </div>
        <article class="card table-card">
          <div class="table-wrap">
            <table class="data-table" id="proposalsTable" data-filterable>
              <thead><tr><th>Proposal</th><th>Project</th><th>Date</th><th class="num">Amount</th><th>Status</th><th class="num">Action</th></tr></thead>
              <tbody>${rows}${tableEmptyRow(6)}</tbody>
            </table>
          </div>
        </article>`;
    }

    if (tab === "expenses") {
      const approved = approvedExpenses(expenses);
      const pending = expenses.filter((expense) => expense.status === "Pending");
      const rows = [...expenses].sort((a, b) => String(b.date).localeCompare(String(a.date))).map((expense) => `
        <tr data-row data-filter="${esc(expense.category)}" class="${expense.status === "Rejected" ? "row-muted" : ""}">
          <td><span class="cell-main">${esc(expense.description)}</span><span class="cell-sub">${esc(expense.code)} · ${esc(expense.vendor)}</span></td>
          <td>${esc(shortProject(expense.projectId))}</td>
          <td><span class="badge badge-neutral no-dot">${esc(expense.category)}</span></td>
          <td class="nowrap">${fmtDate(expense.date)}</td>
          <td class="num"><strong>${money(expense.amount)}</strong></td>
          <td>${badge(expense.status)}</td>
          <td class="num">${expense.status === "Pending" ? `<button class="btn btn-secondary btn-sm" type="button" data-action="approve-expense" data-id="${esc(expense.id)}">${icon("check-circle")}Approve</button>` : `<span class="muted">—</span>`}</td>
        </tr>`).join("");
      body = `
        <section class="summary-grid" aria-label="Expense summary">
          ${kpiCard({ tone: "orange", iconName: "banknote", label: "Approved expenses", value: money(sum(approved, (item) => item.amount), true), meta: `<span><strong>${approved.length}</strong> entries</span>` })}
          ${kpiCard({ tone: "violet", iconName: "clock", label: "Pending approval", value: String(pending.length), meta: `<span><strong>${money(sum(pending, (item) => item.amount), true)}</strong> on hold</span>` })}
          ${kpiCard({ tone: "blue", iconName: "receipt", label: "Total records", value: String(expenses.length), meta: `<span>${expenses.filter((item) => item.status === "Rejected").length} rejected</span>` })}
          ${kpiCard({ tone: "green", iconName: "check-circle", label: "Approval rate", value: `${pct(approved.length, Math.max(1, expenses.length - pending.length))}%`, meta: `<span>Of reviewed expenses</span>` })}
        </section>
        <div class="toolbar">
          <div class="toolbar-group">
            ${searchBox("expenseSearch", "#expensesTable", "Search expenses or vendors...")}
            <div class="filter-row">
              <select class="field-select" data-table-select="#expensesTable" aria-label="Filter expenses by category">
                <option value="">All categories</option>${CATEGORIES.map((category) => `<option value="${esc(category)}">${esc(category)}</option>`).join("")}
              </select>
            </div>
          </div>
          <span class="toolbar-count">${expenses.length} expense${expenses.length === 1 ? "" : "s"} in view</span>
        </div>
        <article class="card table-card">
          <div class="table-wrap">
            <table class="data-table" id="expensesTable" data-filterable>
              <thead><tr><th>Expense</th><th>Project</th><th>Category</th><th>Date</th><th class="num">Amount</th><th>Status</th><th class="num">Action</th></tr></thead>
              <tbody>${rows}${tableEmptyRow(7)}</tbody>
            </table>
          </div>
        </article>`;
    }

    if (tab === "reports") {
      const approved = approvedExpenses(expenses);
      const totalBudget = sum(projects, (project) => project.budget);
      const totalSpent = sum(approved, (expense) => expense.amount);
      const rows = projects.map((project) => {
        const spent = projectSpend(project.id, expenses);
        const util = pct(spent, project.budget);
        return `
          <tr>
            <td><span class="cell-main">${esc(project.name)}</span><span class="cell-sub">${esc(project.code)}</span></td>
            <td class="num">${money(project.budget)}</td>
            <td class="num">${money(spent)}</td>
            <td class="num">${money(Math.max(0, project.budget - spent))}</td>
            <td><div style="min-width:130px"><div class="project-progress-head"><span>${util}%</span><span>${util > 90 ? "Tight" : util > 75 ? "Watch" : "Healthy"}</span></div>${progressHtml(util)}</div></td>
          </tr>`;
      }).join("");
      const categories = categoryTotals(expenses).map((item) => ({ ...item, share: pct(item.value, totalSpent) }));
      body = `
        <section class="summary-grid" aria-label="Financial summary">
          ${kpiCard({ tone: "blue", iconName: "wallet", label: "Total budget", value: money(totalBudget, true), meta: `<span><strong>${projects.length}</strong> projects</span>` })}
          ${kpiCard({ tone: "orange", iconName: "banknote", label: "Approved spend", value: money(totalSpent, true), meta: `<span><strong>${pct(totalSpent, totalBudget)}%</strong> utilized</span>`, progress: pct(totalSpent, totalBudget) })}
          ${kpiCard({ tone: "green", iconName: "layers", label: "Remaining budget", value: money(Math.max(0, totalBudget - totalSpent), true), meta: `<span>Unallocated spending capacity</span>` })}
          ${kpiCard({ tone: "violet", iconName: "receipt", label: "Approved entries", value: String(approved.length), meta: `<span>Across ${categories.length} categories</span>` })}
        </section>
        <section class="split-grid">
          <article class="card card-pad">
            <div class="card-head"><div><h2 class="card-title">Budget utilization</h2><p class="card-sub">Budget and approved spend by project.</p></div></div>
            ${barsHtml(projects, expenses)}
          </article>
          <article class="card card-pad">
            <div class="card-head"><div><h2 class="card-title">Cost mix</h2><p class="card-sub">Approved expenses grouped by category.</p></div></div>
            ${donutHtml(expenses)}
          </article>
        </section>
        <article class="card card-pad table-card mt-18">
          <div class="card-head"><div><h2 class="card-title">Project financial summary</h2><p class="card-sub">All values reflect approved expenses only.</p></div></div>
          <div class="table-wrap">
            <table class="data-table">
              <thead><tr><th>Project</th><th class="num">Budget</th><th class="num">Approved spend</th><th class="num">Remaining</th><th>Utilization</th></tr></thead>
              <tbody>${rows || `<tr><td colspan="5"><div class="empty-state">No projects in view.</div></td></tr>`}</tbody>
            </table>
          </div>
        </article>`;
    }

    return `${pageHead(head)}${tabsHtml(BUDGET_TABS, `budget/${tab}`)}${body}`;
  }

  function shortProject(projectId) {
    const project = projectById(projectId);
    if (!project) return "—";
    const words = project.name.split(" ");
    return words.length > 3 ? words.slice(0, 3).join(" ") + "…" : project.name;
  }

  /* ---------- Procurement ---------- */
  function renderProcurement(route) {
    const tab = route.tab || "inventory";
    const data = scoped();
    const orders = data.orders();
    const inventory = data.inventory();
    const suppliers = data.suppliers();
    const movements = data.movements();
    const projects = state.projects;

    const headerMap = {
      inventory: { eyebrow: "Supply chain", title: "Inventory Masterlist", desc: "Monitor stock on hand, reorder levels and warehouse value across project sites.", actions: `<button class="btn btn-secondary" type="button" data-action="export" data-kind="inventory">${icon("download")}Export CSV</button>` },
      orders: { eyebrow: "Supply chain", title: "Purchase Orders", desc: "Create, approve and receive purchase orders for suppliers and project sites.", actions: `<button class="btn btn-primary" type="button" data-action="open-new-po">${icon("plus")}New purchase order</button>` },
      "stock-in": { eyebrow: "Supply chain", title: "Stock In", desc: "Receipts and inbound deliveries recorded against purchase orders and delivery receipts.", actions: "" },
      "stock-out": { eyebrow: "Supply chain", title: "Stock Out", desc: "Material issuances released to project sites and tracked by requisition reference.", actions: "" },
      suppliers: { eyebrow: "Supply chain", title: "Suppliers", desc: "Approved vendors, specialist categories and performance ratings.", actions: "" },
      reports: { eyebrow: "Supply chain", title: "Procurement Reports", desc: "Open purchase order exposure, supplier activity and stock risk in one view.", actions: `<button class="btn btn-secondary" type="button" data-action="open-report" data-report="procurement">${icon("file-text")}Generate report</button><button class="btn btn-primary" type="button" data-action="export" data-kind="orders">${icon("download")}Export POs</button>` }
    };
    const head = headerMap[tab] || headerMap.inventory;
    let body = "";

    if (tab === "inventory") {
      const totalValue = sum(inventory, (item) => item.stock * item.unitCost);
      const low = inventory.filter((item) => item.stock > 0 && item.stock <= item.reorder);
      const out = inventory.filter((item) => item.stock <= 0);
      const rows = inventory.map((item) => {
        const st = stockState(item);
        const maxLevel = Math.max(item.reorder * 2, item.stock, 1);
        const width = Math.min(100, Math.round(item.stock / maxLevel * 100));
        const color = st.tone === "danger" ? "#dc2626" : st.tone === "warn" ? "#e9922c" : "#15803d";
        return `
          <tr data-row data-filter="${esc(st.label)}">
            <td><span class="cell-main">${esc(item.name)}</span><span class="cell-sub">${esc(item.sku)} · ${esc(item.location)}</span></td>
            <td>${esc(item.category)}</td>
            <td>${esc(shortProject(item.projectId) || "Shared")}</td>
            <td>
              <span class="cell-main">${item.stock.toLocaleString("en-PH")} ${esc(item.unit)}</span>
              <div style="min-width:120px;margin-top:6px">${progressHtml(width, "sm", st.tone === "danger" ? "" : "")}</div>
              <span class="cell-sub">Reorder at ${item.reorder} ${esc(item.unit)}</span>
            </td>
            <td class="num">${money(item.unitCost)}</td>
            <td class="num"><strong>${money(item.stock * item.unitCost, true)}</strong></td>
            <td><span class="badge badge-${st.tone}">${esc(st.label)}</span></td>
          </tr>`;
      }).join("");
      body = `
        <section class="summary-grid" aria-label="Inventory summary">
          ${kpiCard({ tone: "blue", iconName: "boxes", label: "Tracked SKUs", value: String(inventory.length), meta: `<span>${new Set(inventory.map((item) => item.category)).size} categories</span>` })}
          ${kpiCard({ tone: "orange", iconName: "wallet", label: "Stock value", value: money(totalValue, true), meta: `<span>At current unit cost</span>` })}
          ${kpiCard({ tone: "violet", iconName: "alert-triangle", label: "Low stock", value: String(low.length), meta: `<span>At or below reorder level</span>` })}
          ${kpiCard({ tone: "red", iconName: "package", label: "Out of stock", value: String(out.length), meta: `<span>Needs replenishment</span>` })}
        </section>
        <div class="toolbar">
          <div class="toolbar-group">
            ${searchBox("inventorySearch", "#inventoryTable", "Search items or SKUs...")}
            <div class="filter-row">
              <select class="field-select" data-table-select="#inventoryTable" aria-label="Filter inventory by stock status">
                <option value="">All stock levels</option><option value="In stock">In stock</option><option value="Low stock">Low stock</option><option value="Out of stock">Out of stock</option>
              </select>
            </div>
          </div>
          <span class="toolbar-count">${inventory.length} item${inventory.length === 1 ? "" : "s"} in view</span>
        </div>
        <article class="card table-card">
          <div class="table-wrap">
            <table class="data-table" id="inventoryTable" data-filterable>
              <thead><tr><th>Item</th><th>Category</th><th>Project</th><th>Stock level</th><th class="num">Unit cost</th><th class="num">Stock value</th><th>Status</th></tr></thead>
              <tbody>${rows}${tableEmptyRow(7)}</tbody>
            </table>
          </div>
        </article>`;
    }

    if (tab === "orders") {
      const open = orders.filter((order) => !["Completed", "Cancelled"].includes(order.status));
      const pending = orders.filter((order) => order.status === "Pending");
      const transit = orders.filter((order) => order.status === "In Transit");
      const rows = [...orders].sort((a, b) => String(b.orderDate).localeCompare(String(a.orderDate))).map((order) => {
        let action = `<span class="muted">—</span>`;
        if (order.status === "Pending") action = `<button class="btn btn-secondary btn-sm" type="button" data-action="approve-po" data-id="${esc(order.id)}">${icon("check-circle")}Approve</button>`;
        else if (order.status === "In Transit") action = `<button class="btn btn-secondary btn-sm" type="button" data-action="receive-po" data-id="${esc(order.id)}">${icon("package")}Receive</button>`;
        return `
          <tr data-row data-filter="${esc(order.status)}">
            <td><span class="cell-main">${esc(order.poNumber)}</span><span class="cell-sub">${esc(order.description)} · ${order.items} line${order.items === 1 ? "" : "s"}</span></td>
            <td>${esc(order.supplier)}</td>
            <td>${esc(shortProject(order.projectId))}</td>
            <td class="nowrap">${fmtDate(order.expected)}</td>
            <td class="num"><strong>${money(order.amount)}</strong></td>
            <td>${badge(order.status)}</td>
            <td class="num">${action}</td>
          </tr>`;
      }).join("");
      body = `
        <section class="summary-grid" aria-label="Purchase order summary">
          ${kpiCard({ tone: "blue", iconName: "truck", label: "Open purchase orders", value: String(open.length), meta: `<span>Not yet completed</span>` })}
          ${kpiCard({ tone: "orange", iconName: "clock", label: "Awaiting approval", value: String(pending.length), meta: `<span><strong>${money(sum(pending, (item) => item.amount), true)}</strong> pending</span>` })}
          ${kpiCard({ tone: "violet", iconName: "package", label: "In transit", value: String(transit.length), meta: `<span>Awaiting delivery</span>` })}
          ${kpiCard({ tone: "green", iconName: "banknote", label: "Open PO value", value: money(sum(open, (item) => item.amount), true), meta: `<span>Across ${open.length} order${open.length === 1 ? "" : "s"}</span>` })}
        </section>
        <div class="toolbar">
          <div class="toolbar-group">
            ${searchBox("orderSearch", "#ordersTable", "Search orders...")}
            <div class="filter-row">
              <select class="field-select" data-table-select="#ordersTable" aria-label="Filter purchase orders by status">
                <option value="">All statuses</option><option value="Pending">Pending</option><option value="Approved">Approved</option><option value="In Transit">In Transit</option><option value="Completed">Completed</option>
              </select>
            </div>
          </div>
          <span class="toolbar-count">${orders.length} order${orders.length === 1 ? "" : "s"} in view</span>
        </div>
        <article class="card table-card">
          <div class="table-wrap">
            <table class="data-table" id="ordersTable" data-filterable>
              <thead><tr><th>Purchase order</th><th>Supplier</th><th>Project</th><th>Expected</th><th class="num">Amount</th><th>Status</th><th class="num">Action</th></tr></thead>
              <tbody>${rows}${tableEmptyRow(7)}</tbody>
            </table>
          </div>
        </article>`;
    }

    if (tab === "stock-in" || tab === "stock-out") {
      const isIn = tab === "stock-in";
      const type = isIn ? "In" : "Out";
      const list = movements.filter((movement) => movement.type === type).sort((a, b) => String(b.date).localeCompare(String(a.date)));
      const totalQty = sum(list, (movement) => movement.quantity);
      const rows = list.map((movement) => `
        <tr data-row>
          <td><span class="cell-main">${esc(movement.item)}</span><span class="cell-sub">${esc(movement.ref)}</span></td>
          <td>${esc(shortProject(movement.projectId))}</td>
          <td class="num"><strong>${isIn ? "+" : "−"}${movement.quantity.toLocaleString("en-PH")} ${esc(movement.unit)}</strong></td>
          <td><span class="badge badge-${isIn ? "success" : "orange"} no-dot">${esc(movement.source)}</span></td>
          <td class="nowrap">${fmtDate(movement.date)}</td>
        </tr>`).join("");
      body = `
        <section class="summary-grid cols-3" aria-label="Stock movement summary">
          ${kpiCard({ tone: isIn ? "green" : "orange", iconName: isIn ? "download" : "truck", label: isIn ? "Inbound movements" : "Outbound issuances", value: String(list.length), meta: `<span>${isIn ? "Receipts and deliveries" : "Released to project sites"}</span>` })}
          ${kpiCard({ tone: "blue", iconName: "boxes", label: "Total quantity moved", value: totalQty.toLocaleString("en-PH"), meta: `<span>Across all movement units</span>` })}
          ${kpiCard({ tone: "violet", iconName: "calendar", label: "Latest movement", value: list.length ? fmtDate(list[0].date) : "—", meta: `<span>${list.length ? list[0].ref : "No records"}</span>` })}
        </section>
        <div class="toolbar">
          <div class="toolbar-group">
            ${searchBox(isIn ? "stockInSearch" : "stockOutSearch", isIn ? "#stockInTable" : "#stockOutTable", isIn ? "Search receipts or items..." : "Search issuances or items...")}
          </div>
          <span class="toolbar-count">${list.length} movement${list.length === 1 ? "" : "s"} in view</span>
        </div>
        <article class="card table-card">
          <div class="table-wrap">
            <table class="data-table" id="${isIn ? "stockInTable" : "stockOutTable"}" data-filterable>
              <thead><tr><th>Item / Reference</th><th>Project</th><th class="num">Quantity</th><th>Document</th><th>Date</th></tr></thead>
              <tbody>${rows || `<tr><td colspan="5"><div class="empty-state">${icon("package")}<strong>No ${isIn ? "stock-in" : "stock-out"} records in this view</strong><p>Choose “All projects” or switch projects to see more movements.</p></div></td></tr>`}${tableEmptyRow(5)}</tbody>
            </table>
          </div>
        </article>`;
    }

    if (tab === "suppliers") {
      const accredited = suppliers.filter((supplier) => supplier.status === "Accredited").length;
      const categories = new Set(suppliers.map((supplier) => supplier.category)).size;
      const avgRating = suppliers.length ? (sum(suppliers, (supplier) => supplier.rating) / suppliers.length).toFixed(1) : "—";
      const rows = suppliers.map((supplier) => `
        <tr data-row data-filter="${esc(supplier.status)}">
          <td><span class="cell-main">${esc(supplier.name)}</span><span class="cell-sub">${esc(supplier.code)} · ${esc(supplier.category)}</span></td>
          <td><span class="cell-main">${esc(supplier.contact)}</span><span class="cell-sub">${esc(supplier.phone)}</span></td>
          <td><strong>${esc(supplier.rating.toFixed(1))}</strong> <span class="muted">/ 5.0</span></td>
          <td>${esc(supplier.projects)}</td>
          <td>${badge(supplier.status)}</td>
        </tr>`).join("");
      body = `
        <section class="summary-grid cols-3" aria-label="Supplier summary">
          ${kpiCard({ tone: "green", iconName: "user-check", label: "Accredited suppliers", value: String(accredited), meta: `<span>${suppliers.length - accredited} under review</span>` })}
          ${kpiCard({ tone: "blue", iconName: "layers", label: "Specialist categories", value: String(categories), meta: `<span>Active vendor types</span>` })}
          ${kpiCard({ tone: "orange", iconName: "check-circle", label: "Average rating", value: `${avgRating} / 5`, meta: `<span>Across ${suppliers.length} suppliers</span>` })}
        </section>
        <div class="toolbar">
          <div class="toolbar-group">
            ${searchBox("supplierSearch", "#suppliersTable", "Search suppliers...")}
            <div class="filter-row">
              <select class="field-select" data-table-select="#suppliersTable" aria-label="Filter suppliers by status">
                <option value="">All statuses</option><option value="Accredited">Accredited</option><option value="Under review">Under review</option>
              </select>
            </div>
          </div>
          <span class="toolbar-count">${suppliers.length} supplier${suppliers.length === 1 ? "" : "s"} in view</span>
        </div>
        <article class="card table-card">
          <div class="table-wrap">
            <table class="data-table" id="suppliersTable" data-filterable>
              <thead><tr><th>Supplier</th><th>Contact</th><th>Rating</th><th>Projects</th><th>Status</th></tr></thead>
              <tbody>${rows}${tableEmptyRow(5)}</tbody>
            </table>
          </div>
        </article>`;
    }

    if (tab === "reports") {
      const open = orders.filter((order) => !["Completed", "Cancelled"].includes(order.status));
      const pending = orders.filter((order) => order.status === "Pending");
      const transit = orders.filter((order) => order.status === "In Transit");
      const low = inventory.filter((item) => item.stock <= item.reorder);
      const statusCounts = ["Pending", "Approved", "In Transit", "Completed"].map((status) => ({ label: status, count: orders.filter((order) => order.status === status).length, fill: status === "Pending" ? "spend" : status === "In Transit" ? "blue" : status === "Completed" ? "green" : "budget" }));
      const supplierSpend = suppliers.map((supplier) => {
        const total = sum(orders.filter((order) => order.supplierId === supplier.id), (order) => order.amount);
        return { label: supplier.name, count: total, note: "committed" };
      }).filter((item) => item.count > 0).sort((a, b) => b.count - a.count);
      const watchRows = low.sort((a, b) => a.stock - b.stock).map((item) => {
        const st = stockState(item);
        return `<tr><td><span class="cell-main">${esc(item.name)}</span><span class="cell-sub">${esc(item.sku)} · ${esc(item.location)}</span></td><td class="num">${item.stock} ${esc(item.unit)}</td><td class="num">${item.reorder} ${esc(item.unit)}</td><td class="num">${esc(shortProject(item.projectId))}</td><td><span class="badge badge-${st.tone}">${esc(st.label)}</span></td></tr>`;
      }).join("");
      body = `
        <section class="summary-grid" aria-label="Procurement summary">
          ${kpiCard({ tone: "blue", iconName: "truck", label: "Open orders", value: String(open.length), meta: `<span><strong>${money(sum(open, (item) => item.amount), true)}</strong> committed</span>` })}
          ${kpiCard({ tone: "orange", iconName: "clock", label: "Pending approval", value: String(pending.length), meta: `<span>Needs a decision</span>` })}
          ${kpiCard({ tone: "violet", iconName: "package", label: "In transit", value: String(transit.length), meta: `<span>Expected deliveries</span>` })}
          ${kpiCard({ tone: "red", iconName: "alert-triangle", label: "Stock alerts", value: String(low.length), meta: `<span>Low or out of stock</span>` })}
        </section>
        <section class="split-grid">
          <article class="card card-pad">
            <div class="card-head"><div><h2 class="card-title">Purchase orders by status</h2><p class="card-sub">Workflow view of all purchase orders in scope.</p></div></div>
            ${countBarsHtml(statusCounts)}
          </article>
          <article class="card card-pad">
            <div class="card-head"><div><h2 class="card-title">Committed spend by supplier</h2><p class="card-sub">Total value of purchase orders per supplier.</p></div></div>
            ${supplierSpend.length ? countBarsHtml(supplierSpend, (value) => money(value, true)) : `<div class="empty-state">No supplier purchase orders in this view.</div>`}
          </article>
        </section>
        <article class="card card-pad table-card mt-18">
          <div class="card-head"><div><h2 class="card-title">Stock watchlist</h2><p class="card-sub">Items at or below their reorder level, lowest stock first.</p></div><a class="link" href="#/procurement/inventory">Inventory ${icon("arrow-up-right")}</a></div>
          <div class="table-wrap">
            <table class="data-table">
              <thead><tr><th>Item</th><th class="num">On hand</th><th class="num">Reorder level</th><th>Project</th><th>Status</th></tr></thead>
              <tbody>${watchRows || `<tr><td colspan="5"><div class="empty-state">${icon("check-circle")}<strong>Stock levels are healthy</strong><p>No items are at or below their reorder point.</p></div></td></tr>`}</tbody>
            </table>
          </div>
        </article>`;
    }

    return `${pageHead(head)}${tabsHtml(PROCUREMENT_TABS, `procurement/${tab}`)}${body}`;
  }

  /* ---------- Workforce ---------- */
  function renderWorkforce(route) {
    const tab = route.tab || "overview";
    const data = scoped();
    const employees = data.employees();
    const projects = data.projects();
    const allEmployeesInScope = employees;

    const attendanceCounts = { Present: 0, Late: 0, Absent: 0, "On leave": 0 };
    employees.forEach((employee) => {
      const status = state.attendance[employee.id] ? state.attendance[employee.id].status : "Absent";
      attendanceCounts[status] = (attendanceCounts[status] || 0) + 1;
    });
    const payrollRows = employees.map((employee) => ({ employee, ...payrollFor(employee), status: payrollStatus(employee.id) }));
    const totalGross = sum(payrollRows, (row) => row.gross);
    const totalDeductions = sum(payrollRows, (row) => row.deductions);
    const totalNet = sum(payrollRows, (row) => row.net);
    const pendingPayroll = payrollRows.filter((row) => row.status === "Pending");

    const headerMap = {
      overview: { eyebrow: "People operations", title: "Workforce Dashboard", desc: "A quick view of attendance, payroll readiness and team composition across project sites.", actions: `<a class="btn btn-secondary" href="#/workforce/attendance">${icon("clock")}Attendance</a><a class="btn btn-primary" href="#/workforce/payroll">${icon("banknote")}Payroll</a>` },
      employees: { eyebrow: "People operations", title: "Employee Management", desc: "Browse the demo workforce, roles, project assignments and daily rates.", actions: `<button class="btn btn-secondary" type="button" data-action="export" data-kind="employees">${icon("download")}Export CSV</button>` },
      assignments: { eyebrow: "People operations", title: "Workforce Assignments", desc: "See who is assigned to each project and the daily cost of each team.", actions: "" },
      attendance: { eyebrow: "People operations", title: "Attendance Tracker", desc: "Daily time-in and time-out records. Late or absent employees can be marked present in this demo.", actions: "" },
      payroll: { eyebrow: "People operations", title: "Payroll Management", desc: "Payroll register for the current cut-off with simplified Philippine government deductions.", actions: `<button class="btn btn-primary" type="button" data-action="run-payroll"${pendingPayroll.length ? "" : " disabled"}>${icon("check-circle")}${pendingPayroll.length ? "Process payroll" : "Payroll released"}</button>` },
      reports: { eyebrow: "People operations", title: "Workforce Reports", desc: "Payroll cost by project, attendance summary and printable workforce reporting.", actions: `<button class="btn btn-secondary" type="button" data-action="open-report" data-report="workforce">${icon("file-text")}Generate report</button><button class="btn btn-primary" type="button" data-action="export" data-kind="payroll">${icon("download")}Export payroll CSV</button>` }
    };
    const head = headerMap[tab] || headerMap.overview;
    let body = "";

    if (tab === "overview") {
      const present = attendanceCounts.Present;
      const presentRate = pct(present, Math.max(1, employees.length));
      const onLeave = employees.filter((employee) => employee.status === "On leave").length;
      const roles = new Map();
      employees.forEach((employee) => roles.set(employee.role, (roles.get(employee.role) || 0) + 1));
      const roleItems = Array.from(roles, ([label, count]) => ({ label, count })).sort((a, b) => b.count - a.count);
      const roleHtml = roleItems.length ? countBarsHtml(roleItems.map((item, index) => ({ ...item, fill: index === 0 ? "spend" : index === 1 ? "budget" : "blue" }))) : `<div class="empty-state">No employees in view.</div>`;
      const total = Math.max(1, employees.length);
      body = `
        <section class="summary-grid" aria-label="Workforce summary">
          ${kpiCard({ tone: "blue", iconName: "users", label: "Employees in view", value: String(employees.length), meta: `<span><strong>${onLeave}</strong> on leave</span>` })}
          ${kpiCard({ tone: "green", iconName: "user-check", label: "Present today", value: String(present), meta: `<span><strong>${presentRate}%</strong> attendance rate</span>`, progress: presentRate })}
          ${kpiCard({ tone: "orange", iconName: "banknote", label: "Net payroll", value: money(totalNet, true), meta: `<span>${PAYROLL_PERIOD}</span>` })}
          ${kpiCard({ tone: "violet", iconName: "clock", label: "Pending release", value: String(pendingPayroll.length), meta: `<span>${money(sum(pendingPayroll, (row) => row.net), true)} to release</span>` })}
        </section>
        <section class="split-grid">
          <article class="card card-pad">
            <div class="card-head"><div><h2 class="card-title">Today's attendance</h2><p class="card-sub">On-site status for the current workforce view.</p></div><a class="link" href="#/workforce/attendance">Attendance ${icon("arrow-up-right")}</a></div>
            <div class="snapshot-grid">
              <div class="snapshot-item"><strong>${attendanceCounts.Present}</strong><span>Present</span></div>
              <div class="snapshot-item"><strong>${attendanceCounts.Late}</strong><span>Late</span></div>
              <div class="snapshot-item"><strong>${attendanceCounts.Absent}</strong><span>Absent</span></div>
              <div class="snapshot-item"><strong>${attendanceCounts["On leave"]}</strong><span>On leave</span></div>
            </div>
            <div class="segmented-bar" aria-hidden="true">
              <span style="width:${attendanceCounts.Present / total * 100}%;background:#15803d"></span>
              <span style="width:${attendanceCounts.Late / total * 100}%;background:#e9922c"></span>
              <span style="width:${attendanceCounts.Absent / total * 100}%;background:#dc2626"></span>
              <span style="width:${attendanceCounts["On leave"] / total * 100}%;background:#94a3b8"></span>
            </div>
            <ul class="segmented-legend">
              <li><span class="legend-dot" style="--dot-color:#15803d"></span>Present</li>
              <li><span class="legend-dot" style="--dot-color:#e9922c"></span>Late</li>
              <li><span class="legend-dot" style="--dot-color:#dc2626"></span>Absent</li>
              <li><span class="legend-dot" style="--dot-color:#94a3b8"></span>On leave</li>
            </ul>
          </article>
          <article class="card card-pad">
            <div class="card-head"><div><h2 class="card-title">Team composition</h2><p class="card-sub">Employee count by role in the current view.</p></div><a class="link" href="#/workforce/employees">Employees ${icon("arrow-up-right")}</a></div>
            ${roleHtml}
          </article>
        </section>`;
    }

    if (tab === "employees") {
      const rows = employees.map((employee) => `
        <tr data-row data-filter="${esc(employee.status)}">
          <td><span class="cell-main">${esc(employee.name)}</span><span class="cell-sub">${esc(employee.id)}</span></td>
          <td>${esc(employee.role)}</td>
          <td>${esc(employee.projectId ? shortProject(employee.projectId) : "Shared services")}</td>
          <td class="num">${money(employee.dailyRate)}</td>
          <td>${badge(employee.status)}</td>
        </tr>`).join("");
      body = `
        <div class="toolbar">
          <div class="toolbar-group">
            ${searchBox("employeeSearch", "#employeesTable", "Search employees...")}
            <div class="filter-row">
              <select class="field-select" data-table-select="#employeesTable" aria-label="Filter employees by status">
                <option value="">All statuses</option><option value="Active">Active</option><option value="On leave">On leave</option>
              </select>
            </div>
          </div>
          <span class="toolbar-count">${employees.length} employee${employees.length === 1 ? "" : "s"} in view</span>
        </div>
        <article class="card table-card">
          <div class="table-wrap">
            <table class="data-table" id="employeesTable" data-filterable>
              <thead><tr><th>Employee</th><th>Role</th><th>Assignment</th><th class="num">Daily rate</th><th>Status</th></tr></thead>
              <tbody>${rows}${tableEmptyRow(5)}</tbody>
            </table>
          </div>
        </article>`;
    }

    if (tab === "assignments") {
      const groups = [];
      projects.forEach((project) => groups.push({ title: project.name, subtitle: `${project.code} · ${project.location}`, projectId: project.id }));
      if (!isScopeActive()) groups.push({ title: "Shared services", subtitle: "Company-wide support roles", projectId: "" });
      const cards = groups.map((group) => {
        const members = employees.filter((employee) => (employee.projectId || "") === group.projectId);
        const dailyCost = sum(members, (employee) => employee.dailyRate);
        const rows = members.map((employee) => `
          <tr>
            <td><span class="cell-main">${esc(employee.name)}</span><span class="cell-sub">${esc(employee.role)}</span></td>
            <td class="num">${money(employee.dailyRate)}</td>
            <td>${badge(employee.status)}</td>
          </tr>`).join("");
        return `
          <article class="card card-pad">
            <div class="card-head">
              <div><h3 class="card-title">${esc(group.title)}</h3><p class="card-sub">${esc(group.subtitle)}</p></div>
              <span class="badge badge-info no-dot">${members.length} assigned</span>
            </div>
            ${members.length ? `<div class="table-wrap"><table class="data-table"><thead><tr><th>Member</th><th class="num">Daily rate</th><th>Status</th></tr></thead><tbody>${rows}</tbody></table></div>` : `<div class="empty-state">${icon("users")}<strong>No team members assigned</strong><p>Assign employees to this project in the full system.</p></div>`}
            <div class="alert-item mt-12"><span class="alert-icon tone-orange">${icon("banknote")}</span><div class="alert-copy"><strong>Daily team cost</strong><p>${money(dailyCost)} per working day · ${members.length} team member${members.length === 1 ? "" : "s"}</p></div></div>
          </article>`;
      }).join("");
      body = `<section class="project-grid">${cards}</section>`;
    }

    if (tab === "attendance") {
      const rows = employees.map((employee) => {
        const record = state.attendance[employee.id] || { status: "Absent", timeIn: "—", timeOut: "—" };
        const canMark = ["Late", "Absent"].includes(record.status);
        return `
          <tr data-row data-filter="${esc(record.status)}">
            <td><span class="cell-main">${esc(employee.name)}</span><span class="cell-sub">${esc(employee.id)} · ${esc(employee.role)}</span></td>
            <td>${esc(employee.projectId ? shortProject(employee.projectId) : "Shared services")}</td>
            <td class="num">${esc(record.timeIn)}</td>
            <td class="num">${esc(record.timeOut)}</td>
            <td>${badge(record.status)}</td>
            <td class="num">${canMark ? `<button class="btn btn-secondary btn-sm" type="button" data-action="mark-present" data-id="${esc(employee.id)}">${icon("check-circle")}Mark present</button>` : `<span class="muted">—</span>`}</td>
          </tr>`;
      }).join("");
      body = `
        <section class="summary-grid" aria-label="Attendance summary">
          ${kpiCard({ tone: "green", iconName: "user-check", label: "Present", value: String(attendanceCounts.Present), meta: `<span><strong>${pct(attendanceCounts.Present, Math.max(1, employees.length))}%</strong> of workforce</span>` })}
          ${kpiCard({ tone: "orange", iconName: "clock", label: "Late", value: String(attendanceCounts.Late), meta: `<span>Reported after 08:00</span>` })}
          ${kpiCard({ tone: "red", iconName: "alert-triangle", label: "Absent", value: String(attendanceCounts.Absent), meta: `<span>No time record today</span>` })}
          ${kpiCard({ tone: "neutral", iconName: "calendar", label: "On leave", value: String(attendanceCounts["On leave"]), meta: `<span>Approved leave</span>` })}
        </section>
        <div class="toolbar">
          <div class="toolbar-group">
            ${searchBox("attendanceSearch", "#attendanceTable", "Search employees...")}
            <div class="filter-row">
              <select class="field-select" data-table-select="#attendanceTable" aria-label="Filter attendance by status">
                <option value="">All statuses</option><option value="Present">Present</option><option value="Late">Late</option><option value="Absent">Absent</option><option value="On leave">On leave</option>
              </select>
            </div>
          </div>
          <span class="toolbar-count">${employees.length} record${employees.length === 1 ? "" : "s"} in view</span>
        </div>
        <article class="card table-card">
          <div class="table-wrap">
            <table class="data-table" id="attendanceTable" data-filterable>
              <thead><tr><th>Employee</th><th>Assignment</th><th class="num">Time in</th><th class="num">Time out</th><th>Status</th><th class="num">Action</th></tr></thead>
              <tbody>${rows}${tableEmptyRow(6)}</tbody>
            </table>
          </div>
        </article>`;
    }

    if (tab === "payroll") {
      const rows = payrollRows.map((row) => `
        <tr data-row data-filter="${esc(row.status)}">
          <td><span class="cell-main">${esc(row.employee.name)}</span><span class="cell-sub">${esc(row.employee.id)} · ${esc(row.employee.role)}</span></td>
          <td>${esc(row.employee.projectId ? shortProject(row.employee.projectId) : "Shared services")}</td>
          <td class="num">${row.days}</td>
          <td class="num">${money(row.gross)}</td>
          <td class="num"><strong>${money(row.net)}</strong><span class="cell-sub">Deductions ${money(row.deductions)}</span></td>
          <td><span class="cell-sub" style="margin-top:0">SSS ${money(row.sss)} · PhilHealth ${money(row.philhealth)}<br>Pag-IBIG ${money(row.pagibig)} · Tax ${money(row.tax)}</span></td>
          <td>${badge(row.status, row.status === "Paid" ? "Paid" : "Pending")}</td>
        </tr>`).join("");
      body = `
        <section class="summary-grid" aria-label="Payroll summary">
          ${kpiCard({ tone: "blue", iconName: "users", label: "Employees in payroll", value: String(payrollRows.length), meta: `<span>${PAYROLL_PERIOD}</span>` })}
          ${kpiCard({ tone: "orange", iconName: "banknote", label: "Gross pay", value: money(totalGross, true), meta: `<span>Before statutory deductions</span>` })}
          ${kpiCard({ tone: "violet", iconName: "receipt", label: "Total deductions", value: money(totalDeductions, true), meta: `<span>SSS, PhilHealth, Pag-IBIG, tax</span>` })}
          ${kpiCard({ tone: "green", iconName: "check-circle", label: "Net payroll", value: money(totalNet, true), meta: `<span><strong>${pendingPayroll.length}</strong> pending release</span>` })}
        </section>
        <div class="toolbar">
          <div class="toolbar-group">
            ${searchBox("payrollSearch", "#payrollTable", "Search employees...")}
            <div class="filter-row">
              <select class="field-select" data-table-select="#payrollTable" aria-label="Filter payroll by status">
                <option value="">All statuses</option><option value="Pending">Pending</option><option value="Paid">Paid</option>
              </select>
            </div>
          </div>
          <span class="toolbar-count">${payrollRows.length} payslip${payrollRows.length === 1 ? "" : "s"} in view</span>
        </div>
        <article class="card table-card">
          <div class="table-wrap">
            <table class="data-table" id="payrollTable" data-filterable>
              <thead><tr><th>Employee</th><th>Assignment</th><th class="num">Days</th><th class="num">Gross</th><th class="num">Net pay</th><th>Deductions</th><th>Status</th></tr></thead>
              <tbody>${rows}${tableEmptyRow(7)}</tbody>
            </table>
          </div>
        </article>`;
    }

    if (tab === "reports") {
      const projectCost = projects.map((project) => ({
        label: project.name,
        count: sum(payrollRows.filter((row) => row.employee.projectId === project.id), (row) => row.net)
      })).filter((item) => item.count > 0);
      const statusItems = ["Present", "Late", "Absent", "On leave"].map((status, index) => ({
        label: status, count: attendanceCounts[status], fill: ["spend", "spend", "blue", "budget"][index]
      }));
      const uniqueRoles = new Set(employees.map((employee) => employee.role)).size;
      body = `
        <section class="summary-grid" aria-label="Workforce report summary">
          ${kpiCard({ tone: "blue", iconName: "users", label: "Headcount", value: String(employees.length), meta: `<span><strong>${uniqueRoles}</strong> distinct roles</span>` })}
          ${kpiCard({ tone: "green", iconName: "user-check", label: "Attendance rate", value: `${pct(attendanceCounts.Present, Math.max(1, employees.length))}%`, meta: `<span>${attendanceCounts.Present} present today</span>`, progress: pct(attendanceCounts.Present, Math.max(1, employees.length)) })}
          ${kpiCard({ tone: "orange", iconName: "banknote", label: "Gross payroll", value: money(totalGross, true), meta: `<span>${PAYROLL_PERIOD}</span>` })}
          ${kpiCard({ tone: "violet", iconName: "receipt", label: "Net payroll", value: money(totalNet, true), meta: `<span>${pendingPayroll.length} pending · ${payrollRows.length - pendingPayroll.length} paid</span>` })}
        </section>
        <section class="split-grid">
          <article class="card card-pad">
            <div class="card-head"><div><h2 class="card-title">Net payroll by project</h2><p class="card-sub">Take-home pay allocated to each project team.</p></div></div>
            ${projectCost.length ? countBarsHtml(projectCost.map((item, index) => ({ ...item, note: undefined, fill: index === 0 ? "spend" : index === 1 ? "budget" : "blue" })), (value) => money(value, true)) : `<div class="empty-state">No payroll cost in this view.</div>`}
          </article>
          <article class="card card-pad">
            <div class="card-head"><div><h2 class="card-title">Attendance summary</h2><p class="card-sub">Daily status distribution for the current workforce view.</p></div></div>
            ${countBarsHtml(statusItems)}
          </article>
        </section>`;
    }

    return `${pageHead(head)}${tabsHtml(WORKFORCE_TABS, `workforce/${tab}`)}${body}`;
  }

  /* ---------- Reports center ---------- */
  function renderReports() {
    const cards = [
      { type: "projects", iconName: "building-2", tone: "orange", title: "Project Status Report", desc: "Progress, schedule and budget overview for every project in the portfolio.", meta: "Portfolio-wide · Live data" },
      { type: "budget", iconName: "wallet", tone: "blue", title: "Budget Utilization Report", desc: "Compare approved budgets with actual spending across projects and cost categories.", meta: "Finance · Real-time data" },
      { type: "procurement", iconName: "package", tone: "green", title: "Procurement Summary", desc: "Open purchase orders, supplier commitments and inventory items below reorder level.", meta: "Supply chain · Live data" },
      { type: "workforce", iconName: "users", tone: "violet", title: "Workforce & Payroll Summary", desc: "Headcount, attendance and payroll register for the current cut-off period.", meta: `HR · ${PAYROLL_PERIOD}` }
    ].map((card) => `
      <article class="report-card">
        <div class="report-card-top">
          <span class="report-icon tone-${card.tone}">${icon(card.iconName)}</span>
          <h3>${esc(card.title)}</h3>
        </div>
        <p>${esc(card.desc)}</p>
        <div class="report-card-foot">
          <span class="report-card-meta">${esc(card.meta)}</span>
          <button class="btn btn-secondary btn-sm" type="button" data-action="open-report" data-report="${card.type}">${icon("file-text")}Generate report</button>
        </div>
      </article>`).join("");

    return `
      ${pageHead({
        eyebrow: "Insights",
        title: "Reports Center",
        desc: "Generate printable reports from the current demo data and export the underlying rows as CSV.",
        actions: `<a class="btn btn-secondary" href="#/audit">${icon("shield")}View audit logs</a>`
      })}
      <section class="report-grid" aria-label="Available reports">${cards}</section>
      <article class="card card-pad mt-18">
        <div class="card-head"><div><h2 class="card-title">About this demo</h2><p class="card-sub">A front-end preview of the ICMIS product experience.</p></div></div>
        <div class="summary-grid cols-3 mb-0">
          <div class="scope-chip" style="align-items:flex-start;border-radius:12px;padding:12px;background:#f8fafc;border-color:var(--line);color:var(--text-soft);max-width:none">${icon("database")}<span><strong style="display:block;color:var(--text);margin-bottom:2px">Client-side sample data</strong><span style="font-weight:500;line-height:1.55">Every action updates this browser only. Reset the demo at any time from the top bar.</span></span></div>
          <div class="scope-chip" style="align-items:flex-start;border-radius:12px;padding:12px;background:#f8fafc;border-color:var(--line);color:var(--text-soft);max-width:none">${icon("layers")}<span><strong style="display:block;color:var(--text);margin-bottom:2px">Full source preserved</strong><span style="font-weight:500;line-height:1.55">The PHP 8 microservices, PostgreSQL schema and Docker setup remain in the repository.</span></span></div>
          <div class="scope-chip" style="align-items:flex-start;border-radius:12px;padding:12px;background:#f8fafc;border-color:var(--line);color:var(--text-soft);max-width:none">${icon("external-link")}<span><strong style="display:block;color:var(--text);margin-bottom:2px">Explore the code</strong><span style="font-weight:500;line-height:1.55"><a class="link" href="https://github.com/jegs-sildora/Integrated-Construction-Management-Information-System" target="_blank" rel="noopener noreferrer">Open the GitHub repository ↗</a></span></span></div>
        </div>
      </article>`;
  }

  /* ---------- Audit logs ---------- */
  function renderAudit() {
    const logs = [...state.auditLogs].sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));
    const rows = logs.map((log) => `
      <tr data-row>
        <td class="nowrap"><span class="cell-sub" style="margin-top:0">${esc(fmtDateTime(log.timestamp))}</span></td>
        <td>${esc(log.actor)}</td>
        <td>${auditBadge(log.action)}</td>
        <td>${esc(log.detail)}</td>
      </tr>`).join("");
    return `
      ${pageHead({
        eyebrow: "Governance",
        title: "Audit Logs",
        desc: "A running trail of approvals, new records, stock receipts and other sensitive demo actions.",
        actions: `<button class="btn btn-secondary" type="button" data-action="export" data-kind="audit">${icon("download")}Export CSV</button>`
      })}
      <div class="toolbar">
        <div class="toolbar-group">
          ${searchBox("auditSearch", "#auditTable", "Search audit logs...")}
        </div>
        <span class="toolbar-count">${logs.length} log entr${logs.length === 1 ? "y" : "ies"}</span>
      </div>
      <article class="card table-card">
        <div class="table-wrap">
          <table class="data-table" id="auditTable" data-filterable>
            <thead><tr><th>Timestamp</th><th>Actor</th><th>Action</th><th>Details</th></tr></thead>
            <tbody>${rows || `<tr><td colspan="4"><div class="empty-state">No audit entries yet.</div></td></tr>`}${tableEmptyRow(4)}</tbody>
          </table>
        </div>
      </article>`;
  }

  /* ---------- Modal system ---------- */
  function openModal(options) {
    ui.lastFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    els.modalRoot.innerHTML = `
      <div class="modal-backdrop" data-backdrop-close>
        <div class="modal-dialog ${options.size || ""}" role="dialog" aria-modal="true" aria-labelledby="modalTitle">
          <div class="modal-head">
            <div class="modal-head-copy">
              <h2 class="modal-title" id="modalTitle">${options.title}</h2>
              ${options.subtitle ? `<p class="modal-subtitle">${options.subtitle}</p>` : ""}
            </div>
            <button class="modal-close" type="button" aria-label="Close dialog" data-modal-close>${icon("x")}</button>
          </div>
          ${options.body || ""}
          ${options.footer ? `<div class="modal-foot">${options.footer}</div>` : ""}
        </div>
      </div>`;
    document.body.classList.add("modal-open");
    requestAnimationFrame(() => {
      const focusTarget = els.modalRoot.querySelector(".modal-body input:not([type='hidden']):not([disabled]), .modal-body select:not([disabled]), .modal-body textarea:not([disabled]), .modal-close");
      if (focusTarget) focusTarget.focus();
    });
  }

  function closeModal(restoreFocus) {
    els.modalRoot.innerHTML = "";
    document.body.classList.remove("modal-open");
    ui.activeReport = null;
    const target = ui.lastFocus;
    ui.lastFocus = null;
    if (restoreFocus !== false && target && document.contains(target)) target.focus();
  }

  function openNewProjectModal() {
    const managers = Array.from(new Set(state.projects.map((project) => project.manager).filter((name) => name && name !== "Unassigned")));
    const start = localISODate();
    const targetDate = new Date();
    targetDate.setDate(targetDate.getDate() + 180);
    const target = localISODate(targetDate);
    openModal({
      title: "New project",
      subtitle: "Add a project to the demo workspace. It starts in Planning with a single phase.",
      body: `
        <form class="modal-form" id="projectForm" novalidate>
          <div class="modal-body">
            <p class="form-error" role="alert"></p>
            <div class="form-grid">
              <div class="field full"><label for="projectName">Project name <span class="req">*</span></label><input class="field-input" id="projectName" name="name" type="text" placeholder="e.g. Mandalagan Logistics Hub" required maxlength="90"></div>
              <div class="field"><label for="projectClient">Client <span class="req">*</span></label><input class="field-input" id="projectClient" name="client" type="text" placeholder="Client or owner" required maxlength="70"></div>
              <div class="field"><label for="projectLocation">Location <span class="req">*</span></label><input class="field-input" id="projectLocation" name="location" type="text" placeholder="City / site" required maxlength="60"></div>
              <div class="field"><label for="projectBudget">Approved budget (₱) <span class="req">*</span></label><input class="field-input" id="projectBudget" name="budget" type="number" min="1" step="1000" placeholder="25000000" required></div>
              <div class="field"><label for="projectManager">Project manager</label><select class="field-select" id="projectManager" name="manager">${managers.map((name) => `<option value="${esc(name)}">${esc(name)}</option>`).join("")}<option value="Unassigned">Unassigned</option></select></div>
              <div class="field"><label for="projectStart">Start date <span class="req">*</span></label><input class="field-input" id="projectStart" name="start" type="date" value="${start}" required></div>
              <div class="field"><label for="projectTarget">Target completion <span class="req">*</span></label><input class="field-input" id="projectTarget" name="target" type="date" value="${target}" required></div>
            </div>
          </div>
          <div class="modal-foot">
            <button class="btn btn-ghost" type="button" data-modal-close>Cancel</button>
            <button class="btn btn-primary" type="submit">${icon("plus")}Create project</button>
          </div>
        </form>`
    });
  }

  function openNewExpenseModal(projectId) {
    const defaults = projectId && projectById(projectId) ? projectId : (isScopeActive() ? ui.selectedProject : (state.projects[0] ? state.projects[0].id : ""));
    openModal({
      title: "Record an expense",
      subtitle: "New expenses are saved as pending until you approve them from the Expense Tracker.",
      body: `
        <form class="modal-form" id="expenseForm" novalidate>
          <div class="modal-body">
            <p class="form-error" role="alert"></p>
            <div class="form-grid">
              <div class="field"><label for="expenseProject">Project <span class="req">*</span></label><select class="field-select" id="expenseProject" name="projectId" required>${state.projects.map((project) => `<option value="${esc(project.id)}"${project.id === defaults ? " selected" : ""}>${esc(project.name)}</option>`).join("")}</select></div>
              <div class="field"><label for="expenseCategory">Category <span class="req">*</span></label><select class="field-select" id="expenseCategory" name="category">${CATEGORIES.map((category) => `<option value="${esc(category)}">${esc(category)}</option>`).join("")}</select></div>
              <div class="field"><label for="expenseAmount">Amount (₱) <span class="req">*</span></label><input class="field-input" id="expenseAmount" name="amount" type="number" min="1" step="1" placeholder="125000" required></div>
              <div class="field"><label for="expenseDate">Expense date <span class="req">*</span></label><input class="field-input" id="expenseDate" name="date" type="date" value="${localISODate()}" required></div>
              <div class="field full"><label for="expenseDescription">Description <span class="req">*</span></label><input class="field-input" id="expenseDescription" name="description" type="text" placeholder="e.g. Rebar delivery — partial shipment" required maxlength="120"></div>
              <div class="field full"><label for="expenseVendor">Vendor / payee</label><input class="field-input" id="expenseVendor" name="vendor" type="text" placeholder="Supplier or payee" maxlength="70"></div>
            </div>
          </div>
          <div class="modal-foot">
            <button class="btn btn-ghost" type="button" data-modal-close>Cancel</button>
            <button class="btn btn-primary" type="submit">${icon("receipt")}Save expense</button>
          </div>
        </form>`
    });
  }

  function openNewPoModal() {
    if (!state.suppliers.length || !state.projects.length) return;
    const defaultProject = isScopeActive() ? ui.selectedProject : state.projects[0].id;
    const expected = new Date();
    expected.setDate(expected.getDate() + 12);
    openModal({
      title: "New purchase order",
      subtitle: "The order starts as pending. Approve it from the Purchase Orders table.",
      body: `
        <form class="modal-form" id="poForm" novalidate>
          <div class="modal-body">
            <p class="form-error" role="alert"></p>
            <div class="form-grid">
              <div class="field full"><label for="poSupplier">Supplier <span class="req">*</span></label><select class="field-select" id="poSupplier" name="supplierId" required>${state.suppliers.map((supplier) => `<option value="${esc(supplier.id)}">${esc(supplier.name)} — ${esc(supplier.category)}</option>`).join("")}</select></div>
              <div class="field"><label for="poProject">Project <span class="req">*</span></label><select class="field-select" id="poProject" name="projectId" required>${state.projects.map((project) => `<option value="${esc(project.id)}"${project.id === defaultProject ? " selected" : ""}>${esc(project.name)}</option>`).join("")}</select></div>
              <div class="field"><label for="poAmount">Amount (₱) <span class="req">*</span></label><input class="field-input" id="poAmount" name="amount" type="number" min="1" step="1" placeholder="450000" required></div>
              <div class="field"><label for="poExpected">Expected delivery <span class="req">*</span></label><input class="field-input" id="poExpected" name="expected" type="date" value="${localISODate(expected)}" required></div>
              <div class="field full"><label for="poDescription">Order description <span class="req">*</span></label><input class="field-input" id="poDescription" name="description" type="text" placeholder="e.g. Structural steel delivery — phase 2" required maxlength="120"></div>
            </div>
          </div>
          <div class="modal-foot">
            <button class="btn btn-ghost" type="button" data-modal-close>Cancel</button>
            <button class="btn btn-primary" type="submit">${icon("plus")}Create purchase order</button>
          </div>
        </form>`
    });
  }

  function showFormError(form, message) {
    const error = form.querySelector(".form-error");
    if (!error) return;
    error.textContent = message;
    error.classList.add("show");
  }

  /* ---------- Mutations & actions ---------- */
  function approveProposal(id) {
    const proposal = state.proposals.find((item) => item.id === id);
    if (!proposal || proposal.status !== "Pending") return;
    proposal.status = "Approved";
    addLog("Proposal approved", `${proposal.code} • ${proposal.phase} • ${money(proposal.amount)}`);
    saveState();
    render();
    toast(`${proposal.code} approved.`);
  }

  function approveExpense(id) {
    const expense = state.expenses.find((item) => item.id === id);
    if (!expense || expense.status !== "Pending") return;
    expense.status = "Approved";
    addLog("Expense approved", `${expense.code} • ${expense.description} • ${money(expense.amount)}`);
    saveState();
    render();
    toast(`${expense.code} approved and added to project spend.`);
  }

  function approvePo(id) {
    const order = state.purchaseOrders.find((item) => item.id === id);
    if (!order || order.status !== "Pending") return;
    order.status = "Approved";
    addLog("Purchase order approved", `${order.poNumber} • ${order.supplier} • ${money(order.amount)}`);
    saveState();
    render();
    toast(`${order.poNumber} approved.`);
  }

  function receivePo(id) {
    const order = state.purchaseOrders.find((item) => item.id === id);
    if (!order || order.status !== "In Transit") return;
    order.status = "Completed";
    const year = new Date().getFullYear();
    state.stockMovements.unshift({
      id: "m" + Date.now(), ref: nextCode(state.stockMovements, "ref", `SM-${year}-`, 3), type: "In",
      item: `PO receipt — ${order.description}`, quantity: 1, unit: "lot", projectId: order.projectId,
      date: localISODate(), source: order.poNumber
    });
    addLog("Goods received", `${order.poNumber} • ${order.supplier} • ${money(order.amount)}`);
    saveState();
    render();
    toast(`${order.poNumber} received and stock receipt logged.`);
  }

  function markPresent(employeeId) {
    const employee = state.employees.find((item) => item.id === employeeId);
    if (!employee) return;
    state.attendance[employeeId] = { status: "Present", timeIn: timeNow(), timeOut: "—" };
    addLog("Attendance updated", `${employee.name} marked present`);
    saveState();
    render();
    toast(`${employee.name} marked present.`);
  }

  function runPayroll() {
    const targets = scoped().employees().filter((employee) => payrollStatus(employee.id) === "Pending");
    if (!targets.length) {
      toast("No pending payroll in this view.", "warn");
      return;
    }
    const net = sum(targets, (employee) => payrollFor(employee).net);
    targets.forEach((employee) => { state.payrollStatus[employee.id] = "Paid"; });
    addLog("Payroll released", `${targets.length} employees • ${PAYROLL_PERIOD} • Net ${money(net)}`);
    saveState();
    render();
    toast(`Payroll released for ${targets.length} employee${targets.length === 1 ? "" : "s"}.`);
  }

  function handleProjectForm(form) {
    const fd = new FormData(form);
    const name = String(fd.get("name") || "").trim();
    const client = String(fd.get("client") || "").trim();
    const location = String(fd.get("location") || "").trim();
    const budget = Number(fd.get("budget"));
    const start = String(fd.get("start") || "");
    const target = String(fd.get("target") || "");
    const manager = String(fd.get("manager") || "Unassigned");
    if (!name || !client || !location || !start || !target || !(budget > 0)) {
      showFormError(form, "Please complete all required fields with a valid budget.");
      return;
    }
    if (new Date(target + "T00:00:00") <= new Date(start + "T00:00:00")) {
      showFormError(form, "Target completion must be after the start date.");
      return;
    }
    const year = new Date().getFullYear();
    const project = {
      id: "p" + Date.now(), code: nextCode(state.projects, "code", `ICM-${year}-`, 3), name, client, location,
      status: "Planning", progress: 0, budget, start, target, manager, team: 0,
      phases: [{ name: "Planning & Mobilization", progress: 0, start, end: target }]
    };
    state.projects.unshift(project);
    addLog("Project created", `${project.code} • ${project.name} • Budget ${money(project.budget)}`);
    saveState();
    closeModal(false);
    ui.selectedProject = "all";
    renderProjectOptions();
    render();
    toast(`${project.code} created.`);
  }

  function handleExpenseForm(form) {
    const fd = new FormData(form);
    const projectId = String(fd.get("projectId") || "");
    const project = projectById(projectId);
    const category = String(fd.get("category") || CATEGORIES[0]);
    const amount = Number(fd.get("amount"));
    const date = String(fd.get("date") || localISODate());
    const description = String(fd.get("description") || "").trim();
    const vendor = String(fd.get("vendor") || "").trim() || "Unspecified vendor";
    if (!project || !description || !(amount > 0)) {
      showFormError(form, "Choose a project, add a description and enter an amount greater than zero.");
      return;
    }
    const year = new Date().getFullYear();
    const expense = {
      id: "e" + Date.now(), code: nextCode(state.expenses, "code", `EXP-${year}-`, 3), projectId, category,
      description, vendor, amount, status: "Pending", date
    };
    state.expenses.unshift(expense);
    addLog("Expense recorded", `${expense.code} • ${expense.description} • ${money(expense.amount)}`);
    saveState();
    closeModal(false);
    render();
    toast(`${expense.code} saved as pending approval.`);
  }

  function handlePoForm(form) {
    const fd = new FormData(form);
    const supplier = state.suppliers.find((item) => item.id === String(fd.get("supplierId") || ""));
    const project = projectById(String(fd.get("projectId") || ""));
    const amount = Number(fd.get("amount"));
    const expected = String(fd.get("expected") || "");
    const description = String(fd.get("description") || "").trim();
    if (!supplier || !project || !description || !expected || !(amount > 0)) {
      showFormError(form, "Complete the supplier, project, description, amount and expected delivery date.");
      return;
    }
    const year = new Date().getFullYear();
    const order = {
      id: "po" + Date.now(), poNumber: nextCode(state.purchaseOrders, "poNumber", `PO-${year}-`, 3), supplierId: supplier.id,
      supplier: supplier.name, projectId: project.id, description, items: 1, amount, status: "Pending",
      orderDate: localISODate(), expected
    };
    state.purchaseOrders.unshift(order);
    addLog("Purchase order created", `${order.poNumber} • ${order.supplier} • ${money(order.amount)}`);
    saveState();
    closeModal(false);
    render();
    toast(`${order.poNumber} created and awaiting approval.`);
  }

  function resetDemo() {
    if (!window.confirm("Reset all demo data to the original sample values? Your local changes will be removed.")) return;
    try { localStorage.removeItem(STORAGE_KEY); } catch (error) { /* ignore */ }
    state = clone(window.ICMIS_SEED);
    ui.selectedProject = "all";
    ui.activeReport = null;
    closeModal(false);
    renderProjectOptions();
    render();
    toast("Demo data has been reset.");
  }

  /* ---------- Export helpers ---------- */
  function downloadCsv(fileName, rows) {
    const csv = rows.map((row) => row.map((cell) => '"' + String(cell == null ? "" : cell).replace(/"/g, '""') + '"').join(",")).join("\r\n");
    const blob = new Blob(["\ufeff" + csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = fileName;
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1500);
  }

  function exportKind(kind) {
    const data = scoped();
    if (kind === "projects") {
      downloadCsv("icmis-projects.csv", [
        ["Code", "Project", "Client", "Location", "Status", "Progress (%)", "Budget (PHP)", "Approved Spend (PHP)", "Manager"],
        ...state.projects.map((project) => [project.code, project.name, project.client, project.location, project.status, project.progress, project.budget, projectSpend(project.id), project.manager])
      ]);
    } else if (kind === "proposals") {
      downloadCsv("icmis-budget-proposals.csv", [["Code", "Project", "Phase", "Amount (PHP)", "Status", "Date", "Requested By"], ...data.proposals().map((proposal) => [proposal.code, projectName(proposal.projectId), proposal.phase, proposal.amount, proposal.status, proposal.date, proposal.requestedBy])]);
    } else if (kind === "expenses") {
      downloadCsv("icmis-expenses.csv", [["Code", "Project", "Category", "Description", "Vendor", "Date", "Amount (PHP)", "Status"], ...data.expenses().map((expense) => [expense.code, projectName(expense.projectId), expense.category, expense.description, expense.vendor, expense.date, expense.amount, expense.status])]);
    } else if (kind === "budget") {
      const expenses = data.expenses();
      const projects = data.projects();
      const totalSpent = sum(approvedExpenses(expenses), (item) => item.amount);
      downloadCsv("icmis-budget-summary.csv", [
        ["Code", "Project", "Budget (PHP)", "Approved Spend (PHP)", "Remaining (PHP)", "Utilization (%)"],
        ...projects.map((project) => { const spent = projectSpend(project.id, expenses); return [project.code, project.name, project.budget, spent, Math.max(0, project.budget - spent), pct(spent, project.budget)]; }),
        ["", "Category", "Approved Spend (PHP)", "Share (%)", "", ""],
        ...categoryTotals(expenses).map((item) => ["", item.category, item.value, pct(item.value, totalSpent), "", ""])
      ]);
    } else if (kind === "inventory") {
      downloadCsv("icmis-inventory.csv", [["SKU", "Item", "Category", "Project", "Stock", "Unit", "Reorder Level", "Unit Cost (PHP)", "Stock Value (PHP)", "Status"], ...data.inventory().map((item) => [item.sku, item.name, item.category, projectName(item.projectId), item.stock, item.unit, item.reorder, item.unitCost, item.stock * item.unitCost, stockState(item).label])]);
    } else if (kind === "orders") {
      downloadCsv("icmis-purchase-orders.csv", [["PO Number", "Supplier", "Project", "Description", "Items", "Amount (PHP)", "Status", "Order Date", "Expected Delivery"], ...data.orders().map((order) => [order.poNumber, order.supplier, projectName(order.projectId), order.description, order.items, order.amount, order.status, order.orderDate, order.expected])]);
    } else if (kind === "employees") {
      downloadCsv("icmis-employees.csv", [["Employee ID", "Name", "Role", "Assignment", "Daily Rate (PHP)", "Status"], ...data.employees().map((employee) => [employee.id, employee.name, employee.role, employee.projectId ? projectName(employee.projectId) : "Shared services", employee.dailyRate, employee.status])]);
    } else if (kind === "payroll") {
      downloadCsv("icmis-payroll.csv", [["Employee ID", "Employee", "Role", "Assignment", "Period", "Days", "Gross (PHP)", "SSS", "PhilHealth", "Pag-IBIG", "Tax", "Deductions (PHP)", "Net Pay (PHP)", "Status"], ...data.employees().map((employee) => { const p = payrollFor(employee); return [employee.id, employee.name, employee.role, employee.projectId ? projectName(employee.projectId) : "Shared services", PAYROLL_PERIOD, p.days, p.gross, p.sss, p.philhealth, p.pagibig, p.tax, p.deductions, p.net, payrollStatus(employee.id)]; })]);
    } else if (kind === "audit") {
      downloadCsv("icmis-audit-logs.csv", [["Timestamp", "Actor", "Action", "Details"], ...state.auditLogs.map((log) => [log.timestamp, log.actor, log.action, log.detail])]);
    }
    toast("CSV export downloaded.");
  }

  /* ---------- Printable reports ---------- */
  function reportKpi(label, value) {
    return `<div class="report-kpi"><span>${esc(label)}</span><strong>${esc(value)}</strong></div>`;
  }

  function reportTable(headers, rows, numericIndexes) {
    const numeric = new Set(numericIndexes || []);
    return `<div class="report-table-wrap"><table class="report-table"><thead><tr>${headers.map((header, index) => `<th${numeric.has(index) ? ' class="num"' : ""}>${esc(header)}</th>`).join("")}</tr></thead><tbody>${rows.map((row) => `<tr>${row.map((cell, index) => `<td${numeric.has(index) ? ' class="num"' : ""}>${esc(cell)}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;
  }

  function reportShell(title, subtitle, kpis, sections) {
    return `
      <div class="report-sheet">
        <div class="report-head">
          <div class="report-brand"><img src="assets/logo.png" alt="" width="38" height="38"><div><strong>ICMIS</strong><span>RKJ Construction · Demo dataset</span></div></div>
          <div class="report-head-meta">Generated ${esc(fmtDateTime(new Date().toISOString()))}<br>Interactive preview · sample data</div>
        </div>
        <h2 class="report-title">${esc(title)}</h2>
        <p class="report-subtitle">${esc(subtitle)}</p>
        <div class="report-kpis">${kpis.join("")}</div>
        ${sections.join("")}
        <p class="report-note">This report was generated from the ICMIS interactive demo. Figures are sample values stored in the browser and do not represent live accounting records.</p>
      </div>`;
  }

  function buildReport(type) {
    const generated = fmtDateTime(new Date().toISOString());

    if (type === "projects") {
      const projects = [...state.projects].sort((a, b) => String(a.start).localeCompare(String(b.start)));
      const totalBudget = sum(projects, (project) => project.budget);
      const active = projects.filter((project) => project.status === "In Progress").length;
      const completed = projects.filter((project) => project.status === "Completed").length;
      const rows = projects.map((project) => {
        const spent = projectSpend(project.id);
        return [project.code, project.name, project.client, project.status, `${project.progress}%`, money(project.budget), money(spent), project.manager];
      });
      return {
        fileName: "icmis-project-status-report.csv",
        html: reportShell("Project Status Report", `Portfolio overview as of ${generated}`, [
          reportKpi("Total projects", String(projects.length)), reportKpi("In progress", String(active)), reportKpi("Completed", String(completed)), reportKpi("Portfolio budget", money(totalBudget, true))
        ], [
          `<div class="report-section"><h3>Project register</h3>${reportTable(["Code", "Project", "Client", "Status", "Progress", "Budget", "Approved spend", "Manager"], rows, [5, 6])}</div>`
        ]),
        csv: [["Code", "Project", "Client", "Status", "Progress (%)", "Budget (PHP)", "Approved Spend (PHP)", "Manager"], ...rows]
      };
    }

    if (type === "budget") {
      const expenses = state.expenses;
      const projects = state.projects;
      const approved = approvedExpenses(expenses);
      const totalBudget = sum(projects, (project) => project.budget);
      const totalSpent = sum(approved, (expense) => expense.amount);
      const rows = projects.map((project) => {
        const spent = projectSpend(project.id, expenses);
        return [project.code, project.name, money(project.budget), money(spent), money(Math.max(0, project.budget - spent)), `${pct(spent, project.budget)}%`];
      });
      const categoryRows = categoryTotals(expenses).map((item) => [item.category, money(item.value), `${pct(item.value, totalSpent)}%`]);
      return {
        fileName: "icmis-budget-utilization-report.csv",
        html: reportShell("Budget Utilization Report", `Approved budgets and actual spending as of ${generated}`, [
          reportKpi("Total budget", money(totalBudget, true)), reportKpi("Approved spend", money(totalSpent, true)), reportKpi("Utilization", `${pct(totalSpent, totalBudget)}%`), reportKpi("Remaining", money(Math.max(0, totalBudget - totalSpent), true))
        ], [
          `<div class="report-section"><h3>Project budget utilization</h3>${reportTable(["Code", "Project", "Budget", "Approved spend", "Remaining", "Utilization"], rows, [2, 3, 4, 5])}</div>`,
          `<div class="report-section"><h3>Approved spend by category</h3>${reportTable(["Category", "Approved spend", "Share"], categoryRows, [1, 2])}</div>`
        ]),
        csv: [["Code", "Project", "Budget (PHP)", "Approved Spend (PHP)", "Remaining (PHP)", "Utilization (%)"], ...projects.map((project) => { const spent = projectSpend(project.id, expenses); return [project.code, project.name, project.budget, spent, Math.max(0, project.budget - spent), pct(spent, project.budget)]; })]
      };
    }

    if (type === "procurement") {
      const orders = [...state.purchaseOrders].sort((a, b) => String(b.orderDate).localeCompare(String(a.orderDate)));
      const open = orders.filter((order) => !["Completed", "Cancelled"].includes(order.status));
      const pending = orders.filter((order) => order.status === "Pending");
      const transit = orders.filter((order) => order.status === "In Transit");
      const low = state.inventory.filter((item) => item.stock <= item.reorder).sort((a, b) => a.stock - b.stock);
      const rows = orders.map((order) => [order.poNumber, order.supplier, projectName(order.projectId), order.description, money(order.amount), order.status, fmtDate(order.expected)]);
      const lowRows = low.map((item) => [item.sku, item.name, `${item.stock} ${item.unit}`, `${item.reorder} ${item.unit}`, projectName(item.projectId), stockState(item).label]);
      return {
        fileName: "icmis-procurement-summary.csv",
        html: reportShell("Procurement Summary", `Purchase orders and stock exposure as of ${generated}`, [
          reportKpi("Open orders", String(open.length)), reportKpi("Awaiting approval", String(pending.length)), reportKpi("In transit", String(transit.length)), reportKpi("Stock alerts", String(low.length))
        ], [
          `<div class="report-section"><h3>Purchase order register</h3>${reportTable(["PO number", "Supplier", "Project", "Description", "Amount", "Status", "Expected"], rows, [4])}</div>`,
          `<div class="report-section"><h3>Stock watchlist</h3>${lowRows.length ? reportTable(["SKU", "Item", "On hand", "Reorder level", "Project", "Status"], lowRows, [2, 3]) : "<p>No items are at or below their reorder level.</p>"}</div>`
        ]),
        csv: [["PO Number", "Supplier", "Project", "Description", "Amount (PHP)", "Status", "Expected Delivery"], ...orders.map((order) => [order.poNumber, order.supplier, projectName(order.projectId), order.description, order.amount, order.status, order.expected])]
      };
    }

    const employees = state.employees;
    const payroll = employees.map((employee) => ({ employee, ...payrollFor(employee), status: payrollStatus(employee.id) }));
    const present = employees.filter((employee) => state.attendance[employee.id] && state.attendance[employee.id].status === "Present").length;
    const totalGross = sum(payroll, (row) => row.gross);
    const totalNet = sum(payroll, (row) => row.net);
    const rows = payroll.map((row) => [row.employee.id, row.employee.name, row.employee.role, row.employee.projectId ? projectName(row.employee.projectId) : "Shared services", String(row.days), money(row.gross), money(row.deductions), money(row.net), row.status]);
    return {
      fileName: "icmis-workforce-payroll-report.csv",
      html: reportShell("Workforce & Payroll Summary", `Attendance and payroll register for ${PAYROLL_PERIOD}`, [
        reportKpi("Headcount", String(employees.length)), reportKpi("Present today", String(present)), reportKpi("Gross payroll", money(totalGross, true)), reportKpi("Net payroll", money(totalNet, true))
      ], [
        `<div class="report-section"><h3>Payroll register</h3>${reportTable(["ID", "Employee", "Role", "Assignment", "Days", "Gross", "Deductions", "Net pay", "Status"], rows, [4, 5, 6, 7])}</div>`
      ]),
      csv: [["Employee ID", "Employee", "Role", "Assignment", "Days", "Gross (PHP)", "Deductions (PHP)", "Net Pay (PHP)", "Status"], ...payroll.map((row) => [row.employee.id, row.employee.name, row.employee.role, row.employee.projectId ? projectName(row.employee.projectId) : "Shared services", row.days, row.gross, row.deductions, row.net, row.status])]
    };
  }

  function openReportModal(type) {
    const report = buildReport(type);
    if (!report) return;
    ui.activeReport = report;
    openModal({
      title: "Report preview",
      subtitle: "Print or save as PDF, or download the underlying rows as CSV.",
      size: "modal-lg",
      body: `<div class="modal-body">${report.html}</div>`,
      footer: `
        <button class="btn btn-ghost" type="button" data-modal-close>Close</button>
        <button class="btn btn-secondary" type="button" data-action="print-report">${icon("printer")}Print / Save PDF</button>
        <button class="btn btn-primary" type="button" data-action="export-report">${icon("download")}Export CSV</button>`
    });
  }

  /* ---------- Toasts ---------- */
  function toast(message, type) {
    const node = document.createElement("div");
    node.className = "toast" + (type ? " " + type : "");
    node.innerHTML = `${icon(type === "warn" ? "alert-triangle" : type === "error" ? "alert-triangle" : "check-circle")}<span>${esc(message)}</span>`;
    els.toastRegion.appendChild(node);
    while (els.toastRegion.children.length > 3) els.toastRegion.firstElementChild.remove();
    setTimeout(() => {
      node.classList.add("out");
      setTimeout(() => node.remove(), 220);
    }, 3400);
  }

  /* ---------- Sidebar, mobile and global events ---------- */
  function setSidebar(open, restoreFocus) {
    els.sidebar.classList.toggle("open", open);
    els.sidebarBackdrop.classList.toggle("show", open);
    els.menuToggle.setAttribute("aria-expanded", String(open));
    els.menuToggle.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
    document.body.classList.toggle("nav-locked", open);
    if (open) {
      const closeBtn = els.sidebar.querySelector(".sidebar-close");
      if (closeBtn) closeBtn.focus();
    } else if (restoreFocus) {
      els.menuToggle.focus();
    }
  }

  function handleAction(action, element) {
    if (!action) return;
    switch (action) {
      case "open-new-project": openNewProjectModal(); break;
      case "open-new-expense": openNewExpenseModal(element.dataset.project || ""); break;
      case "open-new-po": openNewPoModal(); break;
      case "open-project": openProjectModal(element.dataset.id); break;
      case "approve-proposal": approveProposal(element.dataset.id); break;
      case "approve-expense": approveExpense(element.dataset.id); break;
      case "approve-po": approvePo(element.dataset.id); break;
      case "receive-po": receivePo(element.dataset.id); break;
      case "mark-present": markPresent(element.dataset.id); break;
      case "run-payroll": runPayroll(); break;
      case "open-report": openReportModal(element.dataset.report); break;
      case "print-report": window.print(); break;
      case "export-report": if (ui.activeReport) { downloadCsv(ui.activeReport.fileName, ui.activeReport.csv); toast("Report CSV downloaded."); } break;
      case "export": exportKind(element.dataset.kind); break;
      case "clear-scope":
        ui.selectedProject = "all";
        renderProjectOptions();
        render();
        break;
      default: break;
    }
  }

  function bindEvents() {
    els.menuToggle.addEventListener("click", () => setSidebar(!els.sidebar.classList.contains("open")));
    els.sidebarBackdrop.addEventListener("click", () => setSidebar(false));
    els.sidebarClose.addEventListener("click", () => setSidebar(false));
    els.resetDemoBtn.addEventListener("click", resetDemo);

    els.projectSelector.addEventListener("change", () => {
      ui.selectedProject = els.projectSelector.value;
      render();
    });

    els.nav.addEventListener("click", (event) => {
      const toggle = event.target.closest("[data-submenu-toggle]");
      if (toggle) {
        const submenu = document.getElementById(toggle.dataset.submenuToggle);
        const expanded = toggle.getAttribute("aria-expanded") === "true";
        toggle.setAttribute("aria-expanded", String(!expanded));
        if (submenu) submenu.hidden = expanded;
        return;
      }
      const link = event.target.closest("a[data-path]");
      if (link && window.innerWidth <= 1024) setSidebar(false);
    });

    els.view.addEventListener("click", (event) => {
      const actionEl = event.target.closest("[data-action]");
      if (!actionEl || !els.view.contains(actionEl)) return;
      handleAction(actionEl.dataset.action, actionEl);
    });

    els.modalRoot.addEventListener("click", (event) => {
      if (event.target.matches("[data-backdrop-close]") || event.target.closest("[data-modal-close]")) {
        closeModal(true);
        return;
      }
      const actionEl = event.target.closest("[data-action]");
      if (actionEl) handleAction(actionEl.dataset.action, actionEl);
    });

    els.modalRoot.addEventListener("submit", (event) => {
      event.preventDefault();
      const form = event.target;
      if (!(form instanceof HTMLFormElement)) return;
      if (form.id === "projectForm") handleProjectForm(form);
      else if (form.id === "expenseForm") handleExpenseForm(form);
      else if (form.id === "poForm") handlePoForm(form);
    });

    document.addEventListener("input", (event) => {
      const target = event.target;
      if (!(target instanceof HTMLElement)) return;
      if (target.id === "projectSearch") applyProjectFilters();
      else if (target.matches("[data-table-search]")) {
        const table = document.querySelector(target.dataset.tableSearch);
        if (table) applyTableFilters(table);
      }
    });

    document.addEventListener("change", (event) => {
      const target = event.target;
      if (!(target instanceof HTMLElement)) return;
      if (target.id === "projectStatusFilter") applyProjectFilters();
      else if (target.matches("[data-table-select]")) {
        const table = document.querySelector(target.dataset.tableSelect);
        if (table) applyTableFilters(table);
      }
    });

    document.addEventListener("keydown", (event) => {
      if (event.key !== "Escape") return;
      if (els.modalRoot.firstElementChild) { closeModal(true); return; }
      if (els.sidebar.classList.contains("open")) setSidebar(false, true);
    });

    window.addEventListener("resize", () => {
      if (window.innerWidth > 1024 && els.sidebar.classList.contains("open")) setSidebar(false);
    });

    window.addEventListener("hashchange", () => {
      if (els.modalRoot.firstElementChild) closeModal(false);
      if (els.sidebar.classList.contains("open")) setSidebar(false);
      render();
      window.scrollTo({ top: 0, behavior: "auto" });
      els.main.focus({ preventScroll: true });
    });
  }

  function applyTableFilters(table) {
    if (!table) return;
    const selector = "#" + table.id;
    const search = document.querySelector(`[data-table-search="${selector}"]`);
    const select = document.querySelector(`[data-table-select="${selector}"]`);
    const query = (search ? search.value : "").trim().toLowerCase();
    const filter = select ? select.value : "";
    let visible = 0;
    table.querySelectorAll("tbody tr[data-row]").forEach((row) => {
      const matchQuery = !query || row.textContent.toLowerCase().includes(query);
      const matchFilter = !filter || row.dataset.filter === filter;
      const show = matchQuery && matchFilter;
      row.hidden = !show;
      if (show) visible += 1;
    });
    const empty = table.querySelector("[data-empty-row]");
    if (empty) empty.hidden = visible > 0;
  }

  function init() {
    els.nav = document.getElementById("sidebarNav");
    els.sidebar = document.getElementById("sidebar");
    els.sidebarBackdrop = document.getElementById("sidebarBackdrop");
    els.sidebarClose = document.getElementById("sidebarClose");
    els.menuToggle = document.getElementById("menuToggle");
    els.topbarGroup = document.getElementById("topbarGroup");
    els.topbarPage = document.getElementById("topbarPage");
    els.projectSwitcher = document.getElementById("projectSwitcher");
    els.projectSelector = document.getElementById("projectSelector");
    els.resetDemoBtn = document.getElementById("resetDemoBtn");
    els.view = document.getElementById("view");
    els.main = document.getElementById("main-content");
    els.modalRoot = document.getElementById("modalRoot");
    els.toastRegion = document.getElementById("toastRegion");

    paintStaticIcons(document);
    buildSidebar();
    renderProjectOptions();
    bindEvents();
    render();
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
