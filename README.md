# Mahendra College Canteen Ordering Platform

A modern, full-stack canteen ordering system built with React, FastAPI, PostgreSQL (Supabase), and Razorpay payments.

## Features

### For Students
- Browse menu items with real-time availability
- Add items to cart with quantity management
- Secure checkout with Razorpay payment gateway
- Order tracking with token numbers
- Order history and status updates

### For Admins
- Dashboard with order management
- Update order statuses (pending → preparing → ready → completed)
- Real-time analytics (total orders, revenue)
- Menu and inventory management

## Tech Stack

- **Frontend**: React 18 + Vite + TypeScript + TailwindCSS
- **Backend**: FastAPI + Python 3.11
- **Database**: PostgreSQL via Supabase
- **Authentication**: Supabase Auth
- **Payments**: Razorpay
- **Deployment**: Vercel (frontend) + Railway (backend)

## Prerequisites

- Node.js 18+
- Python 3.11+
- Supabase account
- Razorpay account

## Setup Instructions

### 1. Clone and Install Dependencies

```bash
# Install frontend dependencies
cd frontend
npm install

# Install backend dependencies
cd ../backend
python -m venv venv
venv\Scripts\activate  # On Windows
pip install -r requirements.txt
```

### 2. Supabase Setup

1. Create a new project at [supabase.com](https://supabase.com)
2. Go to Settings → API to get your project URL and anon key
3. Go to Settings → Database to get your database password
4. Run the SQL schema in Supabase SQL Editor:

```sql
-- Create custom types
CREATE TYPE user_role AS ENUM ('student', 'admin');
CREATE TYPE order_status AS ENUM ('pending', 'preparing', 'ready', 'completed');

-- Users table (extends Supabase auth.users)
CREATE TABLE users (
    id UUID REFERENCES auth.users(id) PRIMARY KEY,
    email TEXT UNIQUE NOT NULL,
    role user_role DEFAULT 'student',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Menu items
CREATE TABLE menu_items (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    name TEXT NOT NULL,
    price DECIMAL(10,2) NOT NULL CHECK (price > 0),
    available BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Orders
CREATE TABLE orders (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    user_id UUID REFERENCES users(id),
    status order_status DEFAULT 'pending',
    token_number TEXT UNIQUE,
    total_amount DECIMAL(10,2) NOT NULL,
    razorpay_order_id TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Order items
CREATE TABLE order_items (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    order_id UUID REFERENCES orders(id) ON DELETE CASCADE,
    menu_item_id UUID REFERENCES menu_items(id),
    quantity INTEGER NOT NULL CHECK (quantity > 0),
    price DECIMAL(10,2) NOT NULL
);

-- Inventory
CREATE TABLE inventory (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    menu_item_id UUID REFERENCES menu_items(id) ON DELETE CASCADE,
    stock_quantity INTEGER DEFAULT 0 CHECK (stock_quantity >= 0),
    last_updated TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Indexes
CREATE INDEX idx_users_email ON users(email);
CREATE INDEX idx_orders_user_id_status ON orders(user_id, status);
CREATE INDEX idx_order_items_order_id ON order_items(order_id);
CREATE INDEX idx_menu_items_available ON menu_items(available);

-- Seed initial menu data
INSERT INTO menu_items (name, price) VALUES
('Juice', 10.00),
('Juice', 15.00),
('Juice', 30.00),
('Samosa', 12.00),
('Chundal', 15.00),
('Egg Puff', 18.00),
('Kalayan Puff', 25.00),
('Tea', 12.00),
('Coffee', 15.00),
('Cream Bun', 15.00);
```

5. Create a service role key in Settings → API → Service Role Key

### 3. Razorpay Setup

1. Create account at [razorpay.com](https://razorpay.com)
2. Get your Key ID and Key Secret from Dashboard → Settings → API Keys
3. Enable test mode for development

### 4. Environment Variables

Create `.env` files in both frontend and backend directories:

**backend/.env:**
```
SUPABASE_URL=your-supabase-project-url
SUPABASE_ANON_KEY=your-supabase-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-supabase-service-role-key
RAZORPAY_KEY_ID=your-razorpay-key-id
RAZORPAY_KEY_SECRET=your-razorpay-key-secret
DATABASE_URL=postgresql://postgres:[password]@db.[project-ref].supabase.co:5432/postgres
```

**frontend/.env:**
```
VITE_SUPABASE_URL=your-supabase-project-url
VITE_SUPABASE_ANON_KEY=your-supabase-anon-key
VITE_RAZORPAY_KEY_ID=your-razorpay-key-id
```

### 5. Run the Application

```bash
# Terminal 1: Start backend
cd backend
venv\Scripts\activate
uvicorn main:app --reload --host 0.0.0.0 --port 8000

# Terminal 2: Start frontend
cd frontend
npm run dev
```

Visit `http://localhost:5173` for the frontend and `http://localhost:8000/docs` for API documentation.

## API Endpoints

### Authentication
- `POST /auth/login` - User login

### Menu
- `GET /menu` - Get all menu items

### Orders
- `POST /cart` - Create cart
- `POST /create-order` - Create order from cart
- `GET /orders` - Get user's orders
- `POST /verify-payment` - Verify Razorpay payment

### Admin
- `GET /admin/orders` - Get all orders
- `PATCH /admin/order-status` - Update order status
- `GET /admin/analytics` - Get analytics data

## Project Structure

```
canteen-ordering-platform/
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   └── Navbar.tsx
│   │   ├── context/
│   │   │   └── AuthContext.tsx
│   │   ├── pages/
│   │   │   ├── Login.tsx
│   │   │   ├── Menu.tsx
│   │   │   ├── Cart.tsx
│   │   │   ├── Checkout.tsx
│   │   │   ├── Orders.tsx
│   │   │   └── AdminDashboard.tsx
│   │   ├── App.tsx
│   │   └── main.ts
│   ├── package.json
│   └── tailwind.config.js
├── backend/
│   ├── routers/
│   │   ├── auth.py
│   │   ├── menu.py
│   │   ├── orders.py
│   │   └── admin.py
│   ├── database.py
│   ├── models.py
│   ├── main.py
│   └── requirements.txt
├── PRD.md
├── README.md
└── TODO.md
```

## Deployment

### Frontend (Vercel)
```bash
cd frontend
npm run build
# Deploy build/ folder to Vercel
```

### Backend (Railway)
```bash
cd backend
# Deploy to Railway with Python runtime
# Set environment variables in Railway dashboard
```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

MIT License - see LICENSE file for details
