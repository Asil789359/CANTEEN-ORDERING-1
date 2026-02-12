# Mahendra College Canteen Ordering Platform - Product Requirement Document (PRD)

## 1. Product Overview

### Product Vision
To revolutionize the canteen ordering experience at Mahendra College by providing a seamless, digital platform that enhances convenience, efficiency, and satisfaction for students, staff, and administrators. The platform aims to digitize traditional canteen operations, enabling quick, secure, and contactless ordering while providing real-time insights for better management.

### Problem Statement
Mahendra College's canteen currently relies on manual ordering processes, leading to long queues, payment delays, inefficiencies in inventory management, and limited visibility into sales and revenue. Students and staff face challenges such as:
- Time-consuming ordering during peak hours.
- Lack of real-time menu availability and pricing transparency.
- Insecure payment methods and potential for errors in order fulfillment.
- Administrators struggle with manual tracking of orders, inventory, and financial reporting.

This results in suboptimal user experience, operational inefficiencies, and missed opportunities for data-driven improvements.

### Target Users
- **Students**: Primary users who place orders, browse menus, make payments, and track order status.
- **Staff**: Faculty and non-teaching staff who may use the platform for personal orders or occasional administrative oversight.
- **Admin**: Canteen managers or designated administrators responsible for order management, inventory, analytics, and system configuration.

### Value Proposition
- **For Students**: Quick, hassle-free ordering with real-time updates, secure payments, and personalized order history.
- **For Staff**: Convenient access to canteen services without disrupting work schedules.
- **For Admins**: Streamlined operations with automated tracking, analytics, and control over menu and inventory.

The platform delivers a modern, user-friendly solution that saves time, reduces errors, and enhances overall satisfaction.

### Competitive Advantage
- **Integrated Tech Stack**: Modern, scalable technologies (React, FastAPI, PostgreSQL, Supabase, Razorpay) ensure high performance and security.
- **Real-Time Features**: Live dashboards and notifications provide immediate updates, setting it apart from basic ordering apps.
- **Customization for College Environment**: Tailored to Mahendra College's specific menu and user base, with features like token-based pickup.
- **Cost-Effective**: Open-source components and cloud-based services minimize development and maintenance costs.
- **Scalability**: Designed to handle growth in user base and feature expansion.

## 2. Core Features

### Student Features
- **Sign Up / Login**: Secure authentication via Supabase Auth, supporting email/password and optional social logins.
- **Browse Menu Items**:
  - Juice: ₹10, ₹15, ₹30
  - Samosa: ₹12
  - Sundal: ₹15
  - Egg Puff: ₹18
  - Kalyana Puff: ₹25
  - Tea: ₹12
  - Coffee: ₹15
  - Cream Bun: ₹15
- **Add to Cart**: Select items, modify quantities, view real-time total calculations.
- **Razorpay Online Payment**: Secure, integrated payment gateway for instant transactions.
- **Order Confirmation**: Immediate feedback with unique token number for pickup.
- **View Order Status**: Real-time updates (e.g., Preparing, Ready) via dashboard or notifications.
- **Order History**: Access past orders with details and receipts.

### Admin Features
- **Admin Login**: Dedicated authentication for administrators.
- **View Incoming Orders**: Live dashboard displaying pending, preparing, and ready orders.
- **Update Order Status**: Manually or automatically update statuses to reflect preparation progress.
- **Daily Revenue Analytics**: Charts and reports on sales, revenue, and popular items.
- **Item Availability Toggle**: Enable/disable menu items based on stock or availability.
- **Inventory Tracking**: Basic tracking of stock levels, with alerts for low inventory.
- **Sales Reports**: Generate and export reports on orders, revenue, and trends.

## 3. Functional Requirements

### User Authentication Flow
1. User registers/logs in via Supabase Auth.
2. JWT token issued for session management.
3. Role-based access: Students (order placement), Admins (management).
4. Password reset and account verification flows.

### Order Placement Flow
1. User browses menu and adds items to cart.
2. Cart summary with total calculation.
3. Proceed to checkout: Razorpay payment initiation.
4. Payment success triggers order creation.
5. Token number generated and displayed.
6. Order status set to "Preparing".

### Payment Verification Flow
1. Razorpay processes payment on frontend.
2. Backend verifies payment signature.
3. On success, update order status and inventory.
4. On failure, notify user and allow retry.

### Token Generation Logic
- Unique, sequential token per order (e.g., starting from 001 daily).
- Displayed on confirmation screen and order history.
- Used for pickup identification.

### Admin Workflow
1. Admin logs in and accesses dashboard.
2. Views live orders queue.
3. Updates statuses as orders progress.
4. Manages menu availability and inventory.
5. Generates reports and analytics.

### Notification System (Optional)
- Email/SMS notifications for order status updates.
- Push notifications via browser for real-time alerts.

## 4. Non-Functional Requirements
- **Performance**: Handle 500+ concurrent users with page load < 2 seconds and payment latency < 5 seconds.
- **Security**: Secure API endpoints with JWT authentication, HTTPS only, data encryption (at rest and in transit).
- **Scalability**: Modular architecture to support future growth.
- **Reliability**: 99.9% uptime, with error handling and logging.
- **Usability**: Intuitive UI/UX, responsive design for mobile/desktop.
- **Compliance**: Adhere to data protection standards (e.g., GDPR-like for user data).

## 5. System Architecture

### High-Level Architecture Diagram Explanation
- **Frontend (React + Vite + TypeScript + TailwindCSS)**: Client-side application handling UI, user interactions, and API calls.
- **Backend (FastAPI)**: RESTful API server managing business logic, authentication, and integrations.
- **Database (PostgreSQL)**: Relational database for data persistence.
- **Authentication (Supabase Auth)**: Handles user auth, JWT issuance.
- **Payment (Razorpay)**: External gateway for secure payments.
- **Deployment**: Cloud-hosted (e.g., Vercel for frontend, Railway/Heroku for backend).

### Frontend Flow
1. User interacts with React components.
2. API calls to FastAPI backend.
3. State management via React hooks/context.
4. Payment handled via Razorpay SDK.

### Backend API Structure
- Modular FastAPI app with routers for auth, orders, menu, etc.
- Middleware for CORS, authentication, logging.

### Database Schema Design
- Normalized relational schema with tables for users, orders, etc. (detailed in Section 6).

### Razorpay Integration Flow
- Frontend creates Razorpay order.
- User completes payment.
- Backend verifies and updates database.

### Supabase Auth Flow
- Frontend initiates auth.
- Supabase handles login/signup.
- JWT passed to backend for API access.

## 6. Database Schema (PostgreSQL)

### Tables

#### users
- id (UUID, Primary Key)
- email (VARCHAR, Unique)
- role (ENUM: 'student', 'admin')
- created_at (TIMESTAMP)
- updated_at (TIMESTAMP)

#### orders
- id (UUID, Primary Key)
- user_id (UUID, Foreign Key to users.id)
- total_amount (DECIMAL)
- status (ENUM: 'pending', 'preparing', 'ready', 'completed')
- token_number (VARCHAR, Unique)
- payment_id (VARCHAR)
- created_at (TIMESTAMP)
- updated_at (TIMESTAMP)

#### order_items
- id (UUID, Primary Key)
- order_id (UUID, Foreign Key to orders.id)
- menu_item_id (UUID, Foreign Key to menu_items.id)
- quantity (INT)
- price (DECIMAL)

#### menu_items
- id (UUID, Primary Key)
- name (VARCHAR)
- price (DECIMAL)
- available (BOOLEAN, Default TRUE)
- created_at (TIMESTAMP)

#### inventory
- id (UUID, Primary Key)
- menu_item_id (UUID, Foreign Key to menu_items.id)
- stock_quantity (INT)
- last_updated (TIMESTAMP)

### Indexes
- users.email
- orders.user_id, orders.status
- order_items.order_id
- menu_items.available

### Constraints
- Foreign key constraints on all FKs.
- Check constraints: price > 0, quantity > 0, stock_quantity >= 0.

## 7. API Design (FastAPI)

### Endpoints

#### POST /auth/login
- **Request Body**: { "email": "string", "password": "string" }
- **Response**: { "access_token": "string", "token_type": "bearer" }
- **Error Handling**: 401 Unauthorized, 400 Bad Request

#### GET /menu
- **Response**: [{ "id": "uuid", "name": "string", "price": "decimal", "available": "boolean" }]
- **Error Handling**: 401 Unauthorized

#### POST /cart
- **Request Body**: { "items": [{ "menu_item_id": "uuid", "quantity": "int" }] }
- **Response**: { "total": "decimal", "cart_id": "uuid" }
- **Error Handling**: 400 Bad Request, 401 Unauthorized

#### POST /create-order
- **Request Body**: { "cart_id": "uuid", "payment_id": "string" }
- **Response**: { "order_id": "uuid", "token_number": "string" }
- **Error Handling**: 400 Bad Request, 401 Unauthorized

#### POST /verify-payment
- **Request Body**: { "razorpay_order_id": "string", "razorpay_payment_id": "string", "razorpay_signature": "string" }
- **Response**: { "status": "success" }
- **Error Handling**: 400 Bad Request

#### GET /orders
- **Response**: [{ "id": "uuid", "status": "string", "token_number": "string", ... }]
- **Error Handling**: 401 Unauthorized

#### PATCH /order-status
- **Request Body**: { "order_id": "uuid", "status": "string" }
- **Response**: { "message": "updated" }
- **Error Handling**: 403 Forbidden (non-admin), 404 Not Found

## 8. Payment Integration

### Razorpay Order Creation
- Backend creates order via Razorpay API with amount and currency.
- Returns order ID to frontend.

### Frontend Checkout
- Razorpay SDK initializes with order details.
- User enters payment info and completes transaction.

### Backend Signature Verification
- Receives payment details from frontend.
- Verifies signature using Razorpay secret key.
- Updates order status on success.

### Payment Status Update
- On verification, mark order as paid and trigger fulfillment.
- Handle failures by notifying user and allowing retries.
