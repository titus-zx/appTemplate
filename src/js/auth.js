// Authentication logic

document.addEventListener('DOMContentLoaded', () => {
    console.log('Auth script loaded');
    
    const loginForm = document.getElementById('loginForm');
    const emailInput = document.getElementById('email');
    const passwordInput = document.getElementById('password');
    const rememberMeCheckbox = document.getElementById('rememberMe');
    const errorMessageDiv = document.getElementById('errorMessage');

    // Check if elements exist
    if (!loginForm || !emailInput || !passwordInput || !errorMessageDiv) {
        console.error('Required form elements not found');
        return;
    }

    const demoEmail = 'demo@smartapp.com';
    const demoPassword = 'password123!@#';

    console.log('Demo credentials:', { demoEmail, demoPassword });

    // Check for remembered email
    if (localStorage.getItem('rememberedEmail')) {
        emailInput.value = localStorage.getItem('rememberedEmail');
        if (rememberMeCheckbox) {
            rememberMeCheckbox.checked = true;
        }
    }

    loginForm.addEventListener('submit', (event) => {
        event.preventDefault();
        console.log('Form submitted');
        
        errorMessageDiv.textContent = ''; // Clear previous errors

        const email = emailInput.value.trim();
        const password = passwordInput.value;

        console.log('Login attempt:', { email, passwordLength: password.length });

        if (!email || !password) {
            errorMessageDiv.textContent = 'Please enter both email and password.';
            return;
        }

        if (email === demoEmail && password === demoPassword) {
            console.log('Credentials match! Logging in...');
            
            // Successful login
            localStorage.setItem('isLoggedIn', JSON.stringify(true));
            localStorage.setItem('authUser', JSON.stringify({ email: email, name: 'Demo User', isLoggedIn: true }));

            if (rememberMeCheckbox && rememberMeCheckbox.checked) {
                localStorage.setItem('rememberedEmail', email);
            } else {
                localStorage.removeItem('rememberedEmail');
            }

            console.log('Login successful, redirecting to home.html');
            window.location.href = 'home.html'; // Redirect to home page
        } else {
            console.log('Invalid credentials');
            errorMessageDiv.textContent = 'Invalid email or password.';
        }
    });
    
    console.log('Login form event listener attached');
});
