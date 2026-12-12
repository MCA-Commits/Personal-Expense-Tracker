// database.js - LocalStorage Database for Users & Expenses

const DB = {
  // Initialize default demo user if no users exist
  init() {
    if (!localStorage.getItem('users')) {
      const defaultUsers = [
        { email: 'user@example.com', password: '123456' }
      ];
      localStorage.setItem('users', JSON.stringify(defaultUsers));
    }
    if (!localStorage.getItem('expenses')) {
      localStorage.setItem('expenses', JSON.stringify([]));
    }
  },

  // --- USER AUTHENTICATION ---
  registerUser(email, password) {
    const users = JSON.parse(localStorage.getItem('users')) || [];
    const exists = users.some(u => u.email === email);
    if (exists) {
      return { success: false, message: 'Email already registered!' };
    }
    users.push({ email, password });
    localStorage.setItem('users', JSON.stringify(users));
    return { success: true, message: 'Account created!' };
  },

  loginUser(email, password) {
    const users = JSON.parse(localStorage.getItem('users')) || [];
    const validUser = users.find(u => u.email === email && u.password === password);
    if (validUser) {
      localStorage.setItem('currentUser', email);
      return true;
    }
    return false;
  },

  getCurrentUser() {
    return localStorage.getItem('currentUser');
  },

  logoutUser() {
    localStorage.removeItem('currentUser');
  },

  // --- EXPENSE RECORDS ---
  getExpenses() {
    const user = this.getCurrentUser();
    const allExpenses = JSON.parse(localStorage.getItem('expenses')) || [];
    return allExpenses.filter(exp => exp.user === user);
  },

  addExpense(title, amount, category) {
    const user = this.getCurrentUser();
    if (!user) return null;

    const allExpenses = JSON.parse(localStorage.getItem('expenses')) || [];
    const newExpense = {
      id: Date.now(),
      user: user,
      title: title,
      amount: parseFloat(amount),
      category: category
    };

    allExpenses.push(newExpense);
    localStorage.setItem('expenses', JSON.stringify(allExpenses));
    return newExpense;
  },

  deleteExpense(id) {
    let allExpenses = JSON.parse(localStorage.getItem('expenses')) || [];
    allExpenses = allExpenses.filter(exp => exp.id !== id);
    localStorage.setItem('expenses', JSON.stringify(allExpenses));
  }
};

// Automatically set up default storage when loaded
DB.init();
