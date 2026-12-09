
const form = document.getElementById("transactionForm");
const description = document.getElementById("description");
const amount = document.getElementById("amount");
const type = document.getElementById("type");
const category = document.getElementById("category");
const date = document.getElementById("date");
const transactionList = document.getElementById("transactionList");
const errorMessage = document.getElementById("errorMessage");

let transactions = JSON.parse(localStorage.getItem("transactions")) || [];

// Set today's date
date.value = new Date().toISOString().split("T")[0];

// Save transactions
function saveTransactions() {
    localStorage.setItem("transactions", JSON.stringify(transactions));
}

// Update summary cards
function updateSummary() {
    const totalIncome = transactions
        .filter(t => t.type === "income")
        .reduce((sum, t) => sum + t.amount, 0);

    const totalExpense = transactions
        .filter(t => t.type === "expense")
        .reduce((sum, t) => sum + t.amount, 0);

    document.getElementById("totalIncome").textContent =
        "₹" + totalIncome.toFixed(2);

    document.getElementById("totalExpense").textContent =
        "₹" + totalExpense.toFixed(2);

    document.getElementById("balance").textContent =
        "₹" + (totalIncome - totalExpense).toFixed(2);
}

// Display transactions
function displayTransactions() {
    transactionList.innerHTML = "";

    const filterValue = document.getElementById("filter").value;

    const filteredTransactions = transactions.filter(t =>
        filterValue === "all" || t.type === filterValue
    );

    if (filteredTransactions.length === 0) {
        transactionList.innerHTML =
            '<p class="empty">No transactions found!</p>';
    }

    filteredTransactions.forEach(t => {
        const item = document.createElement("div");
        item.className = "transaction";

        const details = document.createElement("div");

        const heading = document.createElement("h4");
        heading.textContent = t.description;

        const info = document.createElement("small");
        info.textContent = `${t.category} | ${t.date}`;

        details.append(heading, info);

        const right = document.createElement("div");

        const price = document.createElement("span");
        price.className = t.type === "income"
            ? "income-text"
            : "expense-text";

        price.textContent =
            `${t.type === "income" ? "+" : "-"}₹${t.amount.toFixed(2)}`;

        const deleteBtn = document.createElement("button");
        deleteBtn.className = "delete-btn";
        deleteBtn.textContent = "Delete";

        deleteBtn.addEventListener("click", () => {
            deleteTransaction(t.id);
        });

        right.append(price, document.createTextNode(" "), deleteBtn);
        item.append(details, right);

        transactionList.appendChild(item);
    });

    updateSummary();
}

// Add transaction
form.addEventListener("submit", function(e) {
    e.preventDefault();

    const desc = description.value.trim();
    const amt = Number(amount.value);

    if (!desc || !amount.value || !type.value ||
        !category.value || !date.value) {
        errorMessage.textContent = "Please fill all fields.";
        return;
    }

    if (!Number.isFinite(amt) || amt <= 0) {
        errorMessage.textContent =
            "Amount must be a positive number.";
        return;
    }

    if (Number.isNaN(Date.parse(date.value))) {
        errorMessage.textContent = "Please enter a valid date.";
        return;
    }

    const transaction = {
        id: Date.now().toString() + Math.random().toString(36).slice(2),
        description: desc,
        amount: amt,
        type: type.value,
        category: category.value,
        date: date.value
    };

    transactions.push(transaction);

    saveTransactions();
    displayTransactions();

    form.reset();
    date.value = new Date().toISOString().split("T")[0];
    errorMessage.textContent = "";
});

// Delete transaction
function deleteTransaction(id) {
    transactions = transactions.filter(t => t.id !== id);

    saveTransactions();
    displayTransactions();
}

// Filter transactions
document.getElementById("filter").addEventListener("change", () => {
    displayTransactions();
});

// Dark / Light Mode
document.getElementById("themeBtn").addEventListener("click", () => {
    document.body.classList.toggle("dark");

    const isDark = document.body.classList.contains("dark");

    document.getElementById("themeBtn").textContent =
        isDark ? "☀️ Light Mode" : "🌙 Dark Mode";

    localStorage.setItem("darkMode", isDark);
});

// Restore theme
if (localStorage.getItem("darkMode") === "true") {
    document.body.classList.add("dark");
    document.getElementById("themeBtn").textContent = "☀️ Light Mode";
}

// Export CSV
document.getElementById("exportBtn").addEventListener("click", () => {
    if (transactions.length === 0) {
        alert("No transactions to export!");
        return;
    }

    const headers = ["Description", "Amount", "Type", "Category", "Date"];

    const rows = transactions.map(t => [
        t.description, t.amount, t.type, t.category, t.date
    ]);

    const csv = [headers, ...rows]
        .map(row => row.map(value =>
            `"${String(value).replace(/"/g, '""')}"`
        ).join(","))
        .join("\n");

    const blob = new Blob(["\uFEFF" + csv], {
        type: "text/csv;charset=utf-8;"
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "transactions.csv";
    link.click();

    URL.revokeObjectURL(url);
});

// Initial display
displayTransactions();
