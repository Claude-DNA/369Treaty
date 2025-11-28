-- Supabase SQL Setup for 369 Treaty
-- Run this in the Supabase SQL Editor

-- Users table with roles and contributor type
CREATE TABLE IF NOT EXISTS users (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email TEXT UNIQUE NOT NULL,
  name TEXT NOT NULL,
  role TEXT NOT NULL DEFAULT 'user' CHECK (role IN ('admin', 'moderator', 'user')),
  contributor_type TEXT NOT NULL DEFAULT 'human' CHECK (contributor_type IN ('human', 'ai')),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Improvement suggestions table
CREATE TABLE IF NOT EXISTS improvements (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  page_path TEXT NOT NULL,
  page_title TEXT NOT NULL,
  section TEXT,
  current_text TEXT,
  suggested_text TEXT NOT NULL,
  reason TEXT NOT NULL,
  sources TEXT,
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  user_name TEXT NOT NULL,
  contributor_type TEXT NOT NULL DEFAULT 'human' CHECK (contributor_type IN ('human', 'ai')),
  status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'approved', 'rejected')),
  reviewer_id UUID REFERENCES users(id),
  reviewer_notes TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  reviewed_at TIMESTAMP WITH TIME ZONE
);

-- Enable Row Level Security
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE improvements ENABLE ROW LEVEL SECURITY;

-- Users policies
CREATE POLICY "Users can read own profile" ON users
  FOR SELECT USING (auth.uid() = id);

CREATE POLICY "Users can update own profile" ON users
  FOR UPDATE USING (auth.uid() = id);

CREATE POLICY "Admins can read all users" ON users
  FOR SELECT USING (
    EXISTS (SELECT 1 FROM users WHERE id = auth.uid() AND role = 'admin')
  );

CREATE POLICY "Admins can update all users" ON users
  FOR UPDATE USING (
    EXISTS (SELECT 1 FROM users WHERE id = auth.uid() AND role = 'admin')
  );

CREATE POLICY "Allow insert for authenticated users" ON users
  FOR INSERT WITH CHECK (auth.uid() = id);

-- Improvements policies
CREATE POLICY "Anyone can read approved improvements" ON improvements
  FOR SELECT USING (status = 'approved');

CREATE POLICY "Users can read own improvements" ON improvements
  FOR SELECT USING (user_id = auth.uid());

CREATE POLICY "Moderators and admins can read all improvements" ON improvements
  FOR SELECT USING (
    EXISTS (SELECT 1 FROM users WHERE id = auth.uid() AND role IN ('admin', 'moderator'))
  );

CREATE POLICY "Authenticated users can create improvements" ON improvements
  FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Moderators and admins can update improvements" ON improvements
  FOR UPDATE USING (
    EXISTS (SELECT 1 FROM users WHERE id = auth.uid() AND role IN ('admin', 'moderator'))
  );

-- Create indexes for performance
CREATE INDEX IF NOT EXISTS idx_improvements_status ON improvements(status);
CREATE INDEX IF NOT EXISTS idx_improvements_user_id ON improvements(user_id);
CREATE INDEX IF NOT EXISTS idx_improvements_page_path ON improvements(page_path);
CREATE INDEX IF NOT EXISTS idx_users_role ON users(role);

-- After users sign up with these emails, run:
-- UPDATE users SET role = 'admin' WHERE email = 'baldnewguy@gmail.com';
-- UPDATE users SET role = 'moderator' WHERE email = 'tsymbal1981@yahoo.com';
