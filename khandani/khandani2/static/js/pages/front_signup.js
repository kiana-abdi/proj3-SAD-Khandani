const usernameInput = document.getElementById('username');
const emailInput = document.getElementById('email');
const passwordInput = document.getElementById('password');
const confirmPasswordInput = document.getElementById('confirm-password');
const registerBtn = document.getElementById('register-btn');
const togglePassword = document.getElementById('toggle-password');
const toggleConfirmPassword = document.getElementById('toggle-confirm-password');

let isPasswordVisible = false;
let isConfirmPasswordVisible = false;

function isValidEmail(email) {
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailPattern.test(email);
}

function showError(inputElement, message, errorElementId) {
    const errorDiv = document.getElementById(errorElementId);
    if (errorDiv) {
        errorDiv.textContent = message;
        errorDiv.style.display = 'block';
    }
    inputElement.style.borderColor = '#d32f2f';
}

function clearError(inputElement, errorElementId) {
    const errorDiv = document.getElementById(errorElementId);
    if (errorDiv) {
        errorDiv.textContent = '';
        errorDiv.style.display = 'none';
    }
    inputElement.style.borderColor = '#E8DDD0';
}

function validateForm() {
    let isValid = true;
    
    const username = usernameInput.value.trim();
    const email = emailInput.value.trim();
    const password = passwordInput.value.trim();
    const confirmPassword = confirmPasswordInput.value.trim();
    
    clearError(usernameInput, 'username-error');
    clearError(emailInput, 'email-error');
    clearError(passwordInput, 'password-error');
    clearError(confirmPasswordInput, 'confirm-password-error');
    
    if (username === '') {
        showError(usernameInput, 'تکمیل این بخش اجباری می‌باشد', 'username-error');
        isValid = false;
    } else if (username.length < 3) {
        showError(usernameInput, 'نام کاربری باید حداقل ۳ کاراکتر باشد', 'username-error');
        isValid = false;
    }
    
    if (email === '') {
        showError(emailInput, 'تکمیل این بخش اجباری می‌باشد', 'email-error');
        isValid = false;
    } else if (!isValidEmail(email)) {
        showError(emailInput, 'لطفا یک ایمیل معتبر وارد کنید', 'email-error');
        isValid = false;
    }
    
    if (password === '') {
        showError(passwordInput, 'تکمیل این بخش اجباری می‌باشد', 'password-error');
        isValid = false;
    } else if (password.length < 8) {
        showError(passwordInput, 'رمز عبور باید حداقل ۸ کاراکتر باشد', 'password-error');
        isValid = false;
    }
    
    if (confirmPassword === '') {
        showError(confirmPasswordInput, 'تکمیل این بخش اجباری می‌باشد', 'confirm-password-error');
        isValid = false;
    } else if (password !== confirmPassword) {
        showError(confirmPasswordInput, 'رمز عبور و تکرار آن مطابقت ندارند', 'confirm-password-error');
        isValid = false;
    }
    
    return isValid;
}

function showSuccess() {
    const successDiv = document.createElement('div');
    successDiv.className = 'success-message';
    successDiv.textContent = '✓ ثبت نام با موفقیت انجام شد!';
    successDiv.style.color = '#2e7d32';
    successDiv.style.fontSize = '0.9rem';
    successDiv.style.textAlign = 'center';
    successDiv.style.marginTop = '1rem';
    successDiv.style.padding = '0.5rem';
    successDiv.style.backgroundColor = '#e8f5e9';
    successDiv.style.borderRadius = '0.5rem';
    
    const registerPrompt = document.querySelector('.register-prompt');
    registerPrompt.parentElement.insertBefore(successDiv, registerBtn);
    
    const username = usernameInput.value.trim();
    
    setTimeout(() => {
        localStorage.setItem('isLoggedIn', 'true');
        localStorage.setItem('loggedInUsername', username);
        window.location.href = '../base.html';
    }, 500);
}

registerBtn.addEventListener('click', function(e) {
    e.preventDefault();
    
    if (validateForm()) {
        showSuccess();
    }
});

togglePassword.addEventListener('click', function() {
    isPasswordVisible = !isPasswordVisible;
    if (isPasswordVisible) {
        passwordInput.type = 'text';
        togglePassword.innerHTML = '<i class="fas fa-eye-slash"></i>';
    } else {
        passwordInput.type = 'password';
        togglePassword.innerHTML = '<i class="fas fa-eye"></i>';
    }
});

toggleConfirmPassword.addEventListener('click', function() {
    isConfirmPasswordVisible = !isConfirmPasswordVisible;
    if (isConfirmPasswordVisible) {
        confirmPasswordInput.type = 'text';
        toggleConfirmPassword.innerHTML = '<i class="fas fa-eye-slash"></i>';
    } else {
        confirmPasswordInput.type = 'password';
        toggleConfirmPassword.innerHTML = '<i class="fas fa-eye"></i>';
    }
});

usernameInput.addEventListener('input', function() {
    clearError(usernameInput, 'username-error');
});

emailInput.addEventListener('input', function() {
    clearError(emailInput, 'email-error');
});

passwordInput.addEventListener('input', function() {
    clearError(passwordInput, 'password-error');
    if (confirmPasswordInput.value.trim() !== '') {
        if (passwordInput.value.trim() !== confirmPasswordInput.value.trim()) {
            showError(confirmPasswordInput, 'رمز عبور و تکرار آن مطابقت ندارند', 'confirm-password-error');
        } else {
            clearError(confirmPasswordInput, 'confirm-password-error');
        }
    }
});

confirmPasswordInput.addEventListener('input', function() {
    clearError(confirmPasswordInput, 'confirm-password-error');
    if (passwordInput.value.trim() !== confirmPasswordInput.value.trim()) {
        showError(confirmPasswordInput, 'رمز عبور و تکرار آن مطابقت ندارند', 'confirm-password-error');
    }
});