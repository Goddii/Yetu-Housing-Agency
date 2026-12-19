CREATE TABLE IF NOT EXISTS properties (
    id text PRIMARY KEY,
    title text NOT NULL,
    price integer NOT NULL DEFAULT 0,
    location text NOT NULL,
    beds integer NOT NULL DEFAULT 0,
    baths integer NOT NULL DEFAULT 0,
    sqft integer NOT NULL DEFAULT 0,
    type text NOT NULL DEFAULT 'house',
    image text NOT NULL,
    featured boolean NOT NULL DEFAULT false,
    description text NOT NULL DEFAULT '',
    created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS agents (
    id text PRIMARY KEY,
    name text NOT NULL,
    role text,
    agency text,
    email text,
    phone text,
    avatar text,
    service_areas text[] DEFAULT '{}',
    years_experience integer DEFAULT 0,
    total_listings integer DEFAULT 0,
    rating numeric(2, 1),
    languages text[] DEFAULT '{}',
    description text,
    listings jsonb DEFAULT '[]'::jsonb
);

CREATE TABLE IF NOT EXISTS contacts (
    id text PRIMARY KEY,
    name text NOT NULL,
    email text NOT NULL,
    subject text,
    message text NOT NULL,
    date text
);
