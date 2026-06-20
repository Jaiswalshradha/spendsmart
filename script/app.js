/* ==========================
   Application State
========================== */

// Stores all transactions
let transactions = [];
let editingTransactionId = null; //null  → Adding mode , 105→ Editing transaction with id 105

/* ==========================
   DOM Elements
========================== */

const transactionForm = document.getElementById("transactionForm");

const submitBtn = document.getElementById("submitBtn");

const descriptionInput = document.getElementById("spendDescription");
const amountInput = document.getElementById("spendAmount");
const typeInput = document.getElementById("amountType");

const transactionList = document.getElementById("transactionList");

const incomeAmount = document.getElementById("incomeAmount");
const expenseAmount = document.getElementById("expenseAmount");
const balanceAmount = document.getElementById("balanceAmount");

const searchInput = document.getElementById("searchInput");

const filterType = document.getElementById("filterType");

const categoryInput = document.getElementById("category");
const categoryFilter = document.getElementById("categoryFilter");

const sortBy = document.getElementById("sortBy");

const transactionFormSection = document.getElementById("transactionFormSection");

/* ==========================
   Storage Functions
========================== */

// Save transactions to localStorage
function saveTransactions() {
    localStorage.setItem(
        "transactions",
        JSON.stringify(transactions)
    );
}

// Load transactions from localStorage
function loadTransactions() {
    const savedTransactions =
        localStorage.getItem("transactions");

    if (savedTransactions) {
        transactions = JSON.parse(savedTransactions);
    }
}

/* ==========================
   Transaction Functions
========================== */

// Add a new transaction
function addTransaction(description, amount, type, category) {
    const transaction = {
        id: Date.now(),
        description,
        amount,
        type,
        category
    };

    transactions.push(transaction);

    saveTransactions();
    renderTransactions();
    updateSummary();
}

// Delete a transaction
function deleteTransaction(id) {
    transactions = transactions.filter(function (transaction) {
        return transaction.id !== id;
    });

    saveTransactions();
    renderTransactions();
    updateSummary();
}

/*
filter() is a built-in JavaScript method.

array.filter(callback)

The callback should return:
true  → keep item
false → remove item
*/

// edit function
function editTransaction(id) {
    const transaction = transactions.find(function (transaction) {
        return transaction.id === id;
    });

    descriptionInput.value = transaction.description;
    amountInput.value = transaction.amount;
    typeInput.value = transaction.type;
    categoryInput.value = transaction.category;

    editingTransactionId = id;

    submitBtn.innerText = "Update Transaction";

    transactionFormSection.scrollIntoView({
    behavior: "smooth"
});
}

/* ==========================
   Summary Functions
========================== */

function updateSummary() {

    const income = transactions
        .filter(function (transaction) {
            return transaction.type === "Income";
        })
        .reduce(function (total, transaction) {
            return total + transaction.amount;
        }, 0);

    const expense = transactions
        .filter(function (transaction) {
            return transaction.type === "Expense";
        })
        .reduce(function (total, transaction) {
            return total + transaction.amount;
        }, 0);

    const balance = income - expense;

    incomeAmount.textContent = `₹${income}`;
    expenseAmount.textContent = `₹${expense}`;
    balanceAmount.textContent = `₹${balance}`;
}

/* ==========================
   Render Functions
========================== */

function renderTransactions() {
    transactionList.innerHTML = "";

    const searchTerm = searchInput.value.toLowerCase();
    const selectedType = filterType.value;
    const selectedCategory = categoryFilter.value;


    const filteredTransactions = transactions
        //filter search
        .filter(function (transaction) {

            return transaction.description
                .toLowerCase()
                .includes(searchTerm);

        })
        //type
        .filter(function (transaction) {

            if (selectedType === "All") {
                return true;
            }

            return transaction.type === selectedType;

        })

        //filter category
        .filter(function (transaction) {

            if (selectedCategory === "All") {
                return true;
            }

            return transaction.category === selectedCategory;

        });

    switch (sortBy.value) {

        case "newest":
            filteredTransactions.sort(function (a, b) {
                return b.id - a.id;
            });
            break;
        case "oldest":
            filteredTransactions.sort(function (a, b) {
                return a.id - b.id;
            });
            break;
        case "high":
            filteredTransactions.sort(function (a, b) {
                return b.amount - a.amount;
            });
            break;
        case "low":
            filteredTransactions.sort(function (a, b) {
                return a.amount - b.amount;
            });
            break;
        case "az":
            filteredTransactions.sort(function (a, b) {
                return a.description.localeCompare(b.description);
            });
            break;
        case "za":
            filteredTransactions.sort(function (a, b) {
                return b.description.localeCompare(a.description);
            })
            break;

    }

    filteredTransactions.forEach(function (transaction, index) {

        const transactionHTML = `
        <div>
            <span>${index + 1}</span>

            <h4>
                ${transaction.description}
            </h4>

            <p>
                ₹${transaction.amount}
            </p>

            <p>
                ${transaction.type}
            </p>
            <p>${transaction.category}</p>

           <button onclick="editTransaction(${transaction.id})">Edit</button>
           <button onclick="deleteTransaction(${transaction.id})">Delete</button>

        </div>
    `;

        transactionList.innerHTML += transactionHTML;

    });


}

/* ==========================
   Form Functions
========================== */

function clearForm() {
    descriptionInput.value = "";
    amountInput.value = "";
    typeInput.value = "Income";
    categoryInput.value = "Salary";
}

/* ==========================
   Event Listeners
========================== */

transactionForm.addEventListener(
    "submit",
    function (event) {
// Prevent page refresh
        event.preventDefault();

        const description = descriptionInput.value;
        const amount = Number(amountInput.value);
        const type = typeInput.value;
        const category = categoryInput.value;

        

        if (editingTransactionId === null) {

            addTransaction(
    description,
    amount,
    type,
    category
);

clearForm();
        }
        else {

            // Update
            const transaction = transactions.find(function (transaction) {

                return transaction.id === editingTransactionId;

            });

            transaction.description = description;
            transaction.amount = amount;
            transaction.type = type;
            transaction.category = category;

            saveTransactions();

            renderTransactions();

            updateSummary();

            editingTransactionId = null;

            submitBtn.value = "Submit";

            clearForm();

        }


    }
);

// Listen For Typing
searchInput.addEventListener(
    "input",
    function () {
        renderTransactions();
    }
);

//listen for select filter
filterType.addEventListener("change", function () {
    renderTransactions();
}
);
//listen for select category
categoryFilter.addEventListener("change", function () {
    renderTransactions();
});

// listen for sort
sortBy.addEventListener("change", function () {
    renderTransactions();
});

/* ==========================
   App Initialization
========================== */

loadTransactions();
renderTransactions();
updateSummary();