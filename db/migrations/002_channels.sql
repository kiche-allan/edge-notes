-- Readers pick which sections they get.
ALTER TABLE subscribers
  ADD COLUMN IF NOT EXISTS channels TEXT[] NOT NULL DEFAULT '{tech,health,music,lifestyle,signals}';
