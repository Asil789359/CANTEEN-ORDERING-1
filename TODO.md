# Canteen Ordering Platform - TODO List

## Project Setup
- [x] Create frontend/ and backend/ directories
- [x] Initialize React + Vite + TypeScript + TailwindCSS in frontend/
- [x] Initialize FastAPI in backend/
- [ ] Set up Supabase project (external setup required)
- [ ] Configure environment variables for Supabase, Razorpay

## Database
- [ ] Create PostgreSQL schema in Supabase with tables: users, orders, order_items, menu_items, inventory
- [ ] Seed initial menu items as per PRD

## Backend (FastAPI)
- [x] Set up main.py with FastAPI app
- [x] Implement authentication router with Supabase JWT
- [x] Implement menu router (GET /menu)
- [x] Implement cart/order router (POST /cart, POST /create-order, GET /orders)
- [x] Implement payment router (POST /verify-payment)
- [x] Implement admin router (PATCH /order-status, analytics endpoints)
- [x] Add CORS, logging, error handling

## Frontend (React)
- [x] Set up routing with React Router
- [x] Create login/signup pages with Supabase auth
- [x] Create menu page with items display
- [x] Implement cart functionality (add/remove items, total calc)
- [x] Create checkout page with Razorpay integration
- [x] Create order history page
- [x] Create admin dashboard (view orders, update status, analytics)
- [x] Add responsive design with TailwindCSS

## Integrations
- [ ] Integrate Supabase Auth in frontend and backend
- [ ] Integrate Razorpay payment in frontend and verification in backend
- [ ] Add real-time order status updates (optional)

## Testing & Deployment
- [ ] Install dependencies
- [ ] Run locally and test all features
- [ ] Test payment flow
- [ ] Prepare for deployment (Vercel for frontend, Railway for backend)
- [x] Create README.md with setup instructions
