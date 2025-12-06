// Authentication logic

document.addEventListener('DOMContentLoaded', () => {
    const loginForm = document.getElementById('loginForm');
    const emailInput = document.getElementById('email');
    const passwordInput = document.getElementById('password');
    const rememberMeCheckbox = document.getElementById('rememberMe');
    const errorMessageDiv = document.getElementById('errorMessage');

    const demoEmail = 'demo@example.com';
    const demoPassword = 'password123';

    // Check for remembered email
    if (localStorage.getItem('rememberedEmail')) {
        emailInput.value = localStorage.getItem('rememberedEmail');
        rememberMeCheckbox.checked = true;
    }

    loginForm.addEventListener('submit', (event) => {
        event.preventDefault();
        errorMessageDiv.textContent = ''; // Clear previous errors

        const email = emailInput.value;
        const password = passwordInput.value;

        if (!email || !password) {
            errorMessageDiv.textContent = 'Please enter both email and password.';
            return;
        }

        if (email === demoEmail && password === demoPassword) {
            // Successful login
            localStorage.setItem('isLoggedIn', 'true');
            localStorage.setItem('authUser', JSON.stringify({ email: email, name: 'Demo User', isLoggedIn: true }));

            if (rememberMeCheckbox.checked) {
                localStorage.setItem('rememberedEmail', email);
            } else {
                localStorage.removeItem('rememberedEmail');
            }

            console.log('Login successful, redirecting to home.html');
            window.location.href = 'home.html'; // Redirect to home page
        } else {
            errorMessageDiv.textContent = 'Invalid email or password.';
        }
    });
});
