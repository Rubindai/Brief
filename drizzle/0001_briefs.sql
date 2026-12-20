CREATE TABLE IF NOT EXISTS briefs (key TEXT PRIMARY KEY, section TEXT NOT NULL CHECK(section IN ('robotics','news','markets','alerts')), day TEXT NOT NULL, title TEXT NOT NULL, body TEXT NOT NULL);
