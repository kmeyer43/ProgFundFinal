# Personal Budget Tracker

**Course:** Python Data Programming  
**Final project:** Personal Budget Tracker

A menu-driven Python program for recording expenses and tracking spending against a fixed monthly budget. It stores entries locally in SQLite and lets you view, add, and delete expenses. Budget messages show whether the total is below, near, or above the limit.

## How to run

Requires **Python 3** (no third-party packages).

1. Download or clone this repository.
2. Open a terminal in the project folder.
3. Run:

   ```bash
   python ui.py
   ```

   On systems that use `python3` instead, run `python3 ui.py`.

4. Follow the numbered menu. The database file `expenses.sqlite` is created automatically the first time an expense-related action opens the database.

## Project files

- `ui.py` — text menu and user input
- `business.py` — expense totals, input conversion, and budget-status logic
- `db.py` — SQLite connection, table setup, and expense queries

## Skills demonstrated

Python modules and functions, loops, conditional logic, list processing, formatting, exception handling, and SQLite database operations using parameterized queries.

## Notes

- The budget limit is **$500.00**, set by `BUDGET_LIMIT` in `business.py`.
- The budget total is calculated from all records currently in the local database; the program does not separately filter by calendar month.
- `expenses.sqlite` is a local data file and is intentionally not published in this repository. The app creates a new database automatically when run.
