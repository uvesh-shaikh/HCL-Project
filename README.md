# UBCMS

Utility Billing and Customer Management System (UBCMS) is a full-stack Final Year project for the energy and utilities domain.

## Tech Stack

- Frontend: Angular 17
- Backend: Node.js + Express
- Database: MongoDB Atlas + Mongoose
- Auth: JWT + Role-Based Access Control (admin, staff, customer)
- Payments: Razorpay (UPI), Stripe (card/debit), net banking, cash, bank transfer, NEFT, RTGS

## Repository Structure

```text
ubcms/
|-- backend/
`-- frontend/
```

## Features

- Customer account management (create, update, status control)
- Bill generation from meter readings with tariff, tax, and discount logic
- Payment processing with multiple methods and transaction history
- Customer self-service portal:
  - My Account
  - My Bills
  - Pay Bill

## Local Setup

### 1) Backend

```bash
cd backend
npm install
npm run dev
```

Backend runs on http://localhost:5000

### 2) Frontend

```bash
cd frontend
npm install
npm start
```

Frontend runs on http://localhost:4200

## Environment Variables

Create `backend/.env` using `backend/.env.example` as template.

Required values include:

- `PORT`
- `MONGODB_URI`
- `JWT_SECRET`
- `RAZORPAY_KEY_ID`
- `RAZORPAY_KEY_SECRET`
- `STRIPE_SECRET_KEY`

Optional for bill emails:

- `SMTP_HOST`
- `SMTP_PORT`
- `SMTP_USER`
- `SMTP_PASS`
- `SMTP_FROM`

## Demo Credentials

- Admin: admin@ubcms.com / password
- Staff: staff@ubcms.com / password

## Current Notes

- SMTP must be configured for live email delivery.
- Stripe must use a valid key for real card/debit payments.
