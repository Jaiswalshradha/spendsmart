// Stores all transactions
let transactions = [];
//JS now has a reference to your HTML form.
const transactionForm = document.getElementById("transactionForm");

const descriptionInput = document.getElementById("spendDescription");
const amountInput = document.getElementById("spendAmount");
const typeInput = document.getElementById("amountType");

const transactionList = document.getElementById("transactionList")

//delete function
function deleteTransaction(id){
    transactions = transactions.filter(
        function(transaction){
            return transaction.id !== id; 
        }
    );
    renderTransactions();
}

// filter() is a built-in JavaScript method.
// It expects: array.filter(someFunction)

//Create Render Function
function renderTransactions() {
    transactionList.innerHTML = "";
    transactions.forEach(function (transaction, index) {
        const transactionHTML = 
        `<div>
        <span>${index+1}</span>
        <h4>Description: ${transaction.description}</h4>
        <p>Amount: ₹${transaction.amount}</p>
        <p>Transaction Type: ${transaction.type}</p>
         <button onclick="deleteTransaction(${transaction.id})">
            Delete
        </button>
        </div>`;

        transactionList.innerHTML += transactionHTML;
    });
}

transactionForm.addEventListener(
    "submit",
    function (event) {
        //normally -Click Submit->Page Refreshes->All JS Data Lost
        event.preventDefault();  //stops the refresh.

        const description = descriptionInput.value;
        const amount = Number(amountInput.value);
        const type = typeInput.value;

        // const transaction = {
        //     id: Date.now(),
        //     description: description,
        //     amount: amount,
        //     type: type
        // };
        // can also be return as below as key and value names are same
        const transaction = {
            id: Date.now(),
            description,
            amount,
            type
        };

        transactions.push(transaction);
        renderTransactions();
        //clean form
        descriptionInput.value = "";
        amountInput.value = "";
        typeInput.value = "Income";

        console.log(transactions);

    }
);

