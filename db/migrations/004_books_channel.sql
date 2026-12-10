-- Books is the seventh channel: new subscribers get it by default.
ALTER TABLE subscribers ALTER COLUMN channels SET DEFAULT '{tech,health,music,lens,books,lifestyle,signals}';
