import sqlite3
import json
import time
from pathlib import Path

DB_PATH = Path(__file__).parent / "cache.sqlite"


def init_db():
	conn = sqlite3.connect(DB_PATH)
	conn.execute(
		"""
		CREATE TABLE IF NOT EXISTS cache (
			key TEXT PRIMARY KEY,
			value TEXT NOT NULL,
			expires_at INTEGER
		)
		"""
	)
	conn.commit()
	conn.close()


def cache_get(key: str):
	try:
		conn = sqlite3.connect(DB_PATH)
		cur = conn.execute("SELECT value, expires_at FROM cache WHERE key = ?", (key,))
		row = cur.fetchone()
		conn.close()
		if not row:
			return None
		value, expires_at = row
		if expires_at and expires_at < int(time.time()):
			cache_delete(key)
			return None
		return json.loads(value)
	except Exception:
		return None


def cache_set(key: str, value, ttl_seconds: int = 300):
	try:
		expires_at = int(time.time()) + ttl_seconds if ttl_seconds else None
		conn = sqlite3.connect(DB_PATH)
		conn.execute(
			"REPLACE INTO cache (key, value, expires_at) VALUES (?, ?, ?)",
			(key, json.dumps(value), expires_at),
		)
		conn.commit()
		conn.close()
	except Exception:
		pass


def cache_delete(key: str):
	try:
		conn = sqlite3.connect(DB_PATH)
		conn.execute("DELETE FROM cache WHERE key = ?", (key,))
		conn.commit()
		conn.close()
	except Exception:
		pass
