
// database.js - LocalStorage Database for Users & Expenses

const DB = {

    // Initialize database
    init() {
        if (!localStorage.getItem('users')) {
            const defaultUsers = [
                {
                    email: 'user@example.com',
                    password: '123456'
                }
            ];

            localStorage.setItem('users', JSON.stringify(defaultUsers));
        }

        if (!localStorage.getItem('expenses')) {
            localStorage.setItem('expenses', JSON.stringify([]));
        }
    },

    // USER REGISTRATION
    registerUser(email, password) {

        email = email.trim().toLowerCase();

        if (!email || !password) {
            return {
                success: false,
                message: 'Please enter all details!'
            };
        }

        if (password.length < 6) {
            return {
                success: false,
                message: 'Password must contain at least 6 characters!'
            };
        }

        const users = JSON.parse(localStorage.getItem('users')) || [];

        const exists = users.some(user => user.email === email);

        if (exists) {
            return {
                success: false,
                message: 'Email already registered!'
            };
        }

        users.push({
            email: email,
            password: password
        });

        localStorage.setItem('users', JSON.stringify(users));

        return {
            success: true,
            message: 'Account created successfully!'
        };
    },

    // USER LOGIN
    loginUser(email, password) {

        email = email.trim().toLowerCase();

        const users = JSON.parse(localStorage.getItem('users')) || [];

        const validUser = users.find(user =>
            user.email === email &&
            user.password === password
        );

        if (validUser) {
            localStorage.setItem('currentUser', email);
            return true;
        }

        return false;
    },

    // GET CURRENT USER
    getCurrentUser() {
        return localStorage.getItem('currentUser');
    },

    // USER LOGOUT
    logoutUser() {
        localStorage.removeItem('currentUser');
    },

    // GET USER EXPENSES
    getExpenses() {

        const user = this.getCurrentUser();

        if (!user) {
            return [];
        }

        const allExpenses =
            JSON.parse(localStorage.getItem('expenses')) || [];

        return allExpenses.filter(exp => exp.user === user);
    },

    // ADD NEW EXPENSE
    addExpense(title, amount, category) {

        const user = this.getCurrentUser();

        if (!user) {
            return null;
        }

        title = title.trim();
        amount = Number(amount);

        if (!title || !category || !Number.isFinite(amount) || amount <= 0) {
            return null;
        }

        const allExpenses =
            JSON.parse(localStorage.getItem('expenses')) || [];

        const newExpense = {
            id: Date.now() + Math.random(),
            user: user,
            title: title,
            amount: amount,
            category: category,
            date: new Date().toISOString()
        };

        allExpenses.push(newExpense);

        localStorage.setItem(
            'expenses',
            JSON.stringify(allExpenses)
        );

        return newExpense;
    },

    // DELETE EXPENSE
    deleteExpense(id) {

        const user = this.getCurrentUser();

        if (!user) {
            return false;
        }

        let allExpenses =
            JSON.parse(localStorage.getItem('expenses')) || [];

        const originalLength = allExpenses.length;

        allExpenses = allExpenses.filter(exp =>
            !(exp.id === id && exp.user === user)
        );

        localStorage.setItem(
            'expenses',
            JSON.stringify(allExpenses)
        );

        return allExpenses.length < originalLength;
    }
};

// Initialize database
DB.init();
