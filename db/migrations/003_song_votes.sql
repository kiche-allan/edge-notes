-- Readers vote for the next song on the guitar. One vote per reader per song.
CREATE TABLE IF NOT EXISTS song_votes (
  song_id    TEXT NOT NULL,
  voter      TEXT NOT NULL,          -- salted hash of IP + browser, never the raw address
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  PRIMARY KEY (song_id, voter)
);

-- Lens is a channel too: new subscribers get it by default.
ALTER TABLE subscribers ALTER COLUMN channels SET DEFAULT '{tech,health,music,lens,lifestyle,signals}';
