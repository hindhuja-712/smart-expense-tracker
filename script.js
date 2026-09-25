console.log("Smart Expense Tracker connected successfully.");

// ================================
// DOM ELEMENTS
// ================================

const transactionForm = document.getElementById("transactionForm");

const typeInput = document.getElementById("type");
const amountInput = document.getElementById("amount");
const categoryInput = document.getElementById("category");
const descriptionInput = document.getElementById("description");
const dateInput = document.getElementById("date");

const submitButton = document.getElementById("submitButton");
const cancelEditButton = document.getElementById("cancelEdit");

const transactionList = document.getElementById("transactionList");

const filterCategory = document.getElementById("filterCategory");
const searchInput = document.getElementById("searchInput");
const resetFilters = document.getElementById("resetFilters");
const clearAll = document.getElementById("clearAll");

const totalIncome = document.getElementById("totalIncome");
const totalExpense = document.getElementById("totalExpense");
const balance = document.getElementById("balance");
const transactionCount = document.getElementById("transactionCount");
const thisMonthExpense = document.getElementById("thisMonthExpense");

const expenseChart = document.getElementById("expenseChart");

const budgetInput = document.getElementById("budgetInput");
const saveBudgetButton = document.getElementById("saveBudget");

const budgetAmount = document.getElementById("budgetAmount");
const budgetSpent = document.getElementById("budgetSpent");
const budgetRemaining = document.getElementById("budgetRemaining");
const budgetProgress = document.getElementById("budgetProgress");
const budgetMessage = document.getElementById("budgetMessage");

const themeToggle = document.getElementById("themeToggle");

const toast = document.getElementById("toast");

const infoModal = document.getElementById("infoModal");
const closeModal = document.getElementById("closeModal");
const modalTitle = document.getElementById("modalTitle");
const modalBody = document.getElementById("modalBody");


// ================================
// DATA
// ================================

let transactions =
    JSON.parse(localStorage.getItem("transactions")) || [];

let monthlyBudget =
    Number(localStorage.getItem("monthlyBudget")) || 0;

let editingIndex = -1;


// ================================
// UTILITY FUNCTIONS
// ================================

function saveTransactions() {
    localStorage.setItem(
        "transactions",
        JSON.stringify(transactions)
    );
}

function formatCurrency(value) {
    return "₹" + Number(value).toLocaleString("en-IN");
}

function showToast(message) {

    toast.textContent = message;

    toast.classList.add("show");

    setTimeout(() => {
        toast.classList.remove("show");
    }, 2500);
}


// ================================
// GET CURRENT MONTH EXPENSE
// ================================

function getCurrentMonthExpense() {

    const today = new Date();

    const currentYear = today.getFullYear();
    const currentMonth = today.getMonth() + 1;

    let total = 0;

    transactions.forEach(transaction => {

        if (transaction.type !== "expense") {
            return;
        }

        const parts = transaction.date.split("-");

        const year = Number(parts[0]);
        const month = Number(parts[1]);

        if (
            year === currentYear &&
            month === currentMonth
        ) {
            total += Number(transaction.amount);
        }
    });

    return total;
}


// ================================
// ADD / UPDATE TRANSACTION
// ================================

transactionForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const type = typeInput.value;
    const amount = Number(amountInput.value);
    const category = categoryInput.value;
    const description = descriptionInput.value.trim();
    const date = dateInput.value;

    if (amount <= 0) {
        showToast("Please enter a valid amount.");
        return;
    }

    if (description === "") {
        showToast("Please enter a description.");
        return;
    }

    if (date === "") {
        showToast("Please select a date.");
        return;
    }

    const transaction = {
        type: type,
        amount: amount,
        category: category,
        description: description,
        date: date
    };

    // UPDATE
    if (editingIndex !== -1) {

        transactions[editingIndex] = transaction;

        showToast("Transaction updated successfully.");

        editingIndex = -1;

        submitButton.textContent = "Add Transaction";
        cancelEditButton.style.display = "none";

    }

    // ADD
    else {

        transactions.push(transaction);

        showToast("Transaction added successfully.");
    }

    saveTransactions();

    transactionForm.reset();

    dateInput.value = new Date()
        .toISOString()
        .split("T")[0];

    displayTransactions();
    updateSummary();
    updateChart();
    updateBudget();
});


// ================================
// EDIT TRANSACTION
// ================================

function editTransaction(index) {

    const transaction = transactions[index];

    typeInput.value = transaction.type;
    amountInput.value = transaction.amount;
    categoryInput.value = transaction.category;
    descriptionInput.value = transaction.description;
    dateInput.value = transaction.date;

    editingIndex = index;

    submitButton.textContent = "Update Transaction";

    cancelEditButton.style.display = "block";

    document
        .getElementById("addTransaction")
        .scrollIntoView({
            behavior: "smooth"
        });
}


// ================================
// CANCEL EDIT
// ================================

cancelEditButton.addEventListener("click", function() {

    editingIndex = -1;

    transactionForm.reset();

    dateInput.value = new Date()
        .toISOString()
        .split("T")[0];

    submitButton.textContent = "Add Transaction";

    cancelEditButton.style.display = "none";

    showToast("Edit cancelled.");
});


// ================================
// DISPLAY TRANSACTIONS
// ================================

function displayTransactions() {

    const selectedCategory = filterCategory.value;
    const searchText =
        searchInput.value.toLowerCase().trim();

    transactionList.innerHTML = "";

    let filteredTransactions =
        transactions.map((transaction, index) => ({
            ...transaction,
            originalIndex: index
        }));


    // CATEGORY FILTER

    if (selectedCategory !== "all") {

        filteredTransactions =
            filteredTransactions.filter(transaction =>
                transaction.category === selectedCategory
            );
    }


    // SEARCH

    if (searchText !== "") {

        filteredTransactions =
            filteredTransactions.filter(transaction => {

                return (
                    transaction.description
                        .toLowerCase()
                        .includes(searchText) ||

                    transaction.category
                        .toLowerCase()
                        .includes(searchText) ||

                    transaction.type
                        .toLowerCase()
                        .includes(searchText)
                );
            });
    }


    // EMPTY

    if (filteredTransactions.length === 0) {

        transactionList.innerHTML = `
            <p class="empty-message">
                No transactions found.
            </p>
        `;

        return;
    }


    // TRANSACTIONS

    filteredTransactions
        .slice()
        .reverse()
        .forEach(transaction => {

            const item = document.createElement("div");

            item.className = "transaction-item";

            const typeText =
                transaction.type.toUpperCase();

            const amountSign =
                transaction.type === "income"
                    ? "+"
                    : "−";

            const amountClass =
                transaction.type === "income"
                    ? "income"
                    : "expense";

            const deleteClass =
                transaction.type === "income"
                    ? "income-delete"
                    : "expense-delete";


            // DATE FORMAT
            const dateParts =
                transaction.date.split("-");

            let formattedDate = transaction.date;

            if (dateParts.length === 3) {

                formattedDate =
                    `${dateParts[2]} ${getMonthName(
                        Number(dateParts[1])
                    )} ${dateParts[0]}`;
            }


            item.innerHTML = `

                <span class="transaction-type ${amountClass}">
                    ${typeText}
                </span>

                <span
                    class="transaction-category"
                    title="${escapeHTML(transaction.category)}"
                >
                    ${escapeHTML(transaction.category)}
                </span>

                <span
                    class="transaction-description"
                    title="${escapeHTML(transaction.description)}"
                >
                    ${escapeHTML(transaction.description)}
                </span>

                <span class="transaction-date">
                    ${formattedDate}
                </span>

                <span class="transaction-amount ${amountClass}">
                    ${amountSign} ${formatCurrency(transaction.amount)}
                </span>

                <div class="transaction-actions">

                    <button
                        class="edit-button"
                        onclick="editTransaction(${transaction.originalIndex})"
                    >
                        Edit
                    </button>

                    <button
                        class="${deleteClass}"
                        onclick="deleteTransaction(${transaction.originalIndex})"
                    >
                        Delete
                    </button>

                </div>
            `;

            transactionList.appendChild(item);
        });
}


// ================================
// MONTH NAME
// ================================

function getMonthName(month) {

    const months = [
        "Jan",
        "Feb",
        "Mar",
        "Apr",
        "May",
        "Jun",
        "Jul",
        "Aug",
        "Sep",
        "Oct",
        "Nov",
        "Dec"
    ];

    return months[month - 1];
}


// ================================
// ESCAPE HTML
// ================================

function escapeHTML(value) {

    return String(value)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#039;");
}


// ================================
// DELETE
// ================================

function deleteTransaction(index) {

    const confirmed = confirm(
        "Are you sure you want to delete this transaction?"
    );

    if (!confirmed) {
        return;
    }

    transactions.splice(index, 1);

    saveTransactions();

    if (editingIndex === index) {

        editingIndex = -1;

        transactionForm.reset();

        submitButton.textContent = "Add Transaction";

        cancelEditButton.style.display = "none";
    }

    displayTransactions();
    updateSummary();
    updateChart();
    updateBudget();

    showToast("Transaction deleted.");
}


// ================================
// SUMMARY
// ================================

function updateSummary() {

    let income = 0;
    let expense = 0;

    transactions.forEach(transaction => {

        if (transaction.type === "income") {
            income += Number(transaction.amount);
        }
        else {
            expense += Number(transaction.amount);
        }
    });

    const currentBalance = income - expense;

    totalIncome.textContent =
        formatCurrency(income);

    totalExpense.textContent =
        formatCurrency(expense);

    balance.textContent =
        formatCurrency(currentBalance);

    transactionCount.textContent =
        transactions.length;

    thisMonthExpense.textContent =
        formatCurrency(getCurrentMonthExpense());
}


// ================================
// EXPENSE CHART
// ================================

function updateChart() {

    const categoryTotals = {};

    transactions.forEach(transaction => {

        if (transaction.type !== "expense") {
            return;
        }

        if (!categoryTotals[transaction.category]) {
            categoryTotals[transaction.category] = 0;
        }

        categoryTotals[transaction.category] +=
            Number(transaction.amount);
    });


    const categories =
        Object.keys(categoryTotals);


    if (categories.length === 0) {

        expenseChart.innerHTML = `
            <p class="empty-message">
                No expense data available.
            </p>
        `;

        return;
    }


    let highest =
        Math.max(...Object.values(categoryTotals));

    expenseChart.innerHTML = "";


    categories.forEach(category => {

        const amount =
            categoryTotals[category];

        const percentage =
            (amount / highest) * 100;


        const row =
            document.createElement("div");

        row.className = "chart-row";

        row.innerHTML = `

            <div class="chart-label">

                <span>
                    ${escapeHTML(category)}
                </span>

                <strong>
                    ${formatCurrency(amount)}
                </strong>

            </div>

            <div class="chart-bar-container">

                <div
                    class="chart-bar"
                    style="width: ${percentage}%"
                ></div>

            </div>
        `;

        expenseChart.appendChild(row);
    });
}


// ================================
// BUDGET
// ================================

function updateBudget() {

    const spent = getCurrentMonthExpense();

    budgetAmount.textContent =
        formatCurrency(monthlyBudget);

    budgetSpent.textContent =
        formatCurrency(spent);


    if (monthlyBudget <= 0) {

        budgetRemaining.textContent =
            "₹0";

        budgetProgress.style.width =
            "0%";

        budgetMessage.textContent =
            "Set a budget to start tracking.";

        budgetProgress.style.background =
            "#16a34a";

        return;
    }


    const remaining =
        monthlyBudget - spent;

    budgetRemaining.textContent =
        formatCurrency(Math.max(remaining, 0));


    let percentage =
        (spent / monthlyBudget) * 100;

    budgetProgress.style.width =
        Math.min(percentage, 100) + "%";


    if (percentage > 100) {

        budgetProgress.style.background =
            "#dc2626";

        budgetMessage.textContent =
            `Budget exceeded by ${formatCurrency(
                spent - monthlyBudget
            )}.`;

    }
    else if (percentage >= 80) {

        budgetProgress.style.background =
            "#f59e0b";

        budgetMessage.textContent =
            "You are close to reaching your budget.";

    }
    else {

        budgetProgress.style.background =
            "#16a34a";

        budgetMessage.textContent =
            "You are within your monthly budget.";
    }
}


// ================================
// SAVE BUDGET
// ================================

saveBudgetButton.addEventListener(
    "click",
    function() {

        const value =
            Number(budgetInput.value);

        if (value <= 0) {

            showToast(
                "Please enter a valid budget."
            );

            return;
        }

        monthlyBudget = value;

        localStorage.setItem(
            "monthlyBudget",
            monthlyBudget
        );

        updateBudget();

        budgetInput.value = "";

        showToast(
            "Monthly budget saved successfully."
        );
    }
);


// ================================
// FILTER
// ================================

filterCategory.addEventListener(
    "change",
    displayTransactions
);

searchInput.addEventListener(
    "input",
    displayTransactions
);


// ================================
// RESET FILTERS
// ================================

resetFilters.addEventListener(
    "click",
    function() {

        filterCategory.value = "all";

        searchInput.value = "";

        displayTransactions();
    }
);


// ================================
// CLEAR ALL
// ================================

clearAll.addEventListener(
    "click",
    function() {

        if (transactions.length === 0) {

            showToast(
                "There are no transactions to clear."
            );

            return;
        }


        const confirmed = confirm(
            "Are you sure you want to delete all transactions?"
        );


        if (!confirmed) {
            return;
        }


        transactions = [];

        saveTransactions();

        displayTransactions();
        updateSummary();
        updateChart();
        updateBudget();

        showToast(
            "All transactions cleared."
        );
    }
);


// ================================
// CSV EXPORT
// ================================

function exportCSV() {

    if (transactions.length === 0) {

        showToast(
            "No transactions available to export."
        );

        return;
    }


    let csv =
        "Type,Amount,Category,Description,Date\n";


    transactions.forEach(transaction => {

        csv +=
            `"${transaction.type}",` +
            `"${transaction.amount}",` +
            `"${transaction.category}",` +
            `"${transaction.description}",` +
            `"${transaction.date}"\n`;
    });


    const blob =
        new Blob([csv], {
            type: "text/csv"
        });


    const url =
        URL.createObjectURL(blob);


    const link =
        document.createElement("a");

    link.href = url;

    link.download =
        "smart-expense-transactions.csv";

    link.click();

    URL.revokeObjectURL(url);
}


// ================================
// DARK MODE
// ================================

themeToggle.addEventListener(
    "click",
    function() {

        document.body.classList.toggle("dark");

        const isDark =
            document.body.classList.contains("dark");

        localStorage.setItem(
            "darkMode",
            isDark
        );

        themeToggle.textContent =
            isDark ? "☀️" : "🌙";
    }
);


if (
    localStorage.getItem("darkMode") === "true"
) {

    document.body.classList.add("dark");

    themeToggle.textContent = "☀️";
}


// ================================
// FOOTER MODAL
// ================================

const modalContent = {

    help: {
        title: "Help Center",
        body: `
            <p>
                Use the Add Transaction section to record
                your income and expenses.
            </p>

            <p>
                You can search, filter, edit and delete
                transactions from the Transactions section.
            </p>

            <p>
                Set a monthly budget to monitor your
                spending progress.
            </p>
        `
    },

    faq: {
        title: "Frequently Asked Questions",
        body: `
            <p><strong>Where is my data stored?</strong></p>
            <p>
                Your transaction data is stored locally
                in your browser using LocalStorage.
            </p>

            <p><strong>Can I edit transactions?</strong></p>
            <p>
                Yes. Click the Edit button for any
                transaction.
            </p>

            <p><strong>Can I delete transactions?</strong></p>
            <p>
                Yes. Use the Delete button.
            </p>
        `
    },

    about: {
        title: "About Project",
        body: `
            <p>
                Smart Expense Tracker is a frontend
                financial management project developed
                using HTML, CSS and JavaScript.
            </p>

            <p>
                The application helps users track income,
                expenses, transactions and monthly budgets.
            </p>
        `
    },

    features: {
        title: "Features",
        body: `
            <p>• Income and expense tracking</p>
            <p>• Edit and delete transactions</p>
            <p>• Search and category filtering</p>
            <p>• Expense analytics</p>
            <p>• Monthly budget management</p>
            <p>• LocalStorage data persistence</p>
            <p>• Dark mode</p>
            <p>• Responsive design</p>
            <p>• CSV export</p>
        `
    },

    privacy: {
        title: "Privacy Policy",
        body: `
            <p>
                This project stores transaction information
                locally in your browser.
            </p>

            <p>
                No transaction data is sent to a server
                by this frontend application.
            </p>
        `
    },

    terms: {
        title: "Terms & Conditions",
        body: `
            <p>
                This application is developed for
                educational and personal project purposes.
            </p>

            <p>
                Users are responsible for the financial
                information entered into the application.
            </p>
        `
    }
};


// OPEN MODAL

document.querySelectorAll(".info-link")
    .forEach(link => {

        link.addEventListener(
            "click",
            function(event) {

                event.preventDefault();

                const infoType =
                    this.dataset.info;

                const content =
                    modalContent[infoType];

                if (!content) {
                    return;
                }

                modalTitle.textContent =
                    content.title;

                modalBody.innerHTML =
                    content.body;

                infoModal.style.display =
                    "flex";
            }
        );
    });


// CLOSE MODAL

closeModal.addEventListener(
    "click",
    function() {

        infoModal.style.display =
            "none";
    }
);


infoModal.addEventListener(
    "click",
    function(event) {

        if (event.target === infoModal) {

            infoModal.style.display =
                "none";
        }
    }
);


document.addEventListener(
    "keydown",
    function(event) {

        if (event.key === "Escape") {

            infoModal.style.display =
                "none";
        }
    }
);


// ================================
// DEFAULT DATE
// ================================

dateInput.value =
    new Date()
        .toISOString()
        .split("T")[0];


// ================================
// INITIAL LOAD
// ================================

displayTransactions();

updateSummary();

updateChart();

updateBudget();