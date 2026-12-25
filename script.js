
const totalBudget = 10000;

let expenses = [];

const form = document.getElementById("expenseForm");
const expenseList = document.getElementById("expenseList");
const feedback = document.getElementById("feedback");

function updateDashboard() {

    let total = 0;

    // Loop through expense records
    for (let i = 0; i < expenses.length; i++) {
        total += expenses[i].amount;
    }

    let balance = totalBudget - total;

    document.getElementById("budget").textContent =
        "KSh " + totalBudget.toLocaleString();

    document.getElementById("totalExpenses").textContent =
        "KSh " + total.toLocaleString();

    document.getElementById("balance").textContent =
        "KSh " + balance.toLocaleString();

    // Conditional statements
    if (total === 0) {
        feedback.textContent = "Welcome! Add your first expense.";
        feedback.style.color = "black";
    } else if (balance < 0) {
        feedback.textContent = "Warning! You have exceeded your budget!";
        feedback.style.color = "red";
    } else if (balance <= totalBudget * 0.2) {
        feedback.textContent = "Your budget is running low!";
        feedback.style.color = "orange";
    } else {
        feedback.textContent = "Great job! You are within your budget.";
        feedback.style.color = "green";
    }

    displayExpenses();
}

// Add new expense
form.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("expenseName").value.trim();
    const amount = Number(document.getElementById("expenseAmount").value);
    const category = document.getElementById("expenseCategory").value;

    if (name === "" || category === "") {
        alert("Please complete all fields.");
        return;
    }

    if (!Number.isFinite(amount) || amount <= 0) {
        alert("Enter a valid amount.");
        return;
    }

    const expense = {
        id: Date.now(),
        name: name,
        amount: amount,
        category: category
    };

    expenses.push(expense);

    updateDashboard();

    form.reset();
});

// Display expenses
function displayExpenses() {

    expenseList.innerHTML = "";

    for (let i = 0; i < expenses.length; i++) {

        const expense = expenses[i];

        const li = document.createElement("li");

        const details = document.createElement("span");

        details.textContent =
            expense.name + " | " +
            expense.category + " | KSh " +
            expense.amount.toLocaleString();

        const deleteButton = document.createElement("button");

        deleteButton.textContent = "Delete";
        deleteButton.className = "delete";

        deleteButton.addEventListener("click", function() {

            expenses = expenses.filter(function(item) {
                return item.id !== expense.id;
            });

            updateDashboard();
        });

        li.appendChild(details);
        li.appendChild(deleteButton);

        expenseList.appendChild(li);
    }
}

// Clear all expenses
document.getElementById("clearExpenses")
    .addEventListener("click", function() {

        if (expenses.length === 0) {
            alert("No expenses to clear.");
            return;
        }

        if (confirm("Are you sure you want to clear all expenses?")) {
            expenses = [];
            updateDashboard();
        }
    });

// Initial dashboard
updateDashboard();
