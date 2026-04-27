CREATE TABLE IF NOT EXISTS records (
    id          SERIAL PRIMARY KEY,
    nickname_id INTEGER      NOT NULL REFERENCES nicknames(id),
    flavor_id   INTEGER      NOT NULL REFERENCES flavors(id),
    angel       angel_type   NOT NULL,
    eaten_at    DATE         NOT NULL,
    created_at  TIMESTAMPTZ  NOT NULL DEFAULT NOW(),
    updated_at  TIMESTAMPTZ  NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_records_nickname_id ON records(nickname_id);
CREATE INDEX IF NOT EXISTS idx_records_eaten_at    ON records(eaten_at);
