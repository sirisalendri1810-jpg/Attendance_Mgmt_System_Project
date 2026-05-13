# SCANOVA Smart Attendance Management System

Scanova is an intelligent, premium attendance management system that leverages QR code scanning, Geofencing (40m radius validation), and AI-powered insights to ensure secure, accurate, and real-time attendance tracking.

---

## 🚀 Getting Started

Follow these steps to set up and run the project on your local machine.

### 1. Prerequisites
- **Node.js** (v18 or higher)
- **npm** (comes with Node.js)
- **Web Browser** (Chrome or Edge recommended)

### 2. Installation & Setup

Open your terminal in the project root and run:

```bash
# Install all dependencies and build the project
npm run build:all
```

### 3. Environment Configuration

You must create `.env` files for both the frontend and backend.

1.  **Backend**: Copy `backend/.env.example` to `backend/.env`.
2.  **Frontend**: Copy `frontend/.env.example` to `frontend/.env`.

> [!NOTE]
> The `.env.example` files are already pre-configured with a shared test database and API keys. You simply need to rename them to `.env`.

### 4. Database Setup (Initial Run Only)
To populate the database with branches, subjects, and test users:
```bash
cd backend
node seed.js
```

### 5. Running the Project

**For Unified Deployment (Backend + Frontend):**
```bash
npm start
```
The application will be available at [**http://localhost:5000**](http://localhost:5000).

**For Development (Separate Windows):**
- **Backend**: `cd backend && npm run dev` (Port 5000)
- **Frontend**: `cd frontend && npm run dev` (Port 5173)

---

## 🔑 Test Credentials

| Role | Email | Password | Details |
| :--- | :--- | :--- | :--- |
| **Faculty** | `faculty1@aura.com` | `aura123` | Prof. Alan Turing (CSE) |
| **Student** | `student1@aura.com` | `aura123` | John Student (CSE, Year 3) |
| **Admin** | `admin1@aura.com` | `aura123` | System Administrator |

---

## 🛠 Features for Testing
- **Faculty Side**: Select CSE -> Year 3 -> Operating Systems and click **"Generate Secure QR"**.
- **Student Side**: Log in, find the subject, and click **"Mark Attendance"** to scan the QR.
- **Geofence**: The system enforces a strict **40-meter radius**. Students must be close to the faculty to succeed!

---
*Created with Scanova AI - Advanced Attendance Intelligence*
