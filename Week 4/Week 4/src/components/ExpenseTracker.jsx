import { useState } from "react";

const CATEGORIES = [
  "Food & Beverage",
  "Shopping",
  "Bills",
  "Entertainment",
  "Transport",
];

function ExpenseTracker() {
  const [expenses, setExpenses] = useState([]);
  const [inputDesc, setInputDesc] = useState("");
  const [inputAmount, setInputAmount] = useState("");
  const [inputCategory, setInputCategory] = useState(CATEGORIES[0]);
  const [filterCategory, setFilterCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  /*add new expenses*/
  const addExpenses = () => {
    if (
      inputDesc.trim() &&
      inputCategory.trim() &&
      inputAmount &&
      !isNaN(inputAmount)
    ) {
      setExpenses((prevExpense) => [
        ...prevExpense,
        {
          id: Date.now(),
          desc: inputDesc.trim(),
          category: inputCategory,
          amount: Number(inputAmount),
        },
      ]);
      setInputDesc("");
      setInputCategory(CATEGORIES[0]);
      setInputAmount("");
    }
  };
  /* Delete expense*/
  const deleteExpenses = (id) => {
    setExpenses((prevExpenses) =>
      prevExpenses.filter((expense) => expense.id !== id),
    );
  };

  const filteredExpenses =
    filterCategory === "All"
      ? expenses
      : expenses.filter((expense) => expense.category === filterCategory);

  /* Display total expenses*/
  const totalExpenses = expenses.reduce(
    (sum, expense) => sum + (Number(expense.amount) || 0),
    0,
  );

  return (
    <div
      style={{
        maxWidth: "500px",
        margin: "20px auto",
        fontFamily: "sans-serif",
      }}
    >
      <h2>Expense Tracker</h2>

      <div style={{ display: "flex", gap: "8px", marginBottom: "16px" }}>
        <input
          type="text"
          placeholder="Expense description"
          value={inputDesc}
          onChange={(e) => setInputDesc(e.target.value)}
        />
        <select
          value={inputCategory}
          onChange={(e) => setInputCategory(e.target.value)}
        >
          {CATEGORIES.map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>

        <input
          type="number"
          placeholder="Amount"
          value={inputAmount}
          onChange={(e) => setInputAmount(e.target.value)}
        />
        <button onClick={addExpenses}>Add</button>
      </div>

      {/* Filters & Search Section */}
      <div style={{ display: "flex", gap: "12px", marginBottom: "16px" }}>
        {/* Search Input */}
        <input
          type="text"
          placeholder="🔍 Search description..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          style={{ flex: 1 }}
        />

        {/* Category Filter */}
        <select
          value={filterCategory}
          onChange={(e) => setFilterCategory(e.target.value)}
        >
          <option value="All">All Categories</option>
          {CATEGORIES.map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>
      </div>

      {/* 🟡 CHANGE THIS: Map over `filteredExpenses` instead of `expenses` */}
      <ul style={{ listStyle: "none", padding: 0 }}>
        {filteredExpenses.map((expense) => (
          <li
            key={expense.id}
            style={{
              display: "flex",
              justifyContent: "space-between",
              marginBottom: "8px",
            }}
          >
            <span>
              {expense.desc} <em>({expense.category})</em> - RM
              {expense.amount.toFixed(2)}
            </span>
            <button onClick={() => deleteExpenses(expense.id)}>Delete</button>
          </li>
        ))}
      </ul>

      <hr />
      <h3>
        Total ({filterCategory}): RM{totalExpenses.toFixed(2)}
      </h3>
    </div>
  );

}
export default ExpenseTracker;
{/* <span>
              {expense.desc} <em>({expense.category})</em> - ${expense.amount.toFixed(2)}
            </span>
            <button onClick={() => deleteExpenses(expense.id)}>Delete</button>
          </li>
        ))}
      </ul>

      <hr />
      <h3>Total Filtered: ${totalExpenses.toFixed(2)}</h3>
    </div>
  ); */}