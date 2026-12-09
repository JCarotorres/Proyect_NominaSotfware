/*
# Create empleados table (single-tenant, no auth)

1. New Tables
- `empleados`
  - `id` (uuid, primary key, auto-generated)
  - `codigo` (text, unique, not null) — employee code shown in the table, e.g. EMP001
  - `tipo_documento` (text, not null) — Cédula, Pasaporte or CE
  - `numero_documento` (text, unique, not null)
  - `nombres` (text, not null)
  - `apellidos` (text, not null)
  - `correo` (text, optional)
  - `telefono` (text, optional)
  - `fecha_ingreso` (date, optional)
  - `departamento` (text, optional)
  - `cargo` (text, optional)
  - `salario` (numeric, optional) — base salary
  - `estado` (text, not null, default 'Activo') — Activo or Inactivo
  - `created_at` (timestamp, auto)

2. Security
- Enable RLS on `empleados`.
- Grant SELECT/INSERT/UPDATE/DELETE to `anon` + `authenticated` (single-tenant app, no sign-in screen; data intentionally shared).
- 4 separate policies allowing anon + authenticated CRUD.

3. Notes
- No user_id column: the app has no authentication, so rows are shared.
- Seed data lives in the app, not here.
*/

CREATE TABLE IF NOT EXISTS empleados (
    id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    codigo text UNIQUE NOT NULL,
    tipo_documento text NOT NULL DEFAULT 'Cédula',
    numero_documento text UNIQUE NOT NULL,
    nombres text NOT NULL,
    apellidos text NOT NULL,
    correo text,
    telefono text,
    fecha_ingreso date,
    departamento text,
    cargo text,
    salario numeric(14, 2),
    estado text NOT NULL DEFAULT 'Activo',
    created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE empleados ENABLE ROW LEVEL SECURITY;

GRANT SELECT, INSERT, UPDATE, DELETE ON empleados TO anon, authenticated;

DROP POLICY IF EXISTS "empleados_select" ON empleados;
CREATE POLICY "empleados_select" ON empleados FOR SELECT
TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "empleados_insert" ON empleados;
CREATE POLICY "empleados_insert" ON empleados FOR INSERT
TO anon, authenticated WITH CHECK (true);

DROP POLICY IF EXISTS "empleados_update" ON empleados;
CREATE POLICY "empleados_update" ON empleados FOR UPDATE
TO anon, authenticated USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "empleados_delete" ON empleados;
CREATE POLICY "empleados_delete" ON empleados FOR DELETE
TO anon, authenticated USING (true);
