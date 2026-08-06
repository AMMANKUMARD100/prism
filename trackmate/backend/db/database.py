import sqlite3
import os

DB_FILE = os.path.join(os.path.dirname(__file__), "trackmate.db")

def get_db():
    conn = sqlite3.connect(DB_FILE, check_same_thread=False)
    conn.row_factory = sqlite3.Row
    return conn

def init_db():
    conn = get_db()
    cursor = conn.cursor()
    
    # Create Events Table
    cursor.execute("""
    CREATE TABLE IF NOT EXISTS events (
        id TEXT PRIMARY KEY,
        title TEXT NOT NULL,
        company TEXT NOT NULL,
        platform TEXT NOT NULL,
        type TEXT NOT NULL,
        round TEXT NOT NULL,
        deadline TEXT NOT NULL,
        status TEXT NOT NULL,
        themeOrRole TEXT,
        isTeam INTEGER DEFAULT 0,
        link TEXT,
        notes TEXT,
        data_json TEXT
    );
    """)

    # Create Memory Profile Table
    cursor.execute("""
    CREATE TABLE IF NOT EXISTS memory_profile (
        id TEXT PRIMARY KEY,
        streak INTEGER DEFAULT 4,
        completed_tasks INTEGER DEFAULT 18,
        data_json TEXT
    );
    """)

    conn.commit()
    conn.close()

# Initialize DB tables on import
init_db()
