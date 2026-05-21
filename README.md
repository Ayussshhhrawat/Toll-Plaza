# Toll Plaza Management System

A mini full-stack application for Toll Plaza operators.

---

## Project Structure

```
toll-plaza-app/
├── backend/          ← Node.js + Express API
│   ├── server.js
│   └── package.json
└── frontend/         ← Angular Application
    ├── src/
    │   ├── app/
    │   │   ├── interfaces/
    │   │   │   └── toll-record.interface.ts
    │   │   ├── services/
    │   │   │   └── toll.service.ts
    │   │   ├── components/
    │   │   │   ├── dashboard/
    │   │   │   └── new-entry-form/
    │   │   ├── app.module.ts
    │   │   ├── app.component.ts/html/css
    │   ├── main.ts
    │   ├── index.html
    │   └── styles.css
    ├── angular.json
    ├── tsconfig.json
    └── package.json
```

---

## Setup & Run

### Step 1 — Start the Backend

```bash
cd backend
npm install
node server.js
```

Backend runs at: **http://localhost:3000**

### Step 2 — Start the Frontend

```bash
cd frontend
npm install
ng serve
```

Frontend runs at: **http://localhost:4200**

> Make sure to run both terminals simultaneously.

---

## API Endpoints

| Method | Endpoint | Description               |
|--------|----------|---------------------------|
| GET    | /logs    | Fetch all toll records    |
| POST   | /logs    | Add a new vehicle entry   |

### POST /logs — Request Body

```json
{
  "licensePlate": "MH12AB1234",
  "vehicleType": "Car"
}
```

---

## Fee Calculator

| Vehicle Type       | Toll Fee |
|--------------------|----------|
| Car                | $5.00    |
| Motorcycle         | $2.00    |
| Truck              | $10.00   |
| Official/Government| FREE ($0)|

---

## Features

- Dashboard table with License Plate, Vehicle Type, Timestamp, Fee, Status
- Search/filter by License Plate
- Filter by Vehicle Type (dropdown)
- New Entry Form with live fee preview
- Status badges: Paid / Pending / Violation
- Responsive design
