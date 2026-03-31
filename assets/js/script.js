// App configuration
const USERS_KEY = 'voting_users';
const CURRENT_USER_KEY = 'voting_current_user';
const CANDIDATES_KEY = 'voting_candidates';

// Initialization
function initData() {
    if (!localStorage.getItem(USERS_KEY)) {
        localStorage.setItem(USERS_KEY, JSON.stringify([
            { id: 1, username: 'admin', email: 'admin@voting.com', password: 'admin', isAdmin: true, voted: false }
        ]));
    }
    if (!localStorage.getItem(CANDIDATES_KEY)) {
        localStorage.setItem(CANDIDATES_KEY, JSON.stringify([
            { id: 1, name: 'Alice Smith', party: 'Progressive Party', votes: 0, photo: '' },
            { id: 2, name: 'Bob Jones', party: 'Conservative Party', votes: 0, photo: '' },
            { id: 3, name: 'Charlie Brown', party: 'Independent', votes: 0, photo: '' }
        ]));
    }
}

// Authentication middleware
function checkAuth() {
    const userStr = localStorage.getItem(CURRENT_USER_KEY);
    const user = userStr ? JSON.parse(userStr) : null;
    const path = window.location.pathname;
    const pageName = path.split('/').pop() || 'index.html';

    const protectedPages = ['dashboard.html', 'vote.html', 'results.html'];
    const authPages = ['login.html', 'register.html'];
    const adminPages = ['admin.html'];

    if (!user && protectedPages.includes(pageName)) {
        window.location.href = 'login.html';
        return null;
    }
    if (user && authPages.includes(pageName)) {
        window.location.href = 'dashboard.html';
        return null;
    }
    if (adminPages.includes(pageName) && (!user || !user.isAdmin)) {
        alert('Access Denied: Admin only');
        window.location.href = 'index.html';
        return null;
    }
    return user;
}

// UI Helpers
function showAlert(id, message, type) {
    const alertEl = document.getElementById(id);
    if (alertEl) {
        alertEl.textContent = message;
        alertEl.className = `alert alert-${type}`;
        alertEl.style.display = 'block';
    }
}

function updateNav(user) {
    const navLinks = document.getElementById('nav-links');
    if (!navLinks) return;
    
    if (user) {
        if (user.isAdmin) {
            navLinks.innerHTML = `
                <li><a href="admin.html">Admin Panel</a></li>
                <li><a href="results.html">View Results</a></li>
                <li><a href="#" onclick="logout()" class="btn btn-outline" style="padding: 0.5rem 1rem;">Logout</a></li>
            `;
        } else {
            navLinks.innerHTML = `
                <li><a href="dashboard.html">Dashboard</a></li>
                <li><a href="vote.html">Vote Now</a></li>
                <li><a href="results.html">Live Results</a></li>
                <li><a href="#" onclick="logout()" class="btn btn-outline" style="padding: 0.5rem 1rem;">Logout</a></li>
            `;
        }
    } else {
        navLinks.innerHTML = `
            <li><a href="login.html">Login</a></li>
            <li><a href="register.html" class="btn btn-primary" style="color:white !important; padding: 0.5rem 1rem;">Register</a></li>
        `;
    }
}

function logout() {
    localStorage.removeItem(CURRENT_USER_KEY);
    window.location.href = 'index.html';
}

// Run immediately
initData();
const currentUser = checkAuth();

document.addEventListener('DOMContentLoaded', () => {
    updateNav(currentUser);
});
