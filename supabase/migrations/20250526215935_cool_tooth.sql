/*
  # Initial Schema Setup for Restaurant Management System

  1. New Tables
    - `profiles`
      - User profiles for restaurant staff
    - `restaurants`
      - Restaurant details and settings
    - `tables`
      - Restaurant tables and layout
    - `customers`
      - Customer information and preferences
    - `reservations`
      - Reservation details and status
    - `notifications`
      - Communication history

  2. Security
    - Enable RLS on all tables
    - Add policies for authenticated access
*/

-- Create tables with appropriate relationships and constraints
CREATE TABLE IF NOT EXISTS profiles (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES auth.users(id),
  first_name text,
  last_name text,
  role text CHECK (role IN ('admin', 'manager', 'staff')),
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS restaurants (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  address text,
  phone text,
  email text,
  timezone text DEFAULT 'UTC',
  opening_hours jsonb,
  settings jsonb DEFAULT '{}'::jsonb,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS tables (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  restaurant_id uuid REFERENCES restaurants(id),
  name text NOT NULL,
  capacity int NOT NULL,
  status text DEFAULT 'available' CHECK (status IN ('available', 'occupied', 'reserved')),
  shape text DEFAULT 'rectangle' CHECK (shape IN ('square', 'rectangle', 'circle')),
  position_x int DEFAULT 0,
  position_y int DEFAULT 0,
  width int DEFAULT 80,
  height int DEFAULT 80,
  section text DEFAULT 'main' CHECK (section IN ('main', 'terrace', 'bar', 'private')),
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS customers (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  restaurant_id uuid REFERENCES restaurants(id),
  first_name text NOT NULL,
  last_name text NOT NULL,
  email text,
  phone text,
  notes text,
  preferences text[],
  visits int DEFAULT 0,
  last_visit timestamptz,
  no_shows int DEFAULT 0,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS reservations (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  restaurant_id uuid REFERENCES restaurants(id),
  customer_id uuid REFERENCES customers(id),
  table_id uuid REFERENCES tables(id),
  date date NOT NULL,
  time time NOT NULL,
  party_size int NOT NULL,
  status text DEFAULT 'pending' CHECK (status IN ('confirmed', 'pending', 'cancelled', 'completed')),
  notes text,
  source text DEFAULT 'website' CHECK (source IN ('website', 'phone', 'walk-in', 'google', 'instagram')),
  deposit_amount decimal(10,2),
  deposit_status text CHECK (deposit_status IN ('paid', 'pending', 'refunded')),
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS notifications (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  reservation_id uuid REFERENCES reservations(id),
  type text CHECK (type IN ('confirmation', 'reminder', 'cancellation', 'update')),
  status text DEFAULT 'pending' CHECK (status IN ('sent', 'failed', 'pending')),
  channel text CHECK (channel IN ('email', 'sms')),
  recipient text NOT NULL,
  subject text,
  message text,
  sent_at timestamptz,
  created_at timestamptz DEFAULT now()
);

-- Enable Row Level Security
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE restaurants ENABLE ROW LEVEL SECURITY;
ALTER TABLE tables ENABLE ROW LEVEL SECURITY;
ALTER TABLE customers ENABLE ROW LEVEL SECURITY;
ALTER TABLE reservations ENABLE ROW LEVEL SECURITY;
ALTER TABLE notifications ENABLE ROW LEVEL SECURITY;

-- Create policies
CREATE POLICY "Allow authenticated read access" ON profiles
  FOR SELECT TO authenticated
  USING (true);

CREATE POLICY "Allow authenticated read access" ON restaurants
  FOR SELECT TO authenticated
  USING (true);

CREATE POLICY "Allow authenticated read access" ON tables
  FOR SELECT TO authenticated
  USING (true);

CREATE POLICY "Allow authenticated read access" ON customers
  FOR SELECT TO authenticated
  USING (true);

CREATE POLICY "Allow authenticated read access" ON reservations
  FOR SELECT TO authenticated
  USING (true);

CREATE POLICY "Allow authenticated read access" ON notifications
  FOR SELECT TO authenticated
  USING (true);

-- Create indexes for better query performance
CREATE INDEX IF NOT EXISTS idx_reservations_date ON reservations(date);
CREATE INDEX IF NOT EXISTS idx_reservations_status ON reservations(status);
CREATE INDEX IF NOT EXISTS idx_customers_email ON customers(email);
CREATE INDEX IF NOT EXISTS idx_customers_phone ON customers(phone);