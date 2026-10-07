-- New project: creates the table with every column.
CREATE TABLE IF NOT EXISTS rsvps (
  id SERIAL PRIMARY KEY,
  name TEXT NOT NULL,
  attending BOOLEAN NOT NULL,
  guess TEXT,
  comments TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Already created the table earlier? Run this too to add the new column:
ALTER TABLE rsvps ADD COLUMN IF NOT EXISTS guess TEXT;

-- Handy queries:
-- SELECT name, attending, guess, comments FROM rsvps ORDER BY created_at DESC;
-- SELECT attending, COUNT(*) FROM rsvps GROUP BY attending;
-- SELECT guess, COUNT(*) FROM rsvps GROUP BY guess;
