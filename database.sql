
-- DT FASHION DATABASE
-- Diseñando con Tiki

CREATE TABLE IF NOT EXISTS designs (
    id INTEGER PRIMARY KEY AUTOINCREMENT,

    owner TEXT NOT NULL,

    name TEXT NOT NULL,

    garment TEXT NOT NULL,

    color TEXT NOT NULL,

    fabric TEXT NOT NULL,

    length TEXT NOT NULL,

    cut TEXT NOT NULL,

    pattern TEXT NOT NULL,

    created_at TEXT NOT NULL
        DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX IF NOT EXISTS idx_designs_owner
ON designs (owner, id);
