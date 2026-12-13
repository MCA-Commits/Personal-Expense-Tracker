
const form = document.getElementById('expense-form');
const list = document.getElementById('expense-list');
const totalEl = document.getElementById('total');

// Load expenses from browser storage
let expenses = JSON.parse(localStorage.getItem('expenses')) || [];

// Display all expenses
function renderExpenses() {
    list.innerHTML = '';

    let total = 0;

    expenses.forEach((item, index) => {
        total += Number(item.amount);

        const li = document.createElement('li');

        li.innerHTML = `
            <span>
                ${item.title} (${item.category}) - ₹${Number(item.amount).toFixed(2)}
            </span>
            <button type="button" onclick="deleteExpense(${index})">
                Delete
            </button>
        `;

        list.appendChild(li);
    });

    totalEl.textContent = total.toFixed(2);

    // Save updated expenses
    localStorage.setItem('expenses', JSON.stringify(expenses));
}

// Add a new expense
form.addEventListener('submit', function (e) {
    e.preventDefault();

    const title = document.getElementById('title').value.trim();
    const amount = Number(document.getElementById('amount').value);
    const category = document.getElementById('category').value;

    // Validate input
    if (!title || !category || !Number.isFinite(amount) || amount <= 0) {
        alert('Please enter valid expense details.');
        return;
    }

    // Add expense
    expenses.push({
        title: title,
        amount: amount,
        category: category
    });

    // Clear form
    form.reset();

    // Update expense list
    renderExpenses();
});

// Delete an expense
function deleteExpense(index) {
    if (confirm('Are you sure you want to delete this expense?')) {
        expenses.splice(index, 1);
        renderExpenses();
    }
}

// Display expenses when page loads
renderExpenses();
