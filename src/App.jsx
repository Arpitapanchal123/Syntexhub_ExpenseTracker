import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import "./App.css";

function App() {
  const [expenses, setExpenses] = useState(() => {
    const savedExpenses = localStorage.getItem("expenses");
    return savedExpenses ? JSON.parse(savedExpenses) : [];
  });

  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("Food");
  const [date, setDate] = useState("");
  const [search, setSearch] = useState("");

  const titleInputRef = useRef(null);

  useEffect(() => {
    localStorage.setItem("expenses", JSON.stringify(expenses));
  }, [expenses]);

  useEffect(() => {
    titleInputRef.current?.focus();
  }, []);

  const addExpense = useCallback(
    (event) => {
      event.preventDefault();

      if (!title.trim() || !amount || !date) {
        alert("Please fill all required fields.");
        return;
      }

      const newExpense = {
        id: Date.now(),
        title: title.trim(),
        amount: Number(amount),
        category,
        date,
      };

      setExpenses((previousExpenses) => [
        ...previousExpenses,
        newExpense,
      ]);

      setTitle("");
      setAmount("");
      setCategory("Food");
      setDate("");

      titleInputRef.current?.focus();
    },
    [title, amount, category, date]
  );

  const deleteExpense = useCallback((id) => {
    setExpenses((previousExpenses) =>
      previousExpenses.filter((expense) => expense.id !== id)
    );
  }, []);

  const filteredExpenses = useMemo(() => {
    return expenses.filter((expense) =>
      expense.title.toLowerCase().includes(search.toLowerCase())
    );
  }, [expenses, search]);

  const totalExpense = useMemo(() => {
    return expenses.reduce(
      (total, expense) => total + expense.amount,
      0
    );
  }, [expenses]);

  const foodExpense = useMemo(() => {
    return expenses
      .filter((expense) => expense.category === "Food")
      .reduce((total, expense) => total + expense.amount, 0);
  }, [expenses]);

  const travelExpense = useMemo(() => {
    return expenses
      .filter((expense) => expense.category === "Travel")
      .reduce((total, expense) => total + expense.amount, 0);
  }, [expenses]);

  return (
    <div className="app">
      <header className="header">
        <div>
          <p className="tag">Smart Personal Finance Tracker</p>
          <h1>Expense Tracker</h1>
          <p className="subtitle">
            Keep track of your daily expenses easily.
          </p>
        </div>
      </header>

      <main className="container">
        <section className="summary-grid">
          <div className="summary-card total-card">
            <span>Total Expenses</span>
            <strong>₹{totalExpense.toFixed(2)}</strong>
          </div>

          <div className="summary-card">
            <span>Food</span>
            <strong>₹{foodExpense.toFixed(2)}</strong>
          </div>

          <div className="summary-card">
            <span>Travel</span>
            <strong>₹{travelExpense.toFixed(2)}</strong>
          </div>

          <div className="summary-card">
            <span>Total Records</span>
            <strong>{expenses.length}</strong>
          </div>
        </section>

        <section className="content-grid">
          <div className="card form-card">
            <h2>Add New Expense</h2>

            <form onSubmit={addExpense}>
              <label>Expense Name</label>

              <input
                ref={titleInputRef}
                type="text"
                placeholder="Example: Lunch"
                value={title}
                onChange={(event) => setTitle(event.target.value)}
              />

              <label>Amount</label>

              <input
                type="number"
                placeholder="Example: 250"
                value={amount}
                onChange={(event) => setAmount(event.target.value)}
              />

              <label>Category</label>

              <select
                value={category}
                onChange={(event) => setCategory(event.target.value)}
              >
                <option>Food</option>
                <option>Travel</option>
                <option>Shopping</option>
                <option>Bills</option>
                <option>Education</option>
                <option>Other</option>
              </select>

              <label>Date</label>

              <input
                type="date"
                value={date}
                onChange={(event) => setDate(event.target.value)}
              />

              <button type="submit" className="add-btn">
                + Add Expense
              </button>
            </form>
          </div>

          <div className="card expenses-card">
            <div className="expense-heading">
              <div>
                <h2>My Expenses</h2>
                <p>{filteredExpenses.length} expense(s) found</p>
              </div>

              <input
                className="search"
                type="text"
                placeholder="Search expense..."
                value={search}
                onChange={(event) => setSearch(event.target.value)}
              />
            </div>

            {filteredExpenses.length === 0 ? (
              <div className="empty">
                <div className="empty-icon">🧾</div>
                <h3>No expenses found</h3>
                <p>Add your first expense using the form.</p>
              </div>
            ) : (
              <div className="expense-list">
                {filteredExpenses.map((expense) => (
                  <div className="expense-item" key={expense.id}>
                    <div className="expense-info">
                      <div className="expense-icon">
                        {expense.category === "Food"
                          ? "🍔"
                          : expense.category === "Travel"
                          ? "🚗"
                          : expense.category === "Shopping"
                          ? "🛍️"
                          : expense.category === "Bills"
                          ? "💡"
                          : expense.category === "Education"
                          ? "📚"
                          : "📦"}
                      </div>

                      <div>
                        <h3>{expense.title}</h3>
                        <p>
                          {expense.category} • {expense.date}
                        </p>
                      </div>
                    </div>

                    <div className="expense-right">
                      <strong>₹{expense.amount.toFixed(2)}</strong>

                      <button
                        className="delete-btn"
                        onClick={() => deleteExpense(expense.id)}
                        title="Delete expense"
                      >
                        🗑️
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>
      </main>

      <footer>
        <p>SyntexHub Internship • Expense Tracker Project</p>
      </footer>
    </div>
  );
}

export default App;