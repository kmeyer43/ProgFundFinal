import db

# CONSTANT: The monthly budget limit
BUDGET_LIMIT = 500.00


def get_all_expenses():
    """Pass-through function to get data from db layer."""
    return db.get_expenses()


def add_new_expense(category, description, amount):
    """Validates data before sending to db layer."""
    # Ensure amount is a float before adding
    try:
        amount_float = float(amount)
        # Calls the function in db.py (which IS named add_expense)
        db.add_expense(category, description, amount_float)
        return True
    except ValueError:
        return False


def remove_expense(expense_id):
    """Pass-through function to delete data."""
    db.delete_expense(expense_id)


def calculate_total(expenses):
    """Calculates the total sum of all expenses."""
    total = 0.0
    # expenses is a list of tuples: (id, category, description, amount)
    # amount is at index 3
    for expense in expenses:
        total += expense[3]
    return total


def get_budget_status(total_spent):
    """
    Complex Decision Construct:
    Determines the warning level based on total spent vs budget.
    """
    remaining = BUDGET_LIMIT - total_spent

    # 1. Check if over budget
    if total_spent > BUDGET_LIMIT:
        return f"CRITICAL: You are over budget by ${abs(remaining):.2f}!"

    # 2. Check if close to budget (90% threshold)
    elif total_spent >= (BUDGET_LIMIT * 0.90):
        return f"WARNING: You are very close to your limit. Remaining: ${remaining:.2f}"

    # 3. Safe zone
    else:
        return f"Status: Good. You have ${remaining:.2f} left to spend."