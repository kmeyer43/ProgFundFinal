import sqlite3

DB_FILE = "expenses.sqlite"


def connect():
    """Connects to the database and creates the table if it doesn't exist."""
    try:
        conn = sqlite3.connect(DB_FILE)
        cursor = conn.cursor()

        # Create the table if it doesn't exist
        # We use REAL for amount to store dollars and cents
        cursor.execute('''
                       CREATE TABLE IF NOT EXISTS expenses
                       (
                           id
                           INTEGER
                           PRIMARY
                           KEY,
                           category
                           TEXT,
                           description
                           TEXT,
                           amount
                           REAL
                       )
                       ''')
        conn.commit()
        return conn
    except sqlite3.Error as e:
        print(f"Database error: {e}")
        return None


def get_expenses():
    """Retrieves all expenses from the database as a list of tuples."""
    conn = connect()
    if conn:
        cursor = conn.cursor()
        cursor.execute("SELECT id, category, description, amount FROM expenses")
        expenses = cursor.fetchall()
        conn.close()
        return expenses
    else:
        return []


def add_expense(category, description, amount):
    """Inserts a new expense into the database."""
    conn = connect()
    if conn:
        cursor = conn.cursor()
        cursor.execute("INSERT INTO expenses (category, description, amount) VALUES (?, ?, ?)",
                       (category, description, amount))
        conn.commit()
        conn.close()


def delete_expense(expense_id):
    """Deletes an expense by its ID."""
    conn = connect()
    if conn:
        cursor = conn.cursor()
        cursor.execute("DELETE FROM expenses WHERE id = ?", (expense_id,))
        conn.commit()
        conn.close()