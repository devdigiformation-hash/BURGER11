# BURGER 11 — Official Restaurant Operating System (Lahore)

![BURGER 11](apps/admin-web/public/burger11-logo.jpg)

BURGER 11 is an end-to-end Fast Food & Pizza Point-of-Sale (POS), Kitchen Display System (KDS), Delivery Dispatch & CRM Enterprise Operating System designed and engineered for **BURGER 11 (Lahore)**.

- **Proprietor / Owner:** Hamza Arif (حمزہ عارف)
- **Branch Location:** Bedian Road, Near Amber Hospital, Haji Park Gohawa, Lahore, Pakistan
- **Tax Jurisdiction:** Punjab Revenue Authority (PRA) - 16% Compliant

---

## 🌟 Key Features

### 1. Touchscreen 1-Tap & Multi-Tap Point-of-Sale (POS)
- Full-card touch manipulation: tap anywhere on a product card to immediately add to order.
- Multi-tap incremental ordering: tap twice for 2 items, thrice for 3.
- In-card tactile +/- quantity controls and size selectors (S, M, L) for Pizzas.
- Dual hardware receipt generator supporting **80mm & 58mm Thermal Printers** with official Burger 11 logo and PRA NTN formatting.

### 2. Kitchen Display Station (KDS) & Bump Bar
- Station routing: Burger & Fryer Station, Pizza Oven, Assembly & Packaging.
- Kitchen bump-bar workflow (`new` -> `preparing` -> `cooking` -> `ready` -> `completed`).
- Live cooking elapsed timers with automatic SLA color-coding.

### 3. Rider Fleet Dispatch & GPS Telemetry (Lahore)
- Live GPS tracking across Lahore hubs: Bedian Road, Gohawa, Amber Hospital, DHA Phase 5, Askari, Cantt.
- Status machine: `At Branch` -> `On Delivery` -> `To Restaurant`.
- Cash on Delivery (COD) collection auditing.

### 4. Customer Directory & CRM
- Lahore phone lookup, lifetime spend value, and customer loyalty retention.
- Instant 1-tap "New POS Order" from customer profile.
- Responsive spreadsheet table & card view with new customer registration modal.

### 5. Multi-Period Financial Audit & Sales Analytics
- Time period selectors: **24 Hours**, **1 Week**, **1 Month**, **3 Months**, **6 Months**, **1 Year**.
- Real-time sales velocity curves, order channels distribution, and payment settlement reconciliations (Cash, Card, JazzCash, Easypaisa).
- **1-Click Excel (.xlsx / .csv) Download** for accountants and auditors.

---

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- npm / yarn / pnpm

### Installation
```bash
# 1. Clone repository
git clone https://github.com/infoagenticscope-ux/BURGER11.git
cd BURGER11

# 2. Install dependencies
npm install

# 3. Launch Backend API Server (Port 3001)
node apps/api/server.js

# 4. In another terminal, launch Frontend POS (Port 5173)
cd apps/admin-web
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) to access the Burger 11 workstation.

---

## 🏢 Architecture & Tech Stack

- **Frontend:** React 18, TypeScript, Vite, Tailwind CSS, Lucide Icons, Recharts
- **Styling:** Workstation-grade native software UI with Flutter Material 3 tactile surfaces
- **Backend API:** Node.js Express server with deterministic solar restaurant mathematics
- **State Engine:** Persistent React Context with deterministic stock deduction algorithms

---

## 📄 License
Proprietary software for **BURGER 11** & **Hamza Arif**. All rights reserved.
