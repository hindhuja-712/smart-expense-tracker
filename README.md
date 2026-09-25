# 💰 Smart Expense Tracker

A responsive and user-friendly web application for tracking income, expenses, budgets, and financial activity. The application provides a clean dashboard with transaction management, expense analytics, budget tracking, and local data persistence.

🔗 **Live Demo:** [Smart Expense Tracker](https://smart-expense-tracker-one-hazel.vercel.app/)

---

## 📖 About the Project

**Smart Expense Tracker** is a frontend web application developed to make personal expense management simple, organized, and easy to use.

The application allows users to record income and expenses, manage transactions, monitor their balance, set a monthly budget, and analyze spending by category.

The project is built using **HTML, CSS, and JavaScript** without an external backend or database. Transaction and budget data are stored using the browser's **LocalStorage**, allowing data to persist after refreshing the page.

---

## ✨ Features

### 💵 Transaction Management

* Add income transactions
* Add expense transactions
* Edit existing transactions
* Delete individual transactions
* Clear all transactions
* Automatically calculate total income
* Automatically calculate total expenses
* Automatically update the available balance
* Record transaction date, category, and description

### 🔎 Search & Filtering

* Search transactions
* Filter transactions by category
* Reset transaction filters
* Quickly find specific transactions

### 📊 Expense Analytics

* View expenses by category
* Visual representation of spending
* Understand spending distribution
* Automatically update analytics when transactions change

### 💰 Budget Management

* Set a monthly budget
* Track total spending
* Calculate remaining budget
* Display budget progress
* Show budget status messages

### 📈 Dashboard Summary

The dashboard provides an overview of:

* Total Income
* Total Expenses
* Current Balance
* Total Transactions
* Current Month Transactions

### 🌙 Dark Mode

* Toggle between light and dark themes
* Apply the selected theme across the application
* Provides a comfortable viewing experience in different environments

### 💾 Local Data Storage

* Uses browser LocalStorage
* Transactions remain available after page refresh
* Budget information is stored locally
* No external database is required

### 📱 Responsive Design

* Desktop-friendly layout
* Tablet support
* Mobile-friendly interface
* Responsive dashboard
* Responsive transaction management section

---

## 🛠️ Technologies Used

| Technology       | Purpose                                     |
| ---------------- | ------------------------------------------- |
| HTML5            | Application structure                       |
| CSS3             | Styling, layout and responsive design       |
| JavaScript       | Application logic and dynamic functionality |
| LocalStorage API | Client-side data persistence                |
| Git              | Version control                             |
| GitHub           | Source code management                      |
| Vercel           | Deployment and hosting                      |

---

## 🏗️ Project Structure

```text
Smart-Expense-Tracker/
│
├── index.html      # Main application page
├── style.css       # Application styling and responsive design
├── script.js       # Application logic and functionality
└── README.md       # Project documentation
```

---

## ⚙️ Application Workflow

```text
                 Smart Expense Tracker
                          │
        ┌─────────────────┼─────────────────┐
        │                 │                 │
        ▼                 ▼                 ▼
   Transactions         Budget          Analytics
        │                 │                 │
   ┌────┼────┐            │          Category-wise
   │    │    │            │            Expenses
   ▼    ▼    ▼            ▼
  Add  Edit Delete    Set Budget
   │                    │
   ├── Search            └── Track Spending
   └── Filter
        │
        ▼
     Dashboard
        │
        ▼
   LocalStorage
```

---

## 🚀 Getting Started

### Prerequisites

No special software or dependencies are required.

You only need:

* A modern web browser
* Git (optional, for cloning the repository)
* VS Code (optional, for development)

---

## 📥 Installation

### 1. Clone the Repository

```bash
git clone https://github.com/hindhuja-712/smart-expense-tracker.git
```

### 2. Navigate to the Project

```bash
cd smart-expense-tracker
```

### 3. Run the Application

Open:

```text
index.html
```

in your preferred web browser.

You can also open the project using **VS Code** and use Live Server for local development.

---

## 🖥️ How to Use

### 1. Add a Transaction

Enter:

* Transaction type
* Amount
* Category
* Description
* Date

Then add the transaction.

### 2. Manage Transactions

You can:

* View transactions
* Search transactions
* Filter transactions
* Edit transactions
* Delete transactions
* Clear all transactions

### 3. Monitor Your Finances

The dashboard automatically updates:

* Total Income
* Total Expenses
* Balance
* Number of Transactions
* Current Month Transactions

### 4. Analyze Expenses

The analytics section displays expenses based on categories, helping users understand their spending pattern.

### 5. Set a Budget

Enter your monthly budget and save it.

The application displays:

* Monthly Budget
* Total Spent
* Remaining Budget
* Budget Progress
* Budget Status

---

## 💾 Data Storage

The application uses **LocalStorage** provided by the browser.

### Why LocalStorage?

LocalStorage allows the application to save data directly in the user's browser without requiring a backend database.

The application stores information such as:

* Transactions
* Monthly budget
* Application preferences where applicable

### Important Note

Because the application uses browser LocalStorage:

* Data is specific to the browser/device
* Data is not synchronized between devices
* Clearing browser storage can remove saved application data
* There is currently no cloud database
* There is currently no user authentication system

---

## 🔐 Privacy

Smart Expense Tracker does not use a backend database for storing transaction information.

Transaction data is stored locally in the user's browser.

No account or login is required to use the application.

---

## 🧠 Concepts Implemented

This project demonstrates practical implementation of:

* HTML5 structure
* CSS Grid
* CSS Flexbox
* Responsive Web Design
* CSS transitions
* JavaScript DOM manipulation
* JavaScript event handling
* Arrays and objects
* Array methods
* LocalStorage API
* JSON data handling
* CRUD operations
* Search functionality
* Filtering
* Data aggregation
* Dynamic UI updates
* Browser-based state management
* Git version control
* Vercel deployment

---

## 🎯 Project Objectives

The main objectives of this project are:

* Build a practical frontend web application
* Practice HTML, CSS, and JavaScript
* Implement dynamic DOM manipulation
* Work with browser LocalStorage
* Implement CRUD operations
* Implement search and filtering functionality
* Create responsive user interfaces
* Display financial analytics
* Implement budget tracking
* Use Git for version control
* Deploy a web application using Vercel

---

## 🌐 Deployment

The application is deployed using **Vercel**.

### Live Application

🔗 [Smart Expense Tracker](https://smart-expense-tracker-one-hazel.vercel.app/)

### GitHub Repository

🔗 [Smart Expense Tracker GitHub Repository](https://github.com/hindhuja-712/smart-expense-tracker)

---

## 🔄 Deployment Workflow

```text
       Local Development
              │
              ▼
            VS Code
              │
              ▼
             Git
              │
              ▼
       GitHub Repository
              │
              ▼
            Vercel
              │
              ▼
       Live Application
```

---

## 🔮 Future Enhancements

Possible future improvements include:

* User authentication
* Cloud database integration
* Multiple monthly budgets
* Monthly and yearly expense reports
* Expense trend analysis
* Advanced charts and visualizations
* Recurring transactions
* Income and expense reports
* Multi-device data synchronization
* Backend API integration
* AI-based spending insights
* Personalized financial insights

---

## 📁 Project Information

| Property        | Details                  |
| --------------- | ------------------------ |
| Project Name    | Smart Expense Tracker    |
| Project Type    | Frontend Web Application |
| Frontend        | HTML, CSS, JavaScript    |
| Data Storage    | Browser LocalStorage     |
| Version Control | Git & GitHub             |
| Deployment      | Vercel                   |
| Responsive      | Yes                      |
| Backend         | Not currently used       |
| Database        | Not currently used       |

---

## 👩‍💻 Developer

### Hindhuja G.

**B.E. Electronics and Communication Engineering**
**Bannari Amman Institute of Technology**

📧 Email: [hindhuja0712@gmail.com](mailto:hindhuja0712@gmail.com)

💻 GitHub: [hindhuja-712](https://github.com/hindhuja-712)

---

## ⭐ Support

If you find this project useful, consider giving the repository a ⭐ on GitHub.

---

## 📄 License

This project is created for **learning, educational, and portfolio purposes**.

---

## 🙌 Acknowledgement

This project was developed as a hands-on frontend project to practice web development, JavaScript functionality, browser storage, responsive design, Git version control, and deployment.

---

**Built with HTML, CSS & JavaScript ❤️**
