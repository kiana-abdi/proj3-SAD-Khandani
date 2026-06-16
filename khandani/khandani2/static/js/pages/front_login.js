const emailInput = document.getElementById('emailInput');
const passwordInput = document.getElementById('passwordInput');
const loginBtn = document.getElementById('loginBtn');
const togglePassword = document.getElementById('togglePassword');

let isPasswordVisible = false;

togglePassword.addEventListener('click', function() {
    isPasswordVisible = !isPasswordVisible;
    
    if (isPasswordVisible) {
        passwordInput.type = 'text';
        togglePassword.classList.remove('fa-eye');
        togglePassword.classList.add('fa-eye-slash');
        togglePassword.style.webkitTextStroke = '0';
        togglePassword.style.color = '#6D071A';
    } else {
        passwordInput.type = 'password';
        togglePassword.classList.remove('fa-eye-slash');
        togglePassword.classList.add('fa-eye');
    }
});

function removeErrorMessage(inputElement) {
    const existingError = inputElement.parentElement.querySelector('.error-message');
    if (existingError) {
        existingError.remove();
    }
    inputElement.style.borderColor = '#E8DDD0';
}

function showError(inputElement, message) {
    removeErrorMessage(inputElement);
    
    inputElement.style.borderColor = '#d32f2f';
    inputElement.style.boxShadow = '0 0 0 2px rgba(211, 47, 47, 0.2)';
    
    const errorDiv = document.createElement('div');
    errorDiv.className = 'error-message';
    errorDiv.textContent = message;
    
    inputElement.parentElement.appendChild(errorDiv);
}

function isValidEmail(email) {
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailPattern.test(email);
}

function isValidPassword(password) {
    return password.length >= 8;
}

function validateForm() {
    let isValid = true;
    
    removeErrorMessage(emailInput);
    removeErrorMessage(passwordInput);
    
    const email = emailInput.value.trim();
    const password = passwordInput.value.trim();
    
    if (email === '') {
        showError(emailInput, 'تکمیل این بخش اجباری می‌باشد');
        isValid = false;
    } else if (!isValidEmail(email)) {
        showError(emailInput, 'لطفا یک ایمیل معتبر وارد کنید');
        isValid = false;
    }
    
    if (password === '') {
        showError(passwordInput, 'تکمیل این بخش اجباری می‌باشد');
        isValid = false;
    } else if (!isValidPassword(password)) {
        showError(passwordInput, 'رمز عبور باید حداقل ۸ کاراکتر باشد');
        isValid = false;
    }
    
    return isValid;
}

function removeGeneralError() {
    const existingGeneralError = document.querySelector('.general-error');
    if (existingGeneralError) {
        existingGeneralError.remove();
    }
}

function showGeneralError() {
    removeGeneralError();
    
    const generalError = document.createElement('div');
    generalError.className = 'general-error';
    generalError.textContent = 'ایمیل یا رمز عبور اشتباه است';
    
    const registerPrompt = document.querySelector('.register-prompt');
    registerPrompt.parentElement.insertBefore(generalError, loginBtn);
}

function showSuccess() {
    removeGeneralError();
    
    const existingSuccess = document.querySelector('.success-message');
    if (existingSuccess) {
        existingSuccess.remove();
    }
    
    const successDiv = document.createElement('div');
    successDiv.className = 'success-message';
    successDiv.textContent = '✓ ورود با موفقیت انجام شد!';
    
    const registerPrompt = document.querySelector('.register-prompt');
    registerPrompt.parentElement.insertBefore(successDiv, loginBtn);
    
    setTimeout(() => {
        localStorage.setItem('isLoggedIn', 'true');
        const email = emailInput.value.trim();
        const usernameFromEmail = email.split('@')[0];
        localStorage.setItem('loggedInUsername', usernameFromEmail);
        window.location.href = '../base.html';
    }, 500);
}

function checkLogin(email, password) {
    const validEmail = "kiana@gmail.com";
    const validPassword = "12345678";
    
    return (email === validEmail && password === validPassword);
}

loginBtn.addEventListener('click', function(e) {
    e.preventDefault();
    
    removeGeneralError();
    
    const existingSuccess = document.querySelector('.success-message');
    if (existingSuccess) {
        existingSuccess.remove();
    }
    
    if (validateForm()) {
        const email = emailInput.value.trim();
        const password = passwordInput.value.trim();
        
        if (checkLogin(email, password)) {
            showSuccess();
        } else {
            showGeneralError();
        }
    }
});

emailInput.addEventListener('input', function() {
    removeErrorMessage(emailInput);
    removeGeneralError();
    
    const existingSuccess = document.querySelector('.success-message');
    if (existingSuccess) {
        existingSuccess.remove();
    }
});

passwordInput.addEventListener('input', function() {
    removeErrorMessage(passwordInput);
    removeGeneralError();
    
    const existingSuccess = document.querySelector('.success-message');
    if (existingSuccess) {
        existingSuccess.remove();
    }
});