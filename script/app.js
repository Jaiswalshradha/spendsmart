// Stores all transactions
let transactions = [];
//JS now has a reference to your HTML form.
const transactionForm = document.getElementById("transactionForm");

const descriptionInput = document.getElementById("spendDescription");
const amountInput = document.getElementById("spendAmount");
const typeInput = document.getElementById("amountType");

transactionForm.addEventListener(
    "submit",
    function (event) {
        //normally -Click Submit->Page Refreshes->All JS Data Lost
        event.preventDefault();  //stops the refresh.

        const description = descriptionInput.value;
        const amount = amountInput.value;
        const type = typeInput.value;

        const transaction = {
            id: Date.now(),
            description: description,
            amount: Number(amount),
            type: type
        };

        transactions.push(transaction);

        console.log(transactions);

    }
);

