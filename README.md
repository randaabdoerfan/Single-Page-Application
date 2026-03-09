# Single Page Application (SPA) – React Project

This project is a **Single Page Application (SPA)** built using **React.js**. The application demonstrates client-side routing and smooth navigation between multiple pages without full page reloads.

It includes a **Register Form for an E-commerce page** and a **Counter Page** to demonstrate DOM manipulation and state handling in React.

---
# ScreenShoot
![Single Page Application](./shoot/spa.jpg)

---
# Features

* Single Page Application (SPA) architecture
* Smooth navigation using React Router (no full page reloads)
* Pages included:

  * Home
  * About
  * Contact
  * Register (E-commerce form)
  * Counter (increment, decrement, reset)
* Responsive layout with Bootstrap
* Minimalistic and clean UI
* Counter Page demonstrates React state management

---

# Technologies Used

* React.js
* React Router DOM
* HTML5
* CSS3
* Bootstrap
* Font Awesome (for icons on Counter)

---

# Project Structure

```
spa-project
│
├── public
│
├── src
│   ├── Pages
│   │   ├── Home.js
│   │   ├── About.js
│   │   ├── Contact.js
│   │   ├── Register.js
│   │   └── Counter.js
│   │   └── Navbar.js
│   │
│   ├── App.js
│   └── index.js
│
└── README.md
```

---

# Pages Description

### Home Page

The landing page introducing the website.

### About Page

Provides information about the website or company.

### Contact Page

Contains contact details or a simple contact form.

### Register Page

A registration form for an **E-commerce platform**, with fields like:

* Name
* Email
* Password
* Confirm Password

### Counter Page

A **Counter** demonstrating React state management:

* Increment
* Decrement
* Reset
* Shows the current count dynamically
* Uses Bootstrap and Font Awesome for buttons/icons

---

# Navigation

The application uses **React Router** for smooth navigation between pages:

```
/        → Home
/about   → About
/contact → Contact
/register → Register
/counter → Counter
```

---

# Installation

1. Clone the repository:

```
git clone https://github.com/your-username/spa-project.git
```

2. Install dependencies:

```
npm install
```

3. Run the project:

```
npm start
```

The application will run at:

```
http://localhost:3000
```

---

# Learning Objectives

* Understanding Single Page Application (SPA) concepts
* React component structure
* React Router for page navigation
* Form handling and validation in React
* State management in React (Counter Page)
* Responsive design with Bootstrap

---

# Author

Developed by **Randa Erfan**
