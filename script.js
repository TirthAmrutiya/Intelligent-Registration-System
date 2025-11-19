// Data for cascading dropdowns
const data = {
    USA: {
        California: ['Los Angeles', 'San Francisco', 'San Diego'],
        Texas: ['Houston', 'Dallas', 'Austin'],
        NewYork: ['New York City', 'Buffalo', 'Albany']
    },
    India: {
        Maharashtra: ['Mumbai', 'Pune', 'Nagpur'],
        Karnataka: ['Bangalore', 'Mysore', 'Mangalore'],
        Gujarat: ['Ahmedabad', 'Surat', 'Vadodara']
    },
    UK: {
        England: ['London', 'Manchester', 'Birmingham'],
        Scotland: ['Edinburgh', 'Glasgow', 'Aberdeen'],
        Wales: ['Cardiff', 'Swansea', 'Newport']
    }
};

// Disposable email domains
const disposableDomains = ['mailinator.com', '10minutemail.com', 'temp-mail.org'];

const form = document.getElementById('registrationForm');
const submitBtn = document.getElementById('submitBtn');
const successMessage = document.getElementById('successMessage');

// Elements
const firstName = document.getElementById('firstName');
const lastName = document.getElementById('lastName');
const email = document.getElementById('email');
const phone = document.getElementById('phone');
const gender = document.getElementById('gender');
const password = document.getElementById('password');
const confirmPassword = document.getElementById('confirmPassword');
const terms = document.getElementById('terms');
const country = document.getElementById('country');
const state = document.getElementById('state');
const city = document.getElementById('city');

// Error elements
const firstNameError = document.getElementById('firstNameError');
const lastNameError = document.getElementById('lastNameError');
const emailError = document.getElementById('emailError');
const phoneError = document.getElementById('phoneError');
const genderError = document.getElementById('genderError');
const passwordError = document.getElementById('passwordError');
const confirmPasswordError = document.getElementById('confirmPasswordError');
const termsError = document.getElementById('termsError');

// Password strength
const passwordStrength = document.getElementById('passwordStrength');

// Validation functions
function validateRequired(field, errorElement) {
    if (!field.value.trim()) {
        field.classList.add('invalid');
        errorElement.textContent = 'This field is required.';
        return false;
    } else {
        field.classList.remove('invalid');
        errorElement.textContent = '';
        return true;
    }
}

function validateEmail() {
    const emailValue = email.value.trim();
    if (!emailValue) {
        email.classList.add('invalid');
        emailError.textContent = 'Email is required.';
        return false;
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(emailValue)) {
        email.classList.add('invalid');
        emailError.textContent = 'Please enter a valid email address.';
        return false;
    }
    const domain = emailValue.split('@')[1];
    if (disposableDomains.includes(domain)) {
        email.classList.add('invalid');
        emailError.textContent = 'Disposable email domains are not allowed.';
        return false;
    }
    email.classList.remove('invalid');
    emailError.textContent = '';
    return true;
}

function validatePhone() {
    const phoneValue = phone.value.trim();
    if (!phoneValue) {
        phone.classList.add('invalid');
        phoneError.textContent = 'Phone number is required.';
        return false;
    }
    const phoneRegex = /^[0-9+\-\s()]+$/;
    if (!phoneRegex.test(phoneValue)) {
        phone.classList.add('invalid');
        phoneError.textContent = 'Please enter a valid phone number (numbers only).';
        return false;
    }
    phone.classList.remove('invalid');
    phoneError.textContent = '';
    return true;
}

function checkPasswordStrength() {
    const pwd = password.value;
    let strength = 0;
    if (pwd.length >= 8) strength++;
    if (/[a-z]/.test(pwd)) strength++;
    if (/[A-Z]/.test(pwd)) strength++;
    if (/[0-9]/.test(pwd)) strength++;
    if (/[^A-Za-z0-9]/.test(pwd)) strength++;

    passwordStrength.className = '';
    if (strength <= 2) {
        passwordStrength.classList.add('weak');
    } else if (strength <= 3) {
        passwordStrength.classList.add('medium');
    } else {
        passwordStrength.classList.add('strong');
    }
}

function validatePassword() {
    const pwd = password.value;
    if (!pwd) {
        password.classList.add('invalid');
        passwordError.textContent = 'Password is required.';
        return false;
    }
    if (pwd.length < 6) {
        password.classList.add('invalid');
        passwordError.textContent = 'Password must be at least 6 characters long.';
        return false;
    }
    password.classList.remove('invalid');
    passwordError.textContent = '';
    return true;
}

function validateConfirmPassword() {
    const pwd = password.value;
    const confPwd = confirmPassword.value;
    if (!confPwd) {
        confirmPassword.classList.add('invalid');
        confirmPasswordError.textContent = 'Please confirm your password.';
        return false;
    }
    if (pwd !== confPwd) {
        confirmPassword.classList.add('invalid');
        confirmPasswordError.textContent = 'Passwords do not match.';
        return false;
    }
    confirmPassword.classList.remove('invalid');
    confirmPasswordError.textContent = '';
    return true;
}

function validateTerms() {
    if (!terms.checked) {
        termsError.textContent = 'You must agree to the Terms & Conditions.';
        return false;
    } else {
        termsError.textContent = '';
        return true;
    }
}

function validateForm() {
    const isFirstNameValid = validateRequired(firstName, firstNameError);
    const isLastNameValid = validateRequired(lastName, lastNameError);
    const isEmailValid = validateEmail();
    const isPhoneValid = validatePhone();
    const isGenderValid = validateRequired(gender, genderError);
    const isPasswordValid = validatePassword();
    const isConfirmPasswordValid = validateConfirmPassword();
    const isTermsValid = validateTerms();

    const allValid = isFirstNameValid && isLastNameValid && isEmailValid && isPhoneValid && isGenderValid && isPasswordValid && isConfirmPasswordValid && isTermsValid;
    submitBtn.disabled = !allValid;
    return allValid;
}

// Event listeners
firstName.addEventListener('input', () => {
    validateRequired(firstName, firstNameError);
    validateForm();
});
lastName.addEventListener('input', () => {
    validateRequired(lastName, lastNameError);
    validateForm();
});
email.addEventListener('input', () => {
    validateEmail();
    validateForm();
});
phone.addEventListener('input', () => {
    validatePhone();
    validateForm();
});
gender.addEventListener('change', () => {
    validateRequired(gender, genderError);
    validateForm();
});
password.addEventListener('input', () => {
    checkPasswordStrength();
    validatePassword();
    validateConfirmPassword();
    validateForm();
});
confirmPassword.addEventListener('input', () => {
    validateConfirmPassword();
    validateForm();
});
terms.addEventListener('change', () => {
    validateTerms();
    validateForm();
});

// Cascading dropdowns
country.addEventListener('change', function() {
    const selectedCountry = this.value;
    state.innerHTML = '<option value="">Select State</option>';
    city.innerHTML = '<option value="">Select City</option>';
    if (selectedCountry && data[selectedCountry]) {
        state.disabled = false;
        Object.keys(data[selectedCountry]).forEach(stateName => {
            const option = document.createElement('option');
            option.value = stateName;
            option.textContent = stateName;
            state.appendChild(option);
        });
        city.disabled = true;
    } else {
        state.disabled = true;
        city.disabled = true;
    }
});

state.addEventListener('change', function() {
    const selectedCountry = country.value;
    const selectedState = this.value;
    city.innerHTML = '<option value="">Select City</option>';
    if (selectedCountry && selectedState && data[selectedCountry][selectedState]) {
        city.disabled = false;
        data[selectedCountry][selectedState].forEach(cityName => {
            const option = document.createElement('option');
            option.value = cityName;
            option.textContent = cityName;
            city.appendChild(option);
        });
    } else {
        city.disabled = true;
    }
});

// Form submission
form.addEventListener('submit', function(e) {
    e.preventDefault();
    if (validateForm()) {
        form.style.display = 'none';
        successMessage.style.display = 'block';
    }
});

// Initial validation
validateForm();
