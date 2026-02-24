-- V1__init.sql
-- Tablas base para Stocker (PostgreSQL)
-- Incluye usuarios (auth), items (referencias), bodegas, stock y movimientos.

CREATE TABLE IF NOT EXISTS users (
  id BIGSERIAL PRIMARY KEY,
  username VARCHAR(120) UNIQUE NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  role VARCHAR(30) NOT NULL DEFAULT 'USER',
  enabled BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMP NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS items (
  id BIGSERIAL PRIMARY KEY,
  barcode VARCHAR(80) UNIQUE,
  name VARCHAR(200) NOT NULL,
  presentation VARCHAR(120),
  category VARCHAR(120),
  iva_percent INTEGER NOT NULL DEFAULT 0,
  min_stock INTEGER NOT NULL DEFAULT 0,
  units_per_pack INTEGER NOT NULL DEFAULT 1,
  active BOOLEAN NOT NULL DEFAULT TRUE,
  image_url TEXT,
  created_at TIMESTAMP NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS warehouses (
  id BIGSERIAL PRIMARY KEY,
  name VARCHAR(160) NOT NULL,
  code VARCHAR(60) UNIQUE,
  address VARCHAR(220),
  active BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMP NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS stock (
  id BIGSERIAL PRIMARY KEY,
  item_id BIGINT NOT NULL REFERENCES items(id) ON DELETE CASCADE,
  warehouse_id BIGINT NOT NULL REFERENCES warehouses(id) ON DELETE CASCADE,
  quantity INTEGER NOT NULL DEFAULT 0,
  UNIQUE (item_id, warehouse_id)
);

CREATE TABLE IF NOT EXISTS movements (
  id BIGSERIAL PRIMARY KEY,
  type VARCHAR(20) NOT NULL, -- IN | OUT | TRANSFER
  item_id BIGINT NOT NULL REFERENCES items(id),
  from_warehouse_id BIGINT REFERENCES warehouses(id),
  to_warehouse_id BIGINT REFERENCES warehouses(id),
  quantity INTEGER NOT NULL,
  note VARCHAR(240),
  created_at TIMESTAMP NOT NULL DEFAULT NOW()
);
