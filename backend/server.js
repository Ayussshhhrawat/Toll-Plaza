const express = require('express');
const cors = require('cors');

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

// ─── In-Memory "Database" ──────────────────────────────────────────────────
let logs = [
  {
    id: 1,
    licensePlate: 'MH12AB1234',
    vehicleType: 'Car',
    timestamp: new Date('2026-05-20T08:15:00').toISOString(),
    tollFee: 5.00,
    status: 'Paid'
  },
  {
    id: 2,
    licensePlate: 'DL5SX9988',
    vehicleType: 'Truck',
    timestamp: new Date('2026-05-20T08:45:00').toISOString(),
    tollFee: 10.00,
    status: 'Paid'
  },
  {
    id: 3,
    licensePlate: 'KA03MN5566',
    vehicleType: 'Motorcycle',
    timestamp: new Date('2026-05-20T09:00:00').toISOString(),
    tollFee: 2.00,
    status: 'Pending'
  },
  {
    id: 4,
    licensePlate: 'GJ01AA0001',
    vehicleType: 'Official/Government',
    timestamp: new Date('2026-05-20T09:30:00').toISOString(),
    tollFee: 0.00,
    status: 'Paid'
  },
  {
    id: 5,
    licensePlate: 'UP32BC7777',
    vehicleType: 'Car',
    timestamp: new Date('2026-05-20T10:00:00').toISOString(),
    tollFee: 5.00,
    status: 'Violation'
  }
];

let nextId = logs.length + 1;

// ─── Fee Calculator ────────────────────────────────────────────────────────
function calculateFee(vehicleType) {
  const feeMap = {
    'Car': 5.00,
    'Motorcycle': 2.00,
    'Truck': 10.00,
    'Official/Government': 0.00
  };
  return feeMap[vehicleType] !== undefined ? feeMap[vehicleType] : 5.00;
}

// ─── Routes ───────────────────────────────────────────────────────────────

// GET /logs — fetch all toll records
app.get('/logs', (req, res) => {
  res.json(logs);
});

// POST /logs — add a new vehicle entry
app.post('/logs', (req, res) => {
  const { licensePlate, vehicleType, status } = req.body;

  if (!licensePlate || !vehicleType) {
    return res.status(400).json({ error: 'licensePlate and vehicleType are required.' });
  }

  const allowedStatuses = ['Paid', 'Pending', 'Violation'];
  const resolvedStatus = allowedStatuses.includes(status) ? status : 'Pending';

  const newLog = {
    id: nextId++,
    licensePlate: licensePlate.toUpperCase(),
    vehicleType,
    timestamp: new Date().toISOString(),
    tollFee: calculateFee(vehicleType),
    status: resolvedStatus
  };

  logs.unshift(newLog); // add to top
  res.status(201).json(newLog);
});

// PATCH /logs/:id — update status of a toll record
app.patch('/logs/:id', (req, res) => {
  const id = parseInt(req.params.id, 10);
  const { status } = req.body;

  const allowed = ['Paid', 'Pending', 'Violation'];
  if (!status || !allowed.includes(status)) {
    return res.status(400).json({ error: 'status must be one of: Paid, Pending, Violation.' });
  }

  const log = logs.find(l => l.id === id);
  if (!log) {
    return res.status(404).json({ error: `Record with id ${id} not found.` });
  }

  log.status = status;
  res.json(log);
});

// ─── Start Server ─────────────────────────────────────────────────────────
app.listen(PORT, () => {
  console.log(`Toll Plaza Backend running at http://localhost:${PORT}`);
});
