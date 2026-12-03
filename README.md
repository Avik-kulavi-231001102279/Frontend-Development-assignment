# React Development Assignments

A collection of **13 React.js assignments** covering core to advanced frontend development, including JSX, reusable components, Props, State Management, API Integration, Context API, React Router, Authentication, Data Visualization, CRUD with REST APIs, and Redux Toolkit with Testing.

These projects were developed as part of **Frontend Development / React Development coursework**.

---

## 📚 Assignments Overview

| Assignment    | Project                              | Main Concepts                                                 |
| ------------- | ------------------------------------ | ------------------------------------------------------------- |
| Assignment 1  | Personal Portfolio                   | React Environment, JSX, Components, CSS                       |
| Assignment 2  | Student Information Management       | Props, Reusable Components, Data Passing                      |
| Assignment 3  | Farm Employee Directory              | useState, Events, Conditional Rendering                       |
| Assignment 4  | Weather Dashboard                    | API, Fetch, Async/Await, useEffect                            |
| Assignment 5  | Online Shopping Cart                 | useReducer, Context API, State Management                     |
| Assignment 6  | Task Manager                         | React Router, Nested Routes, Dynamic Routes                   |
| Assignment 7  | Authentication System                | Local Storage, Route Protection, Authentication               |
| Assignment 8  | Expense Tracker                      | Forms, Controlled Components, Charts, CSV Export              |
| Assignment 9  | Blog Application                     | CRUD, REST API, Axios, JSON Server                            |
| Assignment 10 | Movie Search Application             | Third-party APIs, Debouncing, Search Optimization, Pagination |
| Assignment 11 | React Dashboard                      | Dashboard Design, Charts, Tables, Material UI                 |
| Assignment 12 | E-Commerce Application               | Redux Toolkit, Entity Adapter, Async Thunks, Middleware       |
| Assignment 13 | Student Attendance Management System | Redux Toolkit, Multi-Slice Store, Selectors, Reports & Charts |

---

# 🚀 Assignment 1: React Environment Setup and Personal Portfolio

## 📌 Problem Statement

Develop a simple personal portfolio webpage using React.

## 🎯 Prerequisites

* Installation of React Development Environment
* JSX
* Reusable Components
* React Project Structure

## ✨ Requirements

* Header
* Footer
* Navigation Bar
* About Me
* Education
* Skills
* Contact Information
* Minimum 6 components
* Responsive Design
* External CSS
* JSX only

## 🧩 Main Concepts

* React Components
* JSX
* Component Reusability
* Props
* Responsive CSS
* React Project Structure

## 🛠️ Technologies

* React.js
* JavaScript
* JSX
* CSS
* Vite

---

# 🎓 Assignment 2: Student Information Management using Props

## 📌 Problem Statement

Create a student information portal where each student card displays important student details.

## 🎯 Prerequisites

* Props
* Component Reusability
* Data Passing

## ✨ Requirements

Each student card displays:

* Student Name
* Roll Number
* Department
* Semester
* CGPA
* Photo

## 🧩 Components

* App
* Header
* Student List
* Student Card
* Footer

## ✨ Features

* Student information displayed through reusable components
* Data passed using Props
* Student cards generated dynamically
* CGPA-based sorting
* Responsive user interface

## 🛠️ Technologies

* React.js
* JSX
* JavaScript
* CSS
* Props

---

# 👨‍🌾 Assignment 3: Farm Employee Directory using State and Events

## 📌 Problem Statement

Build an Employee Directory to maintain employee information of a farm.

## 🎯 Prerequisites

* `useState()`
* Event Handling
* Conditional Rendering

## 👤 Employee Information

Each employee contains:

* Name
* Employee ID
* Department Name
* Gender
* Phone Number
* Local Address
* Permanent Address

## ✨ Features

* Add Employee
* Edit Employee
* Delete Employee
* Search Employee
* Employee Count
* Department Filter
* Employee Information Management
* Form Validation
* Responsive Design

## 🧩 Main Concepts

* React State
* Event Handling
* Controlled Forms
* Conditional Rendering
* Array Operations
* Reusable Components

## 🛠️ Technologies

* React.js
* JavaScript
* JSX
* CSS

---

# 🌦️ Assignment 4: Weather Dashboard using API

## 📌 Problem Statement

Develop a weather application using the OpenWeatherMap API.

## 🎯 Prerequisites

* API Integration
* Fetch API
* Async/Await
* `useEffect()`

## 🌤️ Weather Information

The dashboard displays:

* Temperature
* Humidity
* Wind Speed
* Weather Icon
* Sunrise Time
* Sunset Time

## ✨ Features

* Search Weather by City
* Weather API Integration
* Loading Spinner
* Error Handling
* Current Weather Information
* Responsive Dashboard
* Dynamic Weather UI

## 🔌 API

The application uses the **OpenWeatherMap API** to retrieve weather information.

## 🧩 Main Concepts

* REST API
* Fetch
* Async/Await
* `useEffect()`
* API Response Handling
* Loading State
* Error State

## 🛠️ Technologies

* React.js
* OpenWeatherMap API
* JavaScript
* JSX
* CSS
* Vite

---

# 🛒 Assignment 5: Online Shopping Cart

## 📌 Problem Statement

Create an online shopping cart using React state management concepts.

## 🎯 Prerequisites

* `useReducer()`
* Context API
* State Management

## ✨ Features

* Product List
* Add to Cart
* Remove Item
* Quantity Update
* Grand Total
* Coupon Code
* Percentage-based Discount
* GST Calculation
* Cart Summary
* Dynamic Price Calculation

## 💰 Price Calculation

The cart calculates:

```text
Subtotal
    ↓
Coupon Discount
    ↓
Discounted Price
    ↓
GST
    ↓
Grand Total
```

## 🧩 Main Concepts

* `useReducer()`
* Context API
* Global State
* Cart State Management
* Reducer Actions
* Dynamic Calculations

## 🛠️ Technologies

* React.js
* JavaScript
* JSX
* Context API
* useReducer
* CSS

---

# 📋 Assignment 6: Task Manager with Routing

## 📌 Problem Statement

Build a single-page Task Manager application using React.

The application allows users to create, view, update, complete, filter, and delete tasks.

## 🎯 Prerequisites

* React Router
* Nested Routes
* Dynamic Routes

## 📝 Task Fields

Each task contains:

* Task Header
* Task Description
* Priority

  * High
  * Medium
  * Low
* Category

  * Academic
  * Personal
* Raised Date and Time
* Due Date
* Status

  * Raised
  * Pending
  * Closed

## 📄 Pages

* Dashboard
* Tasks
* Add Task
* Task Details
* Completed Tasks

## ✨ Features

* Create Tasks
* View Tasks
* Edit Tasks
* Delete Tasks
* Complete Tasks
* Task Filtering
* Priority Management
* Category Management
* Automatic Raised Date and Time
* Due Date Management
* Task Status Management
* URL Parameters
* Dynamic Routes
* Navigation
* Protected Route
* Responsive Design

## 🧩 Main Concepts

* React Router
* Nested Routes
* Dynamic Routes
* URL Parameters
* Navigation
* Protected Routes
* State Management
* Reusable Components

## 🛠️ Technologies

* React.js
* React Router
* JavaScript
* JSX
* CSS
* Vite

---

# 🔐 Assignment 7: Authentication System

## 📌 Problem Statement

Implement an authentication system integrated with the Task Manager application from Assignment 6.

## 🎯 Prerequisites

* Local Storage
* Route Protection

## ✨ Features

### 🔑 Authentication

* Login
* Logout
* Registration
* Username Validation
* Password Validation

### 🛡️ Protected Routes

* Protected Dashboard
* Authentication-based Navigation
* Unauthorized Access Prevention

### 💾 Remember User

The system provides a **Remember User** functionality to maintain the user's authentication state.

### 🎫 JWT Token Simulation

The project simulates JWT-based authentication validation on the frontend for educational purposes.

### 🔒 Password Validation

* Password Required
* Password Strength Detection
* Password Strength Indicator
* Validation Feedback

## 🧩 Main Concepts

* Authentication
* Context API
* Protected Routes
* Local Storage
* JWT Token Simulation
* Form Validation
* Password Strength
* Route Protection

## 🛠️ Technologies

* React.js
* React Router
* JavaScript
* JSX
* Context API
* CSS
* Vite

---

# 💸 Assignment 8: Expense Tracker

## 📌 Problem Statement

Develop a responsive Expense Tracker Single Page Application (SPA) using React to record, manage, categorize, search, filter, and analyze income and expenses.

## 🎯 Prerequisites

* Forms
* Controlled Components
* Charts

## ✨ Features

* Add Expense & Income
* Delete Expense
* Monthly Summary
* Search & Category Filter
* Pie Chart for Expenses by Category
* Bar Chart for Income vs Expense
* Line Chart for Per-Day Expenses Trend
* Export CSV
* Persist Data with `localStorage`

## 🧩 Main Concepts

* Controlled Forms
* Data Visualization (Pie, Bar, Line Charts)
* Filtering & Monthly Aggregation
* CSV Export
* `localStorage` Persistence
* Responsive SPA Design

## 🛠️ Technologies

* React.js
* Recharts
* Redux Toolkit
* React Router
* Tailwind CSS
* JavaScript
* Vite

---

# 📝 Assignment 9: Blog Application using CRUD

## 📌 Problem Statement

Develop a Blog Application using React.js supporting full CRUD operations, media content (text, images, videos), a 1000-word limit, and JSON Server (`db.json`) as a mock REST API.

## 🎯 Prerequisites

* CRUD Operations
* REST API
* Axios

## ✨ Features

* Add, Edit, View & Delete Blog Posts
* Support for Text, Images, and Videos
* 1000-Word Content Limit Validation
* Search Blog by Keyword
* JSON Server Mock API (`db.json` with `blogs` collection)
* Loading Indicator, API Error Message & Empty State Handling

## 🧩 Main Concepts

* REST API & CRUD
* Axios / HTTP Requests
* Form & Word-Limit Validation
* Loading, Error & Empty States
* React Router

## 🛠️ Technologies

* React.js
* React Router
* Axios
* JSON Server
* JavaScript
* JSX
* CSS
* Vite

---

# 🎬 Assignment 10: Movie Search Application

## 📌 Problem Statement

Create a movie search application using the OMDb API with search optimization, pagination, movie details, and favorites management.

## 🎯 Prerequisites

* Third-party APIs
* Debouncing
* Search Optimization

## ✨ Features

* Movie Search with Debouncing
* Movie Details View
* Ratings & Poster Display
* Pagination
* Favorites (Add to & Select from Favorites)

## 🔌 API

The application uses the **OMDb API** to fetch movie listings and detailed movie metadata.

## 🧩 Main Concepts

* Third-party API Integration
* Debouncing & Search Optimization
* Pagination
* Favorites State Management
* Dynamic Routing

## 🛠️ Technologies

* React.js
* OMDb API
* Axios
* React Router
* Tailwind CSS
* JavaScript
* Vite

---

# 📊 Assignment 11: React Dashboard

## 📌 Problem Statement

Develop an analytics dashboard for an order management system displaying KPI widgets, graphical trends, status indicators, and multi-criteria filtering.

## 🎯 Prerequisites

* Dashboard Design
* Charts
* Tables

## ✨ Features

* KPI Widgets (Revenue, Sales, Orders, Customers, Recent Orders)
* Revenue / Sales Trend Line Chart
* Order Status Pie Chart
* Colored Order Status Indicators (`Completed`, `Processing`, `Pending`, `Cancelled`)
* Filter by Date Range, Category, and Status

## 🧩 Main Concepts

* Analytics Dashboard Layout
* Data Visualization
* Tabular Data & Filtering
* Material UI Theming & Components

## 🛠️ Technologies

* React.js
* Material UI (`@mui/material`)
* Recharts
* React Router
* JavaScript
* Vite

---

# 🛍️ Assignment 12: E-Commerce Application (Redux Toolkit)

## 📌 Problem Statement

Develop an E-Commerce Application powered by Redux Toolkit (`Smart-Shopping`) fetching products from the Fake Store API, with cart, authentication, checkout, order history, persistence, and unit tests.

## 🎯 Prerequisites

* Redux Toolkit (`configureStore()`, `createSlice()`, `createAsyncThunk()`, `extraReducers`, `createEntityAdapter()`)
* Memoized Selectors & Custom Middleware
* State Persistence & Testing

## ✨ Features

* Fetch Products from Fake Store API
* Category View & Product Details
* Search, Sort, and Filter Products
* Cart Management (Add, Quantity Update, Subtotal, Discounts, Tax & Final Price)
* Simulated Login/Logout & Protected Routes
* Checkout Workflow, Order Confirmation & Order History
* Loading, Failure & Empty State Handling
* Persistent Cart & User Preferences across Refreshes

## 🧩 Main Concepts

* Normalized Entities (`createEntityAdapter()`)
* Async Thunks & Request Lifecycle (`pending` / `fulfilled` / `rejected`)
* Memoized Selectors & Derived Totals
* Custom Middleware (Action Logging / Analytics)
* Reducers, Selectors & Async Flow Testing

## 🛠️ Technologies

* React.js
* Redux Toolkit & React Redux
* React Router
* Fake Store API
* Tailwind CSS
* Vitest & Testing Library
* Vite

---

# 🎓 Assignment 13: Student Attendance Management System

## 📌 Problem Statement

Build a centralized Student Attendance Management System using Redux Toolkit to manage student records, mark/update attendance, track low-attendance alerts, visualize analytics, and export CSV reports.

## 🎯 Prerequisites

* Redux Toolkit (`configureStore()`, `createSlice()`, `createAsyncThunk()`, `extraReducers`)
* `useDispatch()` & `useSelector()`
* Multiple Slices, Derived State & Memoized Selectors
* Middleware, State Persistence & Testing

## ✨ Features

* Add, Edit & Delete Student Records (ID, Name, Department, Semester, Section, Email)
* Search by ID/Name & Filter by Department, Semester, or Section
* Class Selection by Date, Subject, Semester, and Section
* Mark & Update Attendance (`Present (P)`, `Absent (A)`, `Internship Placed (PL)`, `Official Engagement (E)`)
* Duplicate Attendance Prevention (per Student, Subject & Date)
* Live Counters (Total, Present, Absent, Late) & Individual Attendance Percentages
* Configurable Low-Attendance Alert Threshold (e.g., 45%)
* Daily & Monthly Reports Filtered by Student, Subject, Semester & Date Range
* Attendance Percentage Charts & CSV Report Export

## 🧩 Main Concepts

* Multi-Slice Store (Students, Attendance, Filters)
* Derived State & Memoized Selectors
* Async Thunks & API State Handling
* Action Logging Middleware & `redux-persist`
* Reducers, Selectors & Attendance Calculation Testing

## 🛠️ Technologies

* React.js
* Redux Toolkit & React Redux
* `redux-persist`
* Recharts
* React Router
* Vitest & Testing Library
* Vite

---

# 📂 General Project Structure

Each assignment is maintained as an independent React project.

```text
Frontend-Development-Assignments/
│
├── Personal-Portfolio/
│
├── Student-Information-Management-Portal/
│
├── Farm-Employee-Directory-Management-System/
│
├── Weather-Dashboard/
│
├── Online-Shopping-Cart/
│
├── Smart-Task-Manager/
│
├── Authentication-System/
│
├── Expense-Tracker/
│
├── Blog-Application/
│
├── Movie-Search-Application/
│
├── React-Dashboard/
│
├── Smart-Shopping/
│
└── Student-Attendance-Management-System/
```
---

# ⚙️ Installation and Setup

## 1. Clone the Repository

```bash
git clone https://github.com/Avik-kulavi-231001102279/Frontend-Development-assignment.git
```

## 2. Open the Project

```bash
cd Frontend-Development-Assignments
```

## 3. Navigate to an Assignment

Example:

```bash
cd Personal-Portfolio
```

## 4. Install Dependencies

```bash
npm install
```

## 5. Start Development Server

```bash
npm run dev
```

The application will normally be available at:

```text
http://localhost:5173
```

---

# 🔑 Environment Variables

For projects that require external APIs or backend services, create a `.env` file in the appropriate project.

> Never commit API keys, passwords, tokens, or other sensitive credentials to GitHub.

---

# 👨‍💻 Author

**Avik Kulavi**

BCA — Techno India University, Kolkata

**GitHub:**
https://github.com/Avik-kulavi-231001102279

**Portfolio:**
personal-portfolio-flame-omega-85.vercel.app

---

# 📌 Note

These projects were created for educational and academic purposes to demonstrate different concepts of modern React.js development.

Each assignment focuses on a specific set of React concepts and progressively builds knowledge from basic components to routing, state management, API integration, authentication, data visualization, and Redux Toolkit.