
// Get HTML elements
const form = document.getElementById('expense-form');
const list = document.getElementById('expense-list');
const totalEl = document.getElementById('total');
const logoutBtn = document.getElementById('logout-btn');

// Check whether user is logged in
const currentUser = DB.getCurrentUser();

if (!currentUser) {
    window.location.href = 'login.html';
}

// Display logged-in user's email
const userEl = document.getElementById('current-user');

if (userEl && currentUser) {
    userEl.textContent = currentUser.email;
}

// Load expenses of the logged-in user
let expenses = DB.getExpenses();

// Display expenses
function renderExpenses() {
    list.innerHTML = '';

    let total = 0;

    expenses.forEach((item, index) => {
        total += Number(item.amount);

        const li = document.createElement('li');

        const span = document.createElement('span');
        span.textContent =
            `${item.title} (${item.category}) - ₹${Number(item.amount).toFixed(2)}`;

        const button = document.createElement('button');
        button.type = 'button';
        button.textContent = 'Delete';

        button.addEventListener('click', function () {
            deleteExpense(index);
        });

        li.appendChild(span);
        li.appendChild(button);

        list.appendChild(li);
    });

    totalEl.textContent = total.toFixed(2);
}

// Add a new expense
form.addEventListener('submit', function (e) {
    e.preventDefault();

    const title = document.getElementById('title').value.trim();
    const amount = Number(document.getElementById('amount').value);
    const category = document.getElementById('category').value;

    if (!title || !category || !Number.isFinite(amount) || amount <= 0) {
        alert('Please enter valid expense details.');
        return;
    }

    const result = DB.addExpense(title, amount, category);

    if (result) {
        expenses = DB.getExpenses();
        form.reset();
        renderExpenses();
    } else {
        alert('Unable to add expense. Please login again.');
    }
});

// Delete an expense
function deleteExpense(index) {
    if (confirm('Are you sure you want to delete this expense?')) {
        const expense = expenses[index];

        if (expense && DB.deleteExpense(expense.id)) {
            expenses = DB.getExpenses();
            renderExpenses();
        }
    }
}

// Logout functionality
if (logoutBtn) {
    logoutBtn.addEventListener('click', function () {
        DB.logoutUser();
        window.location.href = 'login.html';
    });
}

// Display expenses when page loads
renderExpenses();
