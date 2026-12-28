-- TRIBE backend · D1 (SQLite). Free tier. One row per member, one image per member at fixed veil levels.
CREATE TABLE IF NOT EXISTS members (
  id TEXT PRIMARY KEY,
  key_hash TEXT NOT NULL,
  handle TEXT NOT NULL DEFAULT '',
  arc INTEGER NOT NULL,
  state TEXT NOT NULL DEFAULT 'STABILIZE',
  h REAL,
  reading_at INTEGER NOT NULL DEFAULT 0,
  lens TEXT NOT NULL DEFAULT '{}',
  created_at INTEGER NOT NULL
);
CREATE TABLE IF NOT EXISTS faces (
  member TEXT NOT NULL,
  level INTEGER NOT NULL,          -- clarity in hundredths: 10, 15, 20 ... 100
  mime TEXT NOT NULL,
  data TEXT NOT NULL,              -- base64
  PRIMARY KEY (member, level)
);
CREATE TABLE IF NOT EXISTS links (
  a TEXT NOT NULL, b TEXT NOT NULL, -- a asked b
  kind TEXT NOT NULL,               -- core | pi | date
  status TEXT NOT NULL,             -- pending | accepted
  at INTEGER NOT NULL,
  PRIMARY KEY (a, b)
);
CREATE TABLE IF NOT EXISTS blooms (
  id TEXT PRIMARY KEY, member TEXT NOT NULL, audience TEXT NOT NULL, target TEXT, line TEXT NOT NULL DEFAULT '',
  full INTEGER NOT NULL DEFAULT 0, at INTEGER NOT NULL, until INTEGER NOT NULL
);
CREATE TABLE IF NOT EXISTS activity (
  id TEXT PRIMARY KEY, to_member TEXT NOT NULL, from_member TEXT NOT NULL, kind TEXT NOT NULL, ref TEXT, text TEXT NOT NULL DEFAULT '', at INTEGER NOT NULL
);
CREATE INDEX IF NOT EXISTS act_to ON activity (to_member, at);
CREATE INDEX IF NOT EXISTS bloom_member ON blooms (member, until);
CREATE INDEX IF NOT EXISTS links_b ON links (b);
CREATE TABLE IF NOT EXISTS tunes (
  id TEXT PRIMARY KEY, a TEXT NOT NULL, b TEXT NOT NULL,   -- a asked b to tune in
  created INTEGER NOT NULL, at INTEGER NOT NULL DEFAULT 0, -- at: shared start, set when b joins
  until INTEGER NOT NULL, ended INTEGER NOT NULL DEFAULT 0
);
CREATE INDEX IF NOT EXISTS tunes_a ON tunes(a);
CREATE INDEX IF NOT EXISTS tunes_b ON tunes(b);
CREATE TABLE IF NOT EXISTS posts (
  id TEXT PRIMARY KEY, room TEXT NOT NULL,   -- ch:<channel> or dm:<id>:<id> (sorted)
  member TEXT NOT NULL, text TEXT NOT NULL, at INTEGER NOT NULL
);
CREATE INDEX IF NOT EXISTS posts_room ON posts(room, at);
CREATE INDEX IF NOT EXISTS posts_member ON posts(member, at);
CREATE TABLE IF NOT EXISTS blocks (
  a TEXT NOT NULL, b TEXT NOT NULL, at INTEGER NOT NULL, PRIMARY KEY (a, b)   -- a blocked b
);
CREATE INDEX IF NOT EXISTS blocks_b ON blocks(b);
CREATE TABLE IF NOT EXISTS reports (
  id TEXT PRIMARY KEY, reporter TEXT NOT NULL, member TEXT NOT NULL, reason TEXT NOT NULL DEFAULT '', at INTEGER NOT NULL, status TEXT NOT NULL DEFAULT 'open'
);
CREATE INDEX IF NOT EXISTS reports_member ON reports(member, at);
