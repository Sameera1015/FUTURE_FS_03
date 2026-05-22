document.addEventListener('DOMContentLoaded', () => {
    // UI Elements
    const loginCard = document.getElementById('login-card');
    const signupCard = document.getElementById('signup-card');
    const forgotCard = document.getElementById('forgot-card');

    const showSignupBtn = document.getElementById('show-signup');
    const showLoginBtn = document.getElementById('show-login');
    const showForgotBtn = document.getElementById('show-forgot');
    const showLoginFromForgotBtn = document.getElementById('show-login-from-forgot');

    // Forms
    const loginForm = document.getElementById('login-form');
    const signupForm = document.getElementById('signup-form');
    const forgotForm = document.getElementById('forgot-form');

    // Toast
    const toast = document.getElementById('toast');

    function showToast(message, type = 'success') {
        toast.textContent = message;
        toast.className = `toast show ${type}`;
        setTimeout(() => {
            toast.className = toast.className.replace('show', '');
        }, 3000);
    }

    // Toggle logic
    showSignupBtn.addEventListener('click', (e) => {
        e.preventDefault();
        loginCard.style.display = 'none';
        signupCard.style.display = 'block';
    });

    showLoginBtn.addEventListener('click', (e) => {
        e.preventDefault();
        signupCard.style.display = 'none';
        loginCard.style.display = 'block';
    });

    showForgotBtn.addEventListener('click', (e) => {
        e.preventDefault();
        loginCard.style.display = 'none';
        forgotCard.style.display = 'block';
    });

    showLoginFromForgotBtn.addEventListener('click', (e) => {
        e.preventDefault();
        forgotCard.style.display = 'none';
        loginCard.style.display = 'block';
    });

    // Sign Up Logic
    signupForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = document.getElementById('signup-name').value.trim();
        const email = document.getElementById('signup-email').value.trim();
        const phone = document.getElementById('signup-phone').value.trim();
        const password = document.getElementById('signup-password').value;
        const confirm = document.getElementById('signup-confirm').value;

        if (password !== confirm) {
            showToast('Passwords do not match!', 'error');
            return;
        }

        let users = JSON.parse(localStorage.getItem('galaxia_users')) || [];
        
        // Check if user exists
        if (users.find(u => u.email === email)) {
            showToast('Email is already registered!', 'error');
            return;
        }

        // Save user
        const newUser = {
            id: 'U' + Date.now(),
            name,
            email,
            phone,
            password, // In a real app, this would be hashed
            createdAt: new Date().toISOString()
        };

        users.push(newUser);
        localStorage.setItem('galaxia_users', JSON.stringify(users));

        showToast('Account created successfully! Please log in.');
        signupForm.reset();
        
        // Switch to login
        signupCard.style.display = 'none';
        loginCard.style.display = 'block';
    });

    // Login Logic
    loginForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const email = document.getElementById('login-email').value.trim();
        const password = document.getElementById('login-password').value;

        let users = JSON.parse(localStorage.getItem('galaxia_users')) || [];
        const user = users.find(u => u.email === email && u.password === password);

        if (user) {
            // Save active session
            localStorage.setItem('galaxia_currentUser', JSON.stringify(user));
            showToast('Login successful! Redirecting...');
            setTimeout(() => {
                window.location.href = 'index.html';
            }, 1000);
        } else {
            showToast('Invalid email or password!', 'error');
        }
    });

    // Forgot Password Logic (Mock)
    forgotForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const email = document.getElementById('forgot-email').value.trim();
        
        let users = JSON.parse(localStorage.getItem('galaxia_users')) || [];
        if (users.find(u => u.email === email)) {
            showToast('Reset link sent to your email!');
            forgotForm.reset();
            setTimeout(() => {
                forgotCard.style.display = 'none';
                loginCard.style.display = 'block';
            }, 2000);
        } else {
            showToast('No account found with that email.', 'error');
        }
    });
});
