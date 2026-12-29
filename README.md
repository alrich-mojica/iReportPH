# iReportPH

An electronic blotter (E-Blotter) system for recording and monitoring incident reports, with separate web apps for two branches (**Trece** and **Dasmariñas**) and a **Headquarters** dashboard that oversees both.

Built with **React (Vite)** on the frontend and a **Node.js (Express) + MySQL** backend.

---

## Overview

iReportPH is split into three apps, each with its own frontend and API server:

- **Trece Branch** – officers log in, file incident reports, and manage the branch's records.
- **Dasmariñas Branch** – the same features, connected to its own database.
- **Headquarters** – view analytics, manage officer accounts, and review reports across branches.

## Features

### Branch apps

- 🔐 **Officer login** using a badge number and password.
- 📝 **Add report** with complainant, complainee, incident location, type, date, and details.
- 👥 **Complainant and complainee records**, with a prompt to create one if the name isn't on file yet.
- 📋 **Report list** with search by complainee name, full details view, editing, and deletion.
- 🧍 **3D login page** featuring an interactive low-poly model.

### Headquarters app

- 📊 **Analytics** showing total reports and a line chart of cases per month.
- 👮 **Account manager** to create officer accounts and see who is online.
- 🗂️ **Reports** from all branches or one selected branch, with search.
- ♻️ **Backup reports** where backed-up records can be viewed and restored.

## Tech Stack

- **React 19** + **Vite** for the frontends
- **react-router-dom** for client-side routing
- **axios** for HTTP requests
- **Node.js** + **Express 5** for the APIs
- **MySQL** (`mysql` package) with views, stored procedures, and a function
- **Recharts** for the analytics chart (Headquarters)
- **Three.js** with **React Three Fiber** and **Drei** for the 3D model (branches)

## Project Structure

```
iReportPH/
├── e-blotter_trece/              # Trece branch app
│   ├── public/                   # logos and 3D model
│   ├── server/
│   │   ├── server.js             # Express API, port 4444
│   │   └── routes/router.js      # officers, records, and reports routes
│   └── src/
│       ├── App.jsx               # login page with 3D model
│       ├── Dashboard.jsx         # navigation after login
│       ├── AddReport.jsx         # incident report form
│       ├── Reports.jsx           # report list and search
│       └── FullDetails.jsx       # view and edit a report
├── e-blotter_dasma/              # Dasmariñas branch app (API on port 5555)
└── e-blotter_hq/                 # Headquarters app
    ├── server/                   # Express API, port 3333
    └── src/
        ├── LandingPage.jsx       # home page and login popup
        ├── Analytics.jsx         # totals and monthly chart
        ├── Accounts.jsx          # officer account manager
        ├── Reports.jsx           # reports by branch
        └── BackupReports.jsx     # backup and restore
```

## How It Works

1. **Frontend → API.** Each React app calls its own Express server using `axios`.
2. **Databases.** There are three: `eblotter_trece_branch`, `eblotter_dasma_branch`, and `eblotter_headquarter`. Each branch server connects to its own, while the Headquarters server connects to all three.
3. **Filing a report.** The branch app checks that the complainant and complainee exist, then the server calls the `AddReport` stored procedure.
4. **Monitoring.** Headquarters reads database views and functions for the report list, analytics, and totals.

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) 20 or later, with npm
- MySQL (for example, through [XAMPP](https://www.apachefriends.org/))

### Database Setup

Start MySQL and create the three databases listed above.

> **Note:** The SQL dump is not included in this repository. The code expects these database objects:
>
> - **Tables:** `officers`, `complainant`, `complainee`, `reports`, `activeofficer`, `backup_reports`
> - **Views:** `view_report_details`, `view_analytics`
> - **Stored procedures:** `InsertOfficer`, `AddReport`, `update_report_info`
> - **Function:** `total_reports`

The servers connect as `root` with no password on `localhost`.

### Run an App

Each app needs two terminals. Replace `e-blotter_trece` with the app you want to run.

```bash
# Terminal 1: API
cd e-blotter_trece/server
npm install
npm start

# Terminal 2: frontend
cd e-blotter_trece
npm install
npm run dev
```

Open the URL that Vite prints (typically `http://localhost:5173`).

## About This Project

This project was built in 2024 as part of my second-year coursework.

Development Note: This project was implemented independently, without AI-assisted code generation.

## License

No license specified for the project code.
