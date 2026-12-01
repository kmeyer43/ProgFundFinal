import business


def display_menu():
    print("\n--- PERSONAL BUDGET TRACKER ---")
    print("1. View Expenses")
    print("2. Add New Expense")
    print("3. Delete Expense")
    print("4. Check Budget Status")
    print("5. Exit")


def display_expenses(expenses):
    print("\n{:<5} {:<15} {:<20} {:<10}".format("ID", "Category", "Description", "Amount"))
    print("-" * 55)

    if not expenses:
        print("No expenses found.")
    else:
        for row in expenses:
            # Row format: (id, category, description, amount)
            # We format amount as currency
            print("{:<5} {:<15} {:<20} ${:<10.2f}".format(row[0], row[1], row[2], row[3]))


def main():
    while True:
        display_menu()
        choice = input("Enter your choice: ")

        if choice == "1":
            # List Requirement: Getting a list from business layer
            data = business.get_all_expenses()
            display_expenses(data)

            # Show total at bottom
            total = business.calculate_total(data)
            print("-" * 55)
            print(f"Total Spent: ${total:.2f}")

        elif choice == "2":
            cat = input("Enter Category (Food, Rent, etc.): ")
            desc = input("Enter Description: ")
            amt = input("Enter Amount: ")

            if business.add_new_expense(cat, desc, amt):
                print("Expense added successfully!")
            else:
                print("Error: Amount must be a number.")

        elif choice == "3":
            # Show list first so they know the ID
            data = business.get_all_expenses()
            display_expenses(data)

            try:
                ex_id = int(input("\nEnter ID of expense to delete: "))
                business.remove_expense(ex_id)
                print("Expense deleted.")
            except ValueError:
                print("Error: ID must be a number.")

        elif choice == "4":
            # Complex Decision Requirement: Calling the logic function
            data = business.get_all_expenses()
            total = business.calculate_total(data)
            status_message = business.get_budget_status(total)
            print("\n*** BUDGET ALERT ***")
            print(status_message)

        elif choice == "5":
            print("Exiting program...")
            break

        else:
            print("Invalid choice. Please try again.")


if __name__ == "__main__":
    main()