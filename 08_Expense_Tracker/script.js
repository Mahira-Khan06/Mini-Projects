const $ = id => document.getElementById(id);

const form = $("transactionForm");
const transactionList = $("transactionList");

const categories = [
    "Food",
    "Shopping",
    "Transport",
    "Bills",
    "Personal",
    "Education",
    "Other"
];

let transactions = JSON.parse(
    localStorage.getItem("transactions")
) || [];

let budgets = JSON.parse(
    localStorage.getItem("budgets")
) || {};

let editingId = null;

let categoryChart = null;
let monthlyChart = null;

function getLocalDate() {
    const now = new Date();
    const offset = now.getTimezoneOffset();

    return new Date(now.getTime() - offset * 60000)
        .toISOString()
        .split("T")[0];
}

$("date").value = getLocalDate();

$("today").textContent = new Date().toLocaleDateString(
    "en-IN",
    {
        day: "numeric",
        month: "long",
        year: "numeric"
    }
);

renderApp();

form.addEventListener("submit", function(event) {

    event.preventDefault();

    const title = $("title").value.trim();
    const amount = Number($("amount").value);
    const category = $("category").value;
    const date = $("date").value;

    const type = document.querySelector(
        'input[name="type"]:checked'
    ).value;

    if (!title || !Number.isFinite(amount) || amount <= 0 || !date) {
        showStatus("Please enter valid transaction details.");
        return;
    }

    if (editingId !== null) {

        updateTransaction(
            editingId,
            title,
            amount,
            category,
            date,
            type
        );

    } else {

        addTransaction(
            title,
            amount,
            category,
            date,
            type
        );
    }

    form.reset();

    $("date").value = getLocalDate();

    editingId = null;

    $("submitBtn").textContent = "Add Transaction";
    $("cancelEdit").hidden = true;

    renderApp();

    showStatus("Transaction saved successfully.");
});

function addTransaction(title, amount, category, date, type) {

    const transaction = {
        id: Date.now(),
        title: title,
        amount: amount,
        category: category,
        date: date,
        type: type
    };

    transactions.push(transaction);

    saveData();
}

function updateTransaction(id, title, amount, category, date, type) {

    transactions = transactions.map(function(item) {

        if (item.id === id) {

            return {
                ...item,
                title: title,
                amount: amount,
                category: category,
                date: date,
                type: type
            };
        }

        return item;
    });

    saveData();
}

function editTransaction(id) {

    const item = transactions.find(
        transaction => transaction.id === id
    );

    if (!item) return;

    $("title").value = item.title;
    $("amount").value = item.amount;
    $("category").value = item.category;
    $("date").value = item.date;

    document.querySelector(
        `input[name="type"][value="${item.type}"]`
    ).checked = true;

    editingId = id;

    $("submitBtn").textContent = "Update Transaction";
    $("cancelEdit").hidden = false;

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}

$("cancelEdit").addEventListener("click", function() {

    editingId = null;

    form.reset();

    $("date").value = getLocalDate();

    $("submitBtn").textContent = "Add Transaction";
    $("cancelEdit").hidden = true;

    showStatus("Editing cancelled.");
});


// DELETE TRANSACTION

function deleteTransaction(id) {

    transactions = transactions.filter(
        item => item.id !== id
    );

    saveData();

    renderApp();

    showStatus("Transaction deleted.");
}

function renderTransactions() {

    transactionList.innerHTML = "";

    const searchText = $("search").value.toLowerCase();
    const selectedCategory = $("filterCategory").value;

    const filteredTransactions = transactions

        .filter(item =>
            item.title.toLowerCase().includes(searchText)
        )

        .filter(item =>
            selectedCategory === "All" ||
            item.category === selectedCategory
        )

        .sort((a, b) =>
            new Date(b.date) - new Date(a.date)
        );

    $("emptyMessage").style.display =
        filteredTransactions.length === 0 ? "block" : "none";

    filteredTransactions.forEach(function(item) {

        const row = document.createElement("tr");

        const titleCell = document.createElement("td");
        titleCell.textContent = item.title;

        const categoryCell = document.createElement("td");
        categoryCell.textContent = item.category;

        const dateCell = document.createElement("td");

        dateCell.textContent = new Date(
            item.date + "T00:00:00"
        ).toLocaleDateString("en-IN");

        const amountCell = document.createElement("td");

        amountCell.textContent =
            (item.type === "income" ? "+ " : "- ") +
            formatMoney(item.amount);

        amountCell.className =
            item.type === "income"
                ? "amount-income"
                : "amount-expense";

        const actionCell = document.createElement("td");

        const actions = document.createElement("div");
        actions.className = "action-buttons";

        const editBtn = document.createElement("button");

        editBtn.textContent = "Edit";

        editBtn.addEventListener("click", function() {
            editTransaction(item.id);
        });

        const deleteBtn = document.createElement("button");

        deleteBtn.textContent = "Delete";
        deleteBtn.className = "delete-btn";

        deleteBtn.addEventListener("click", function() {
            deleteTransaction(item.id);
        });

        actions.append(editBtn, deleteBtn);
        actionCell.appendChild(actions);

        row.append(
            titleCell,
            categoryCell,
            dateCell,
            amountCell,
            actionCell
        );

        transactionList.appendChild(row);
    });
}

function updateSummary() {

    const totalIncome = transactions

        .filter(item => item.type === "income")

        .reduce(
            (total, item) => total + item.amount,
            0
        );

    const totalExpenses = transactions

        .filter(item => item.type === "expense")

        .reduce(
            (total, item) => total + item.amount,
            0
        );

    const balance = totalIncome - totalExpenses;

    $("income").textContent = formatMoney(totalIncome);
    $("expenses").textContent = formatMoney(totalExpenses);
    $("balance").textContent = formatMoney(balance);
}

function renderCategories() {

    const categoryTotals = {};

    transactions

        .filter(item => item.type === "expense")

        .forEach(item => {

            categoryTotals[item.category] =
                (categoryTotals[item.category] || 0) + item.amount;
        });

    const labels = Object.keys(categoryTotals);
    const values = Object.values(categoryTotals);

    const colors = [
        "#304C1C",
        "#526531",
        "#758B50",
        "#96A973",
        "#B9C798",
        "#C47A5C",
        "#DCE7BE"
    ];

    if (categoryChart) {
        categoryChart.destroy();
    }

    categoryChart = new Chart($("categoryChart"), {

        type: "doughnut",

        data: {
            labels: labels,

            datasets: [{
                data: values,
                backgroundColor: colors,
                borderWidth: 2,
                borderColor: "#F8F8E9",
                hoverOffset: 8
            }]
        },

        options: {
            responsive: true,
            maintainAspectRatio: false,

            plugins: {

                legend: {
                    position: "bottom"
                },

                tooltip: {
                    callbacks: {

                        label: function(context) {

                            const total = context.dataset.data.reduce(
                                (sum, value) => sum + value,
                                0
                            );

                            const percentage =
                                (context.raw / total * 100).toFixed(1);

                            return `${context.label}: ${formatMoney(context.raw)} (${percentage}%)`;
                        }
                    }
                }
            }
        }
    });
}

function renderMonthlyChart() {

    const labels = [];
    const monthlyTotals = [];

    const today = new Date();

    for (let i = 5; i >= 0; i--) {

        const date = new Date(
            today.getFullYear(),
            today.getMonth() - i,
            1
        );

        const monthKey =
            `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}`;

        labels.push(
            date.toLocaleDateString("en-IN", {
                month: "short"
            })
        );

        const total = transactions

            .filter(item =>
                item.type === "expense" &&
                item.date.slice(0, 7) === monthKey
            )

            .reduce(
                (sum, item) => sum + item.amount,
                0
            );

        monthlyTotals.push(total);
    }

    if (monthlyChart) {
        monthlyChart.destroy();
    }

    monthlyChart = new Chart($("monthlyChart"), {

        type: "bar",

        data: {
            labels: labels,

            datasets: [{
                label: "Monthly Expenses",
                data: monthlyTotals,
                backgroundColor: "#758B50",
                borderRadius: 6,
                maxBarThickness: 40
            }]
        },

        options: {
            responsive: true,
            maintainAspectRatio: false,

            plugins: {
                legend: {
                    display: false
                }
            },

            scales: {

                y: {
                    beginAtZero: true,

                    ticks: {
                        callback: value => "₹" + value
                    }
                }
            }
        }
    });
}

$("budgetForm").addEventListener("submit", function(event) {

    event.preventDefault();

    const category = $("budgetCategory").value;
    const amount = Number($("budgetAmount").value);

    if (!Number.isFinite(amount) || amount <= 0) {
        showStatus("Enter a valid budget amount.");
        return;
    }

    budgets[category] = amount;

    localStorage.setItem(
        "budgets",
        JSON.stringify(budgets)
    );

    $("budgetAmount").value = "";

    renderBudget();

    showStatus(`${category} budget saved.`);
});

function renderBudget() {

    const currentMonth = getLocalDate().slice(0, 7);

    const monthlyExpenses = transactions.filter(item =>
        item.type === "expense" &&
        item.date.slice(0, 7) === currentMonth
    );

    $("budgetMonth").textContent =
        new Date().toLocaleDateString("en-IN", {
            month: "long",
            year: "numeric"
        });

    const container = $("budgetStatus");

    container.innerHTML = "";

    const budgetCategories = Object.keys(budgets);

    if (budgetCategories.length === 0) {

        container.textContent =
            "No category budgets yet. Set your first budget above.";

        return;
    }

    budgetCategories.forEach(function(category) {

        const limit = budgets[category];

        const spent = monthlyExpenses

            .filter(item => item.category === category)

            .reduce(
                (sum, item) => sum + item.amount,
                0
            );

        const remaining = limit - spent;

        const percentage = (spent / limit) * 100;

        const exceeded = percentage > 100;
        const row = document.createElement("div");
        row.className = "budget-status-row";
        const info = document.createElement("div");
        info.className = "budget-info";

        const name = document.createElement("strong");
        name.textContent = category;

        const amount = document.createElement("span");

        amount.textContent =
            `${formatMoney(spent)} / ${formatMoney(limit)}`;

        info.append(name, amount);

        const track = document.createElement("div");
        track.className = "budget-progress";

        const fill = document.createElement("div");
        fill.className = "budget-progress-fill";

        fill.style.width = Math.min(percentage, 100) + "%";

        if (exceeded) {
            fill.classList.add("warning");
        }

        track.appendChild(fill);

        const message = document.createElement("p");
        message.className = "budget-message";

        if (exceeded) {

            message.textContent =
                `Over budget by ${formatMoney(Math.abs(remaining))}`;

            message.classList.add("warning");

        } else {

            message.textContent =
                `${formatMoney(remaining)} remaining · ${percentage.toFixed(1)}% used`;
        }

        row.append(info, track, message);

        container.appendChild(row);
    });
}

$("search").addEventListener("input", renderTransactions);

$("filterCategory").addEventListener("change", renderTransactions);

function saveData() {

    localStorage.setItem(
        "transactions",
        JSON.stringify(transactions)
    );
}

function formatMoney(amount) {

    return "₹" + amount.toLocaleString("en-IN", {
        maximumFractionDigits: 2
    });
}

function showStatus(message) {
    $("status").textContent = message;
}

function renderApp() {

    updateSummary();

    renderTransactions();

    renderCategories();

    renderMonthlyChart();

    renderBudget();
}
