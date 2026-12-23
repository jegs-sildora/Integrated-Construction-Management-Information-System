/* ICMIS interactive demo — seed data (sample data only) */
window.ICMIS_SEED = {
  organization: "RKJ Construction",
  projects: [
    {
      id: "p1",
      code: "ICM-2026-001",
      name: "Bacolod Mixed-Use Commercial Center",
      client: "Negros Prime Holdings",
      location: "Bacolod City",
      status: "In Progress",
      progress: 68,
      budget: 48500000,
      start: "2026-01-12",
      target: "2026-12-18",
      manager: "Engr. Maria L. Santos",
      team: 42,
      phases: [
        { name: "Mobilization", progress: 100, start: "2026-01-12", end: "2026-02-20" },
        { name: "Structural Works", progress: 84, start: "2026-02-21", end: "2026-10-15" },
        { name: "MEPFS Rough-ins", progress: 58, start: "2026-08-01", end: "2026-12-20" },
        { name: "Façade & Finishing", progress: 22, start: "2026-11-15", end: "2026-12-18" }
      ]
    },
    {
      id: "p2",
      code: "ICM-2026-002",
      name: "Alijis Riverbank Stabilization",
      client: "Negros Infrastructure Partners",
      location: "Bacolod City",
      status: "In Progress",
      progress: 54,
      budget: 22800000,
      start: "2026-02-03",
      target: "2026-11-28",
      manager: "Engr. Paolo V. Reyes",
      team: 28,
      phases: [
        { name: "Mobilization", progress: 100, start: "2026-02-03", end: "2026-03-10" },
        { name: "Cofferdam & Diversion", progress: 78, start: "2026-03-11", end: "2026-10-30" },
        { name: "Gabion Installation", progress: 56, start: "2026-08-15", end: "2026-12-10" },
        { name: "Riprap & Restoration", progress: 20, start: "2026-11-20", end: "2027-01-15" }
      ]
    },
    {
      id: "p3",
      code: "ICM-2026-003",
      name: "Hacienda Verde Residential Phase 2",
      client: "Verdant Land Corporation",
      location: "Talisay City",
      status: "In Progress",
      progress: 41,
      budget: 36200000,
      start: "2026-03-10",
      target: "2027-02-15",
      manager: "Engr. Daniel R. Cruz",
      team: 31,
      phases: [
        { name: "Land Development", progress: 76, start: "2026-03-10", end: "2026-10-30" },
        { name: "Site Utilities", progress: 44, start: "2026-09-01", end: "2027-01-15" },
        { name: "Structural Shell", progress: 18, start: "2026-11-10", end: "2027-02-15" },
        { name: "Finishing", progress: 0, start: "2027-01-15", end: "2027-02-15" }
      ]
    },
    {
      id: "p4",
      code: "ICM-2026-004",
      name: "Silay Coastal Road Upgrade",
      client: "Negros Infrastructure Partners",
      location: "Silay City",
      status: "Planning",
      progress: 16,
      budget: 64750000,
      start: "2026-06-01",
      target: "2027-05-30",
      manager: "Engr. Ana M. Dela Cruz",
      team: 19,
      phases: [
        { name: "Feasibility & Design", progress: 100, start: "2026-06-01", end: "2026-10-31" },
        { name: "Permits & Right-of-Way", progress: 62, start: "2026-09-15", end: "2027-01-31" },
        { name: "Mobilization", progress: 15, start: "2026-12-01", end: "2027-02-28" },
        { name: "Construction", progress: 0, start: "2027-03-01", end: "2027-05-30" }
      ]
    },
    {
      id: "p5",
      code: "ICM-2025-018",
      name: "CHMSU Innovation Building",
      client: "CHMSU Foundation",
      location: "Alijis, Bacolod City",
      status: "Completed",
      progress: 100,
      budget: 18900000,
      start: "2025-08-04",
      target: "2026-05-31",
      manager: "Engr. Maria L. Santos",
      team: 24,
      phases: [
        { name: "Mobilization", progress: 100, start: "2025-08-04", end: "2025-09-12" },
        { name: "Structural Works", progress: 100, start: "2025-09-13", end: "2026-02-20" },
        { name: "Finishing & Fit-out", progress: 100, start: "2026-01-10", end: "2026-04-30" },
        { name: "Turnover & Documentation", progress: 100, start: "2026-05-01", end: "2026-05-31" }
      ]
    }
  ],

  proposals: [
    { id: "bp1", code: "BP-2026-001", projectId: "p1", phase: "Structural Works", amount: 18900000, status: "Approved", date: "2026-01-24", requestedBy: "Engr. Maria L. Santos" },
    { id: "bp2", code: "BP-2026-002", projectId: "p1", phase: "MEPFS & Finishing", amount: 12600000, status: "Approved", date: "2026-03-12", requestedBy: "Engr. Paolo V. Reyes" },
    { id: "bp3", code: "BP-2026-003", projectId: "p1", phase: "Façade Variation", amount: 2400000, status: "Pending", date: "2026-12-18", requestedBy: "Engr. Maria L. Santos" },
    { id: "bp4", code: "BP-2026-004", projectId: "p2", phase: "Riverbank Phase 2", amount: 6800000, status: "Approved", date: "2026-05-08", requestedBy: "Engr. Paolo V. Reyes" },
    { id: "bp5", code: "BP-2026-005", projectId: "p3", phase: "Land Development", amount: 9500000, status: "Approved", date: "2026-04-22", requestedBy: "Engr. Daniel R. Cruz" },
    { id: "bp6", code: "BP-2026-006", projectId: "p4", phase: "Detailed Engineering", amount: 3200000, status: "Approved", date: "2026-10-14", requestedBy: "Engr. Ana M. Dela Cruz" },
    { id: "bp7", code: "BP-2026-007", projectId: "p4", phase: "Construction Mobilization", amount: 8400000, status: "Pending", date: "2026-12-19", requestedBy: "Engr. Ana M. Dela Cruz" },
    { id: "bp8", code: "BP-2026-008", projectId: "p5", phase: "Final Finishing", amount: 2100000, status: "Approved", date: "2026-02-06", requestedBy: "Engr. Maria L. Santos" }
  ],

  expenses: [
    { id: "e1", code: "EXP-2026-001", projectId: "p1", category: "Materials", description: "Structural steel package — rebar, beams and columns", vendor: "Visayas Steel Supply", amount: 18400000, status: "Approved", date: "2026-08-14" },
    { id: "e2", code: "EXP-2026-002", projectId: "p1", category: "Subcontract & Labor", description: "Site payroll and crew wages — June to September", vendor: "RKJ Payroll", amount: 6850000, status: "Approved", date: "2026-09-30" },
    { id: "e3", code: "EXP-2026-003", projectId: "p1", category: "Equipment", description: "Tower crane and concrete pump rental", vendor: "Negros Heavy Equipment", amount: 3420000, status: "Approved", date: "2026-10-05" },
    { id: "e4", code: "EXP-2026-004", projectId: "p1", category: "Materials", description: "MEPFS rough-ins — conduits, fittings and valves", vendor: "Apex MEP Trading", amount: 2570000, status: "Approved", date: "2026-11-18" },
    { id: "e5", code: "EXP-2026-005", projectId: "p2", category: "Materials", description: "Gabion baskets, wire mesh and riprap stone", vendor: "Negros GeoSupply", amount: 6780000, status: "Approved", date: "2026-07-22" },
    { id: "e6", code: "EXP-2026-006", projectId: "p2", category: "Equipment", description: "Excavation and hauling equipment — eight weeks", vendor: "SouthPoint Equipment", amount: 3250000, status: "Approved", date: "2026-09-12" },
    { id: "e7", code: "EXP-2026-007", projectId: "p2", category: "Subcontract & Labor", description: "Riverbank crew wages and hazard pay", vendor: "RKJ Payroll", amount: 1840000, status: "Approved", date: "2026-10-28" },
    { id: "e8", code: "EXP-2026-008", projectId: "p2", category: "Professional & Other", description: "Geotechnical investigation and survey", vendor: "Negros Geotech Consult", amount: 730000, status: "Approved", date: "2026-11-08" },
    { id: "e9", code: "EXP-2026-009", projectId: "p3", category: "Subcontract & Labor", description: "Land development earthworks subcontract", vendor: "Verdant Civil Works", amount: 5240000, status: "Approved", date: "2026-06-30" },
    { id: "e10", code: "EXP-2026-010", projectId: "p3", category: "Materials", description: "Aggregates, cement and hollow blocks", vendor: "Negros Builders Depot", amount: 4360000, status: "Approved", date: "2026-09-05" },
    { id: "e11", code: "EXP-2026-011", projectId: "p3", category: "Subcontract & Labor", description: "Site payroll — September and October", vendor: "RKJ Payroll", amount: 2610000, status: "Approved", date: "2026-10-31" },
    { id: "e12", code: "EXP-2026-012", projectId: "p3", category: "Professional & Other", description: "Temporary power connection and utilities", vendor: "CELCO Power Solutions", amount: 940000, status: "Approved", date: "2026-11-12" },
    { id: "e13", code: "EXP-2026-013", projectId: "p3", category: "Professional & Other", description: "Permits, clearances and processing fees", vendor: "LGU Processing", amount: 700000, status: "Approved", date: "2026-12-02" },
    { id: "e14", code: "EXP-2026-014", projectId: "p4", category: "Professional & Other", description: "Feasibility study and detailed engineering design", vendor: "Negros Design Studio", amount: 2100000, status: "Approved", date: "2026-11-20" },
    { id: "e15", code: "EXP-2026-015", projectId: "p4", category: "Professional & Other", description: "Topographic survey and geotechnical tests", vendor: "Negros Geotech Consult", amount: 1250000, status: "Approved", date: "2026-11-26" },
    { id: "e16", code: "EXP-2026-016", projectId: "p4", category: "Subcontract & Labor", description: "Mobilization crew and initial site materials", vendor: "Visayas Steel Supply", amount: 1100000, status: "Approved", date: "2026-12-08" },
    { id: "e17", code: "EXP-2026-017", projectId: "p5", category: "Materials", description: "Finishing materials — tiles, paint and fixtures", vendor: "Negros Builders Depot", amount: 8640000, status: "Approved", date: "2026-03-18" },
    { id: "e18", code: "EXP-2026-018", projectId: "p5", category: "Subcontract & Labor", description: "Finishing crew payroll", vendor: "RKJ Payroll", amount: 6230000, status: "Approved", date: "2026-04-15" },
    { id: "e19", code: "EXP-2026-019", projectId: "p5", category: "Equipment", description: "Lifts, scaffolding and site utilities", vendor: "Negros Heavy Equipment", amount: 2430000, status: "Approved", date: "2026-05-02" },
    { id: "e20", code: "EXP-2026-020", projectId: "p5", category: "Professional & Other", description: "Final inspections, testing and documentation", vendor: "RKJ Compliance Team", amount: 1600000, status: "Approved", date: "2026-05-20" },
    { id: "e21", code: "EXP-2026-021", projectId: "p1", category: "Materials", description: "Façade glass and aluminum cladding variation", vendor: "Apex MEP Trading", amount: 1750000, status: "Pending", date: "2026-12-19" },
    { id: "e22", code: "EXP-2026-022", projectId: "p3", category: "Professional & Other", description: "Landscaping and perimeter fence", vendor: "Verdant Landscaping", amount: 1280000, status: "Pending", date: "2026-12-21" },
    { id: "e23", code: "EXP-2026-023", projectId: "p4", category: "Equipment", description: "Site office setup and mobile equipment", vendor: "RKJ Site Team", amount: 420000, status: "Pending", date: "2026-12-22" },
    { id: "e24", code: "EXP-2026-024", projectId: "p2", category: "Equipment", description: "Additional hauling charges — out of scope", vendor: "SouthPoint Equipment", amount: 180000, status: "Rejected", date: "2026-12-01" }
  ],

  inventory: [
    { id: "i1", sku: "INV-1001", name: "Deformed Steel Bar 16mm", category: "Materials", unit: "pcs", stock: 420, reorder: 150, unitCost: 385, location: "Main Warehouse — Bay 2", projectId: "p1" },
    { id: "i2", sku: "INV-1002", name: "Portland Cement Type I", category: "Materials", unit: "bags", stock: 180, reorder: 250, unitCost: 265, location: "Site Bodega — P1", projectId: "p1" },
    { id: "i3", sku: "INV-1003", name: "Washed Sand & Gravel", category: "Aggregates", unit: "cu.m", stock: 96, reorder: 40, unitCost: 1450, location: "Stockpile A", projectId: "p1" },
    { id: "i4", sku: "INV-1004", name: "Gabion Wire Mesh Roll", category: "Materials", unit: "rolls", stock: 28, reorder: 20, unitCost: 3850, location: "Riverside Yard", projectId: "p2" },
    { id: "i5", sku: "INV-1005", name: "Riprap Stone (30 kg)", category: "Aggregates", unit: "cu.m", stock: 15, reorder: 75, unitCost: 980, location: "Riverside Yard", projectId: "p2" },
    { id: "i6", sku: "INV-1006", name: "PVC Pipe 100mm SDR-41", category: "Plumbing", unit: "pcs", stock: 260, reorder: 80, unitCost: 720, location: "Main Warehouse — Bay 4", projectId: "p3" },
    { id: "i7", sku: "INV-1007", name: "Electrical Conduit 20mm", category: "Electrical", unit: "pcs", stock: 0, reorder: 120, unitCost: 145, location: "Main Warehouse — Bay 5", projectId: "p4" },
    { id: "i8", sku: "INV-1008", name: "Asphalt Prime Coat", category: "Road Works", unit: "drums", stock: 34, reorder: 15, unitCost: 5400, location: "Silay Site Yard", projectId: "p4" },
    { id: "i9", sku: "INV-1009", name: "Ceramic Floor Tiles 600×600", category: "Finishing", unit: "boxes", stock: 112, reorder: 30, unitCost: 1180, location: "Main Warehouse — Bay 6", projectId: "p5" },
    { id: "i10", sku: "INV-1010", name: "Safety Helmets & PPE Set", category: "Safety", unit: "sets", stock: 18, reorder: 30, unitCost: 850, location: "Main Warehouse — Bay 1", projectId: "p1" }
  ],

  purchaseOrders: [
    { id: "po1", poNumber: "PO-2026-041", supplierId: "s1", supplier: "Visayas Steel Supply", projectId: "p1", description: "Structural steel delivery — partial shipment", items: 4, amount: 2840000, status: "In Transit", orderDate: "2026-12-15", expected: "2026-12-27" },
    { id: "po2", poNumber: "PO-2026-042", supplierId: "s2", supplier: "Negros Builders Depot", projectId: "p3", description: "Cement and aggregates restock", items: 3, amount: 1260000, status: "Approved", orderDate: "2026-12-17", expected: "2026-12-29" },
    { id: "po3", poNumber: "PO-2026-043", supplierId: "s3", supplier: "Negros Heavy Equipment", projectId: "p1", description: "Tower crane rental — two weeks", items: 1, amount: 880000, status: "Pending", orderDate: "2026-12-19", expected: "2027-01-04" },
    { id: "po4", poNumber: "PO-2026-044", supplierId: "s4", supplier: "Negros GeoSupply", projectId: "p2", description: "Gabion mesh replenishment", items: 1, amount: 462000, status: "In Transit", orderDate: "2026-12-14", expected: "2026-12-24" },
    { id: "po5", poNumber: "PO-2026-045", supplierId: "s5", supplier: "Apex MEP Trading", projectId: "p1", description: "MEP fittings, valves and hangers", items: 5, amount: 674500, status: "Pending", orderDate: "2026-12-20", expected: "2027-01-06" },
    { id: "po6", poNumber: "PO-2026-046", supplierId: "s8", supplier: "CELCO Power Solutions", projectId: "p3", description: "Temporary power upgrade and meter", items: 2, amount: 325000, status: "Completed", orderDate: "2026-11-21", expected: "2026-11-30" }
  ],

  suppliers: [
    { id: "s1", code: "SUP-001", name: "Visayas Steel Supply", category: "Steel & Rebar", contact: "Liza Montelibano", phone: "+63 34 433 1102", rating: 4.8, status: "Accredited", projects: "P1, P4" },
    { id: "s2", code: "SUP-002", name: "Negros Builders Depot", category: "General Materials", contact: "Ramon Yulo", phone: "+63 34 435 2210", rating: 4.6, status: "Accredited", projects: "P3, P5" },
    { id: "s3", code: "SUP-003", name: "Negros Heavy Equipment", category: "Equipment Rental", contact: "Carlo Benitez", phone: "+63 917 555 0142", rating: 4.4, status: "Accredited", projects: "P1, P5" },
    { id: "s4", code: "SUP-004", name: "Negros GeoSupply", category: "Geo Materials", contact: "Mia Locsin", phone: "+63 34 707 1188", rating: 4.2, status: "Under review", projects: "P2" },
    { id: "s5", code: "SUP-005", name: "Apex MEP Trading", category: "MEP & Electrical", contact: "Dennis Uy", phone: "+63 918 555 0197", rating: 4.7, status: "Accredited", projects: "P1" },
    { id: "s6", code: "SUP-006", name: "Negros Geotech Consult", category: "Professional Services", contact: "Dr. Elena Fuentes", phone: "+63 34 458 7720", rating: 4.9, status: "Accredited", projects: "P2, P4" },
    { id: "s7", code: "SUP-007", name: "SouthPoint Equipment", category: "Equipment Rental", contact: "Joel Tupas", phone: "+63 917 555 0168", rating: 3.9, status: "Under review", projects: "P2" },
    { id: "s8", code: "SUP-008", name: "CELCO Power Solutions", category: "Utilities", contact: "Faith Javelosa", phone: "+63 34 441 0900", rating: 4.5, status: "Accredited", projects: "P3" }
  ],

  stockMovements: [
    { id: "m1", ref: "SM-2026-121", type: "In", item: "Portland Cement Type I", quantity: 120, unit: "bags", projectId: "p3", date: "2026-12-22", source: "PO-2026-042" },
    { id: "m2", ref: "SM-2026-120", type: "Out", item: "Portland Cement Type I", quantity: 40, unit: "bags", projectId: "p3", date: "2026-12-21", source: "REQ-2026-088" },
    { id: "m3", ref: "SM-2026-119", type: "In", item: "Deformed Steel Bar 16mm", quantity: 80, unit: "pcs", projectId: "p1", date: "2026-12-20", source: "PO-2026-041" },
    { id: "m4", ref: "SM-2026-118", type: "Out", item: "Deformed Steel Bar 16mm", quantity: 24, unit: "pcs", projectId: "p1", date: "2026-12-19", source: "REQ-2026-084" },
    { id: "m5", ref: "SM-2026-117", type: "In", item: "Gabion Wire Mesh Roll", quantity: 18, unit: "rolls", projectId: "p2", date: "2026-12-18", source: "PO-2026-044" },
    { id: "m6", ref: "SM-2026-116", type: "Out", item: "Gabion Wire Mesh Roll", quantity: 12, unit: "rolls", projectId: "p2", date: "2026-12-17", source: "REQ-2026-081" },
    { id: "m7", ref: "SM-2026-115", type: "In", item: "Ceramic Floor Tiles 600×600", quantity: 30, unit: "boxes", projectId: "p5", date: "2026-12-15", source: "DR-2026-032" },
    { id: "m8", ref: "SM-2026-114", type: "Out", item: "Ceramic Floor Tiles 600×600", quantity: 8, unit: "boxes", projectId: "p5", date: "2026-12-14", source: "REQ-2026-079" }
  ],

  employees: [
    { id: "EMP-001", name: "Maria L. Santos", role: "Project Manager", dailyRate: 2800, projectId: "p1", status: "Active" },
    { id: "EMP-002", name: "Daniel R. Cruz", role: "Project Manager", dailyRate: 2800, projectId: "p3", status: "Active" },
    { id: "EMP-003", name: "Paolo V. Reyes", role: "Site Engineer", dailyRate: 2200, projectId: "p1", status: "Active" },
    { id: "EMP-004", name: "Ana M. Dela Cruz", role: "Quantity Surveyor", dailyRate: 1900, projectId: "p4", status: "Active" },
    { id: "EMP-005", name: "Mark J. Villanueva", role: "Foreman", dailyRate: 1500, projectId: "p2", status: "Active" },
    { id: "EMP-006", name: "Lorna F. Bautista", role: "Payroll Officer", dailyRate: 1700, projectId: "", status: "Active" },
    { id: "EMP-007", name: "Ryan C. Gonzales", role: "Heavy Equipment Operator", dailyRate: 1300, projectId: "p2", status: "Active" },
    { id: "EMP-008", name: "Grace E. Ramos", role: "Safety Officer", dailyRate: 1600, projectId: "p4", status: "Active" },
    { id: "EMP-009", name: "Noel A. Fernandez", role: "Mason", dailyRate: 950, projectId: "p3", status: "Active" },
    { id: "EMP-010", name: "Rico P. Alvarez", role: "Electrician", dailyRate: 1050, projectId: "p1", status: "On leave" }
  ],

  attendance: {
    "EMP-001": { status: "Present", timeIn: "07:52", timeOut: "17:05" },
    "EMP-002": { status: "Present", timeIn: "07:48", timeOut: "17:08" },
    "EMP-003": { status: "Late", timeIn: "08:24", timeOut: "17:02" },
    "EMP-004": { status: "Present", timeIn: "07:56", timeOut: "17:00" },
    "EMP-005": { status: "Present", timeIn: "07:45", timeOut: "17:10" },
    "EMP-006": { status: "Present", timeIn: "07:50", timeOut: "17:03" },
    "EMP-007": { status: "Absent", timeIn: "—", timeOut: "—" },
    "EMP-008": { status: "Present", timeIn: "07:58", timeOut: "17:01" },
    "EMP-009": { status: "Late", timeIn: "08:17", timeOut: "17:04" },
    "EMP-010": { status: "On leave", timeIn: "—", timeOut: "—" }
  },

  payrollStatus: {
    "EMP-001": "Pending", "EMP-002": "Pending", "EMP-003": "Pending", "EMP-004": "Pending", "EMP-005": "Pending",
    "EMP-006": "Pending", "EMP-007": "Pending", "EMP-008": "Pending", "EMP-009": "Pending", "EMP-010": "Pending"
  },

  auditLogs: [
    { id: "LOG-001", timestamp: "2026-12-22T14:32:00", actor: "Demo Admin", action: "Expense approved", detail: "EXP-2026-020 • Final inspections, testing and documentation" },
    { id: "LOG-002", timestamp: "2026-12-22T11:05:00", actor: "Demo Admin", action: "Purchase order created", detail: "PO-2026-045 • Apex MEP Trading • ₱674,500" },
    { id: "LOG-003", timestamp: "2026-12-21T16:48:00", actor: "Demo Admin", action: "Expense recorded", detail: "EXP-2026-022 • Landscaping and perimeter fence" },
    { id: "LOG-004", timestamp: "2026-12-20T09:14:00", actor: "Engr. Ana M. Dela Cruz", action: "Project updated", detail: "Silay Coastal Road Upgrade • progress set to 16%" },
    { id: "LOG-005", timestamp: "2026-12-19T10:22:00", actor: "Engr. Ana M. Dela Cruz", action: "Proposal submitted", detail: "BP-2026-007 • Construction Mobilization" },
    { id: "LOG-006", timestamp: "2026-12-18T15:40:00", actor: "Demo Admin", action: "Stock issued", detail: "SM-2026-116 • 12 rolls Gabion Wire Mesh Roll" }
  ]
};
