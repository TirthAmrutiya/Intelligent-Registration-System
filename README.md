# Intelligent Registration System

A modern, responsive web application for user registration with intelligent form validation, cascading dropdowns, and a beautiful UI.

## Features

- **Smart Form Validation**: Real-time validation for all fields with clear error messages
- **Cascading Dropdowns**: Country → State → City selection with automatic population
- **Password Strength Indicator**: Visual feedback on password security"
- **Responsive Design**: Works perfectly on desktop, tablet, and mobile devices
- **Modern UI**: Glassmorphism design with smooth animations and gradients
- **Accessibility**: Keyboard navigation and screen reader friendly

## Technologies Used

- HTML5
- CSS3 (with Inter font from Google Fonts)
- JavaScript (ES6+)
- Playwright for testing

## Setup Instructions

1. **Clone or Download**: Place all files in your project directory
2. **Open in Browser**: Double-click `index.html` or open with your preferred browser
3. **Run Tests** (optional):
   - Install Node.js and npm
   - Run `npm install` to install dependencies
   - Run `npx playwright test` to execute tests

## Form Fields

- **Required**: First Name, Last Name, Email, Phone, Gender, Password, Confirm Password, Terms
- **Optional**: Age, Address, Country/State/City
- **Validations**: Email format, phone numbers only, password strength, disposable email blocking

## Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## Project Structure

├── index.html          # Main HTML file
├── styles.css          # Styling and responsive design
├── script.js           # Form logic and validation
├── tests/
│   └── form.spec.js    # Playwright test suite
└── README.md           # This file

## Testing

The project includes comprehensive Playwright tests covering:

- **Positive Flow**: Successful registration with valid data
- **Negative Flows**: Missing fields, invalid email, weak password, unchecked terms
- **Logic Validation**: Cascading dropdowns (Country → State → City)
- **Boundary Cases**: Long inputs, invalid formats
- **Usability**: Keyboard navigation, accessibility features
- **Security**: Password masking, disposable email blocking

Run tests with `npx playwright test`.

## Screenshots

- Empty form
- Form with validation errors
- Successful submission
- Cascading dropdowns in action
- Mobile responsive view
- Test execution results

## Usage

1. Fill in all required fields
2. Select country to populate states, then state to populate cities
3. Ensure password is strong and matches confirmation
4. Accept terms and conditions
5. Submit to see success message

The form provides instant feedback for any validation errors and guides users through the registration process smoothly.
