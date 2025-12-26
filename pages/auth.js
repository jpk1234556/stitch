import supabase from '../../supabaseClient.js';

// Initialize authentication page
export function initAuth() {
    console.log('Initializing authentication page');
    
    // Set up event listeners for auth forms
    setupAuthEventListeners();
}

function setupAuthEventListeners() {
    // Check if we're on the login or signup page
    const loginForm = document.querySelector('form');
    if (loginForm) {
        // Check if it's login or signup form
        const isLoginForm = document.querySelector('input[name="auth-mode"]:checked').value === 'Login';
        
        if (isLoginForm) {
            setupLoginForm(loginForm);
        } else {
            setupSignupForm(loginForm);
        }
    }
    
    // Set up tab switching
    setupAuthTabs();
}

function setupAuthTabs() {
    const tabs = document.querySelectorAll('input[name="auth-mode"]');
    tabs.forEach(tab => {
        tab.addEventListener('change', function() {
            // Update UI to show selected tab as active
            const labels = document.querySelectorAll('label[for], label input[name="auth-mode"]');
            labels.forEach(label => {
                if (label.querySelector('input[name="auth-mode"]').checked) {
                    label.classList.add('bg-white', 'dark:bg-slate-700', 'shadow-sm', 'text-primary', 'dark:text-blue-400');
                    label.classList.remove('text-slate-500', 'dark:text-slate-400', 'hover:text-slate-700', 'dark:hover:text-slate-200');
                } else {
                    label.classList.remove('bg-white', 'dark:bg-slate-700', 'shadow-sm', 'text-primary', 'dark:text-blue-400');
                    label.classList.add('text-slate-500', 'dark:text-slate-400', 'hover:text-slate-700', 'dark:hover:text-slate-200');
                }
            });
        });
    });
}

async function setupLoginForm(form) {
    const loginButton = form.querySelector('button[type="button"]');
    if (loginButton) {
        loginButton.addEventListener('click', async (e) => {
            e.preventDefault();
            
            const emailInput = form.querySelector('input[type="email"]');
            const passwordInput = form.querySelector('input[type="password"]');
            
            const email = emailInput.value;
            const password = passwordInput.value;
            
            if (!email || !password) {
                alert('Please enter both email and password');
                return;
            }
            
            try {
                const { data, error } = await supabase.auth.signInWithPassword({
                    email,
                    password
                });
                
                if (error) {
                    throw error;
                }
                
                console.log('Login successful', data);
                // The app.js will handle the redirect via the auth state change listener
            } catch (error) {
                console.error('Login error:', error);
                alert(error.error_description || error.message || 'Login failed');
            }
        });
    }
}

async function setupSignupForm(form) {
    const signupButton = form.querySelector('button[type="button"]');
    if (signupButton) {
        signupButton.addEventListener('click', async (e) => {
            e.preventDefault();
            
            const emailInput = form.querySelector('input[type="email"]');
            const passwordInput = form.querySelector('input[type="password"]');
            
            const email = emailInput.value;
            const password = passwordInput.value;
            
            if (!email || !password) {
                alert('Please enter both email and password');
                return;
            }
            
            try {
                const { data, error } = await supabase.auth.signUp({
                    email,
                    password
                });
                
                if (error) {
                    throw error;
                }
                
                console.log('Signup successful', data);
                
                if (data.user) {
                    // If user is confirmed, redirect to dashboard
                    if (data.session) {
                        // The app.js will handle the redirect via the auth state change listener
                    } else {
                        alert('Please check your email to confirm your account');
                    }
                }
            } catch (error) {
                console.error('Signup error:', error);
                alert(error.error_description || error.message || 'Signup failed');
            }
        });
    }
}

// Function to handle password visibility toggle
export function setupPasswordVisibility() {
    const passwordFields = document.querySelectorAll('input[type="password"]');
    passwordFields.forEach(field => {
        const toggleButton = field.parentNode.querySelector('.material-symbols-outlined.text-[20px]');
        if (toggleButton && toggleButton.textContent.trim() === 'visibility') {
            toggleButton.addEventListener('click', () => {
                if (field.type === 'password') {
                    field.type = 'text';
                    toggleButton.textContent = 'visibility_off';
                } else {
                    field.type = 'password';
                    toggleButton.textContent = 'visibility';
                }
            });
        }
    });
}