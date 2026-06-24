Password Generator 🔐

A modern and responsive Password Generator built with React.js. This application allows users to generate secure passwords with customizable options, check password strength, copy passwords instantly, manage password history, and switch between light and dark themes.

Live Demo

🚀 Live Website:
Password Generator Live Demo

Features
Generate secure random passwords
Password length customization (4–64 characters)
Include/Exclude:
Uppercase Letters (A-Z)
Lowercase Letters (a-z)
Numbers (0-9)
Special Characters (!@#$%^&*)
Copy password to clipboard
Password strength indicator
Weak
Medium
Strong
Very Strong
Password history (stores last 10 passwords)
Reuse previous passwords
Export password history as TXT file
Dark/Light mode support
Keyboard shortcuts
Fully responsive design
Mobile, Tablet, and Desktop compatible
Technologies Used
React.js
JavaScript (ES6+)
CSS3
React Hooks
useState
useEffect
Project Structure
src/
│
├── components/
│   ├── PasswordDisplay.jsx
│   ├── PasswordOptions.jsx
│   ├── PasswordStrength.jsx
│   └── PasswordHistory.jsx
│
├── App.jsx
├── App.css
├── main.jsx
│
└── index.css
Installation

Clone the repository:

git clone <your-repository-url>

Navigate to the project folder:

cd password-generator

Install dependencies:

npm install

Run the project:

npm run dev
Keyboard Shortcuts
Shortcut	Action
Ctrl + Enter	Generate Password
Ctrl + C	Copy Password
Password Strength Logic

The application evaluates password strength based on:

Password length
Character variety
Uppercase letters
Lowercase letters
Numbers
Special characters
Responsive Design

The application is optimized for:

📱 Mobile Devices
📱 Tablets
💻 Laptops
🖥 Desktop Screens
Future Improvements
Password entropy calculation
Password breach detection
Multiple password generation
Custom themes
Password save and sync feature
