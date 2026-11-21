<div align="center">

# 🌱 EcoEats

**Hyperlocal Surplus-Food Marketplace — Rescuing Good Food, One Meal at a Time.**

[![Next.js](https://img.shields.io/badge/Next.js-16.3-black?style=for-the-badge&logo=next.js&logoColor=white)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19.2-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4.0-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![Supabase](https://img.shields.io/badge/Supabase-PostgreSQL_%26_Auth-3ECF8E?style=for-the-badge&logo=supabase&logoColor=white)](https://supabase.com/)
[![Razorpay](https://img.shields.io/badge/Razorpay-Payment_Gateway-0C2340?style=for-the-badge&logo=razorpay&logoColor=white)](https://razorpay.com/)

<p align="center">
  <a href="#-about-the-project">About</a> •
  <a href="#-key-features">Key Features</a> •
  <a href="#-system-architecture">System Architecture</a> •
  <a href="#-database--concurrency-model">Database & Concurrency</a> •
  <a href="#-tech-stack">Tech Stack</a> •
  <a href="#-getting-started">Getting Started</a> •
  <a href="#-author">Author</a>
</p>

</div>

---

## 📖 About the Project

**EcoEats** is a full-stack, production-grade hyperlocal surplus-food marketplace built to tackle food waste while offering delicious meals at steep discounts. Local restaurants, artisan bakeries, and cafes list high-quality surplus batches near closing time, and nearby customers discover, reserve, pay, and pick them up locally.

Beyond the UI, EcoEats is engineered to showcase **advanced full-stack and database engineering**:
- **Atomic PL/pgSQL checkout routines** with row-level locks preventing race conditions.
- **10-minute transient inventory reservations** protecting against overselling.
- **Strict Row-Level Security (RLS)** across all core tables.
- **Webhook-driven financial state machines** ensuring zero trust in client callbacks.

---

## ⚡ Key Features

### 🛍️ Customer Experience
- **Hyperlocal Food Discovery**: Browse active surplus food listings filtered by category, restaurant, and pickup time.
- **Persistent Database Cart**: Cart state is persisted to PostgreSQL and linked to authenticated customer profiles—retains items across browser refreshes and sessions.
- **Single-Restaurant Cart Enforcement**: Database and UI ensure that checkout batches originate from a single pickup location.
- **Interactive Checkout & Reservations**: Places an active 10-minute hold on inventory during checkout with dynamic countdown timers.
- **Pickup Verification Codes**: Customers receive a unique 6-digit pickup code upon payment confirmation for seamless store handover.

### 🏪 Restaurant Manager Dashboard
- **Dynamic Restaurant Scoping**: Authenticated managers see strictly their restaurant’s real-time analytics, revenue, orders, and rescue metrics.
- **Batch Inventory Management (CRUD)**: Create, edit, de-activate (hide from marketplace), or safely delete food listings with Supabase Storage image uploads.
- **Safe Deletion Protection**: Prevents deletion of food listings tied to active reservations or historical orders.
- **Real-Time Order Handover**: Verify customer pickup codes directly on the dashboard to mark orders as `COMPLETED`.

### 🛡️ Admin & Partner Onboarding
- **Partner Application Pipeline**: Prospective restaurants submit onboarding applications with operational hours, documents, and cuisine specialties.
- **Admin Review Panel**: Platform administrators review, approve, or reject partner applications, automatically provisioning restaurant profiles and manager roles.

---

## 🏗️ System Architecture

### Atomic Checkout & Reservation Lifecycle

```mermaid
sequenceDiagram
    autonumber
    actor Customer
    participant Client as Next.js Client
    participant DB as Supabase PostgreSQL
    participant Gateway as Razorpay Gateway
    participant Webhook as /api/razorpay/webhook

    Customer->>Client: Click "Checkout Cart"
    Client->>DB: RPC: checkout_cart()
    activate DB
    Note over DB: Lock Cart & Food Listing rows (FOR UPDATE)<br/>Validate stock & prices<br/>Create PENDING_PAYMENT order<br/>Create 10-min ACTIVE reservation<br/>Decrement available_quantity<br/>Mark Cart as CHECKED_OUT
    DB-->>Client: Returns order_id
    deactivate DB

    Client->>Gateway: Open Razorpay Modal with order details
    Customer->>Gateway: Authorize Payment

    alt Payment Success
        Gateway->>Webhook: POST /api/razorpay/webhook (payment.captured)
        activate Webhook
        Webhook->>Webhook: Verify raw-body HMAC SHA256 signature
        Webhook->>DB: Call confirm_razorpay_payment() [SECURITY DEFINER]
        Note over DB: Order -> CONFIRMED<br/>Reservation -> CONVERTED<br/>Payment -> SUCCESS
        Webhook-->>Gateway: 200 OK
        deactivate Webhook
        Client->>Customer: Display Confirmed Order & Pickup Code
    else Payment Failure / Timeout
        Gateway->>Webhook: POST /api/razorpay/webhook (payment.failed)
        activate Webhook
        Webhook->>DB: Call fail_razorpay_payment() [SECURITY DEFINER]
        Note over DB: Order -> PAYMENT_FAILED<br/>Reservation -> EXPIRED<br/>Restore available_quantity in food_listings
        Webhook-->>Gateway: 200 OK
        deactivate Webhook
        Client->>Customer: Display Payment Error & Retry
    end
```

---

## 🔐 Database & Concurrency Model

EcoEats enforces data integrity at the database layer using **PostgreSQL**, **PL/pgSQL functions**, and **Row-Level Security (RLS)**.

### Core Tables & Relations
- `users`: Extends `auth.users` with roles (`CUSTOMER`, `RESTAURANT_MANAGER`, `ADMIN`).
- `restaurants`: Hyperlocal restaurant profiles linked to a unique `manager_id`.
- `food_listings`: Discounted surplus batches with `original_price`, `discounted_price`, and `available_quantity`.
- `carts` & `cart_items`: Database-backed shopping carts with a partial unique index ensuring only **one active cart per user**:
  ```sql
  CREATE UNIQUE INDEX one_active_cart_per_user
  ON public.carts(user_id)
  WHERE status = 'ACTIVE';
  ```
- `orders` & `order_items`: Permanent financial snapshots with historical `unit_price` capture.
- `inventory_reservations`: 10-minute temporary holds preventing overselling during checkout.
- `payments`: Server-confirmed audit trail linked to gateway transaction IDs.
- `restaurant_applications`: Partner onboarding submissions and approval statuses.

### Concurrency Guarantees
- **No Double-Booking**: During `checkout_cart()`, `SELECT ... FOR UPDATE` locks listing rows. If two users request the last remaining unit concurrently, the second transaction waits and fails gracefully with `INSUFFICIENT_INVENTORY`.
- **Zero Client Trust**: All pricing calculations, totals, inventory decrements, and status transitions occur inside database transactions.
- **Webhook Authorization**: Order confirmation is exclusively triggered by verified cryptographic signatures via server-side endpoints.

---

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| **Framework** | [Next.js 16](https://nextjs.org/) (App Router, Server Actions, Route Handlers) |
| **Frontend** | [React 19](https://react.dev/), [TypeScript 5](https://www.typescriptlang.org/) |
| **Styling** | [Tailwind CSS 4](https://tailwindcss.com/), [shadcn/ui](https://ui.shadcn.com/), Lucide Icons |
| **Database** | [Supabase](https://supabase.com/) PostgreSQL with PL/pgSQL & RLS |
| **Authentication** | Supabase Auth (Email/Password, SSR session cookies with `@supabase/ssr`) |
| **Storage** | Supabase Storage (Restaurant & listing media) |
| **Direct DB Client** | [`postgres.js`](https://github.com/porsager/postgres) |
| **Payments** | [Razorpay](https://razorpay.com/) API & Webhook HMAC Verification |

---

## 🚀 Getting Started

### Prerequisites
- **Node.js** >= 20.x
- **npm**, **pnpm**, or **yarn**
- A **Supabase** project (free tier works)
- A **Razorpay** test account

### 1. Clone the Repository
```bash
git clone https://github.com/mohitsaini07/EcoEats.git
cd ecoeats
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Configure Environment Variables
Create a `.env.local` file in the root directory:
```bash
cp .env.example .env.local
```

Fill in your project credentials:
```env
# Supabase Configuration
NEXT_PUBLIC_SUPABASE_URL=https://your-project-ref.supabase.co
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=your-supabase-publishable-key
DATABASE_URL=postgresql://postgres:[PASSWORD]@db.your-project-ref.supabase.co:5432/postgres

# Razorpay Credentials (Server-only, never expose to client)
RAZORPAY_KEY_ID=rzp_test_xxxxxxxxxxxxxx
RAZORPAY_KEY_SECRET=your_razorpay_secret
RAZORPAY_WEBHOOK_SECRET=your_razorpay_webhook_secret
```

### 4. Database Setup & Migrations
Run the migration scripts located in `supabase/migrations/` in order using the Supabase SQL Editor or Supabase CLI to create the schema, functions, triggers, and RLS policies.

### 5. Start the Development Server
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 📂 Project Structure

```text
ecoeats/
├── app/
│   ├── (auth)/            # Auth routes (login, signup, reset-password)
│   ├── admin/             # Admin application approval dashboard
│   ├── api/               # Server-side API endpoints & Razorpay webhooks
│   ├── manager/           # Restaurant manager dashboard
│   ├── marketplace/       # Customer food discovery & listing view
│   ├── partner/           # Restaurant partner onboarding application
│   ├── layout.tsx         # Global root layout & providers
│   └── page.tsx           # High-converting landing page with scroll-spy
├── components/
│   ├── app-header.tsx     # Global responsive navigation header
│   ├── cart-drawer.tsx    # Slide-over persistent cart with real-time updates
│   ├── checkout-modal.tsx # Atomic checkout & payment initialization
│   ├── manager-view.tsx   # Dynamic manager inventory & order dashboard
│   ├── marketplace-view.tsx # Categorized surplus food grid
│   └── ui/                # Accessible design system components
├── lib/
│   ├── auth/              # Server-side authentication helpers
│   ├── db/                # Direct postgres.js connections & queries
│   ├── storage/           # Supabase Storage image upload clients
│   └── supabase/          # SSR & Browser Supabase clients
├── public/                # Static assets, local food images, and fonts
├── supabase/
│   └── migrations/        # PostgreSQL schemas, RLS policies, and RPCs
└── AGENTS.md              # Engineering specifications & business rules
```

---

## 🧪 Demo User Roles

For local testing and evaluation, test accounts can be initialized with the following roles:

| Role | Capabilities |
|---|---|
| **CUSTOMER** | Browse active food listings, maintain persistent cart, checkout, view pickup codes |
| **RESTAURANT_MANAGER** | Manage own restaurant profile, add/edit/hide surplus batches, verify customer pickup codes |
| **ADMIN** | Review and approve/reject partner restaurant onboarding applications |

---

## 🤝 Contributing

Contributions, issues, and feature requests are welcome! Feel free to check the [issues page](https://github.com/mohitsaini07/EcoEats/issues).

---

## 👨‍💻 Author

**Mohit Saini**
- GitHub: [@mohitsaini07](https://github.com/mohitsaini07)
- Repository: [EcoEats](https://github.com/mohitsaini07/EcoEats)

---

<div align="center">
  <sub>Built with ❤️ to fight food waste and empower local food businesses.</sub>
</div>
