-- db/init.sql

-- Create roles
CREATE ROLE admin_user WITH LOGIN PASSWORD 'admin_password';
CREATE ROLE readonly_user WITH LOGIN PASSWORD 'readonly_password';
CREATE ROLE writeonly_user WITH LOGIN PASSWORD 'writeonly_password';
CREATE ROLE readwrite_user WITH LOGIN PASSWORD 'readwrite_password';

-- Grant privileges
-- Admin user
GRANT ALL PRIVILEGES ON DATABASE your_db_name TO admin_user;

-- Read-only user
GRANT CONNECT ON DATABASE your_db_name TO readonly_user;
GRANT USAGE ON SCHEMA public TO readonly_user;
GRANT SELECT ON ALL TABLES IN SCHEMA public TO readonly_user;
ALTER DEFAULT PRIVILEGES IN SCHEMA public GRANT SELECT ON TABLES TO readonly_user;

-- Write-only user
GRANT CONNECT ON DATABASE your_db_name TO writeonly_user;
GRANT USAGE ON SCHEMA public TO writeonly_user;
GRANT INSERT, UPDATE, DELETE ON ALL TABLES IN SCHEMA public TO writeonly_user;
ALTER DEFAULT PRIVILEGES IN SCHEMA public GRANT INSERT, UPDATE, DELETE ON TABLES TO writeonly_user;

-- Read-write user
GRANT CONNECT ON DATABASE your_db_name TO readwrite_user;
GRANT USAGE ON SCHEMA public TO readwrite_user;
GRANT SELECT, INSERT, UPDATE, DELETE ON ALL TABLES IN SCHEMA public TO readwrite_user;
ALTER DEFAULT PRIVILEGES IN SCHEMA public GRANT SELECT, INSERT, UPDATE, DELETE ON TABLES TO readwrite_user;

-- Example table and data (optional)
CREATE TABLE example (
    id SERIAL PRIMARY KEY,
    name VARCHAR(50) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

INSERT INTO example (name) VALUES ('Sample Data');
