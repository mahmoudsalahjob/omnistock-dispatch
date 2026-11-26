# OmniStock Enterprise Inventory & Warehouse Dispatch Portal

OmniStock is a comprehensive, production-grade enterprise inventory management and warehouse dispatch platform built with **Next.js**, **Express.js**, and **Prisma ORM**. It provides real-time oversight of global inventory stock levels, outbound cargo shipments, vendor directories, and customer support ticketing workflows.

---

## Features & Capabilities

- **Executive Dashboard**: High-level telemetry displaying total inventory items, active shipments, support tickets, and vendor partner counts.
- **Inventory Catalog & Filter**: Searchable warehouse parts database with category filtering, part numbers, stock quantities, and bay locations.
- **Shipments & Dispatch**: Real-time tracking of outbound cargo carriers, destination hubs, and delivery statuses.
- **Support & Ticket Portal**: Customer support ticketing system for resolving supply chain inquiries and tracking request resolution.
- **Global Suppliers Directory**: Comprehensive vendor management directory featuring contact details, lead times, and vendor ratings.

---

## Tech Stack

- **Frontend**: Next.js (App Router), React, Tailwind CSS, Lucide Icons.
- **Backend**: Node.js, Express.js REST API.
- **Database & ORM**: SQLite database managed via Prisma ORM.

---

## Local Development & Setup

### Prerequisites
- Node.js (v18+ recommended)
- npm

### 1. Backend Setup
Navigate to the backend directory, install dependencies, initialize the database, and start the API server:
```bash
cd backend
npm install
npx prisma db push
npm run seed
npm start
```
The backend API server will run on `http://localhost:5000`.

### 2. Frontend Setup
In a separate terminal, navigate to the frontend directory, install dependencies, and start the Next.js development server:
```bash
cd frontend
npm install
npm run dev
```
Open your browser and navigate to `http://localhost:3000`.
