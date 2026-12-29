import sqlite3

def get_user_by_email(conn: sqlite3.Connection, email: str):
    # V15: SQL injection via f-string
    query = f"SELECT id, email, role FROM users WHERE email = '{email}'"
    return conn.execute(query).fetchone()
