# Farm Fresh Marketplace (Demo Version)

A full-stack, local-first demo of the **Farmer Marketplace** web application. This project has been configured to run entirely in **safe demo mode** with zero external dependencies (no live database, email, or payment gateways required). Anyone can clone, deploy, and run it immediately on Replit or locally!

---

## 🚀 Key Features of Demo Mode
- **Mock Local Database:** Cloud-based Supabase database queries are intercepted and directed to local JSON files (`mock/`) with fully functional CRUD operations (signup, login, catalog edits, cart management, ordering).
- **Simulated Payment Gateway:** Razorpay integrations are simulated using built-in mock responses. Checkout works out of the box with zero active API keys.
- **Simulated Email Service:** SMTP dependencies are removed. All outbound notifications (order confirmation, shipping updates, price drops) are printed to the console in a readable layout instead of sending real emails.
- **Local Authentication:** Uses secure password hashing with `bcryptjs` and local JWT-based sessions, pre-configured with active accounts.

---

## 🛠️ Tech Stack
- **Frontend:** Next.js (React 19, TypeScript, Tailwind CSS)
- **Backend:** Express.js (Node.js REST API)
- **Database/Storage:** Local file-backed database emulator (`mock/*.json`)
- **Authentication:** Custom JWT authentication flow

### Architecture
```mermaid
graph TD;
    NextJS[Next.js Frontend: Port 3000] -->|HTTP Requests| Express[Express API Backend: Port 5000];
    Express -->|Mock DB Queries| SupabaseMock[Supabase Client Mock Layer];
    SupabaseMock -->|Reads/Writes| JSON[Local JSON Database: mock/*.json];
```

---

## ⚙️ Environment Variables
The application runs out of the box with fallback defaults, but you can copy `.env.example` to `.env` to customize settings:

```bash
cp .env.example .env
```

The `.env.example` file contains the following template:
```env
PORT=5000
NODE_ENV=development
FRONTEND_URL=http://localhost:3000
NEXT_PUBLIC_API_URL=http://localhost:5000
JWT_SECRET=your-fallback-jwt-secret-key-for-local-demo
JWT_EXPIRES_IN=7d
```

---

## 🏃 Setup & Run Instructions

### Prerequisites
- Node.js 20.x
- npm

### 1. Install Dependencies
Due to Next.js using React 19 and some UI components using legacy peer dependencies, install package dependencies with the `--legacy-peer-deps` flag:
```bash
npm install --legacy-peer-deps
```

### 2. Run in Development Mode
Start both the Express API backend server and the Next.js frontend server concurrently with:
```bash
npm run dev:full
```
- **Frontend URL:** [http://localhost:3000](http://localhost:3000)
- **Backend API URL:** [http://localhost:5000](http://localhost:5000)
- **Backend Health Check:** [http://localhost:5000/health](http://localhost:5000/health)

### 3. Build & Start for Production
To build the static Next.js production bundle:
```bash
npm run build
```

To run the production server:
```bash
npm run start
```

---

## 👤 Pre-configured Accounts
You can log in to the demo application using these accounts:

| Role | Email | Password | Description |
|---|---|---|---|
| **Admin** | `admin@farmmarket.com` | `admin123` | Moderate users, products, and view statistics. |
| **Farmer** | `john@farmmarket.com` | `farmer123` | Add products, manage stock, and fulfill orders. |
| **Buyer** | `alice@example.com` | `buyer123` | Browse catalog, add items to cart, and checkout. |

---

## ⚡ Replit Deployment
This repository is pre-configured with `.replit` and `replit.nix` files for one-click deployment:
1. Import this repository into Replit.
2. Click **Run** - Replit will automatically provision a Node.js 20 environment and start the development server using `npm run dev:full`.
