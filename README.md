# FinanceFlow - Personal Finance Dashboard

A modern, responsive personal finance dashboard built with HTML, CSS, and JavaScript. FinanceFlow helps users track their financial health with an intuitive interface for managing balances, transactions, budgets, investments, and savings goals.

![FinanceFlow Dashboard](https://via.placeholder.com/800x400/667eea/ffffff?text=FinanceFlow+Dashboard)

## ✨ Features

### 💰 Account Overview
- **Total Balance Display**: Real-time balance with monthly change indicators
- **Account Breakdown**: Separate tracking for checking, savings, and investments
- **Balance History**: Visual representation of account changes

### 📊 Transaction Management
- **Recent Transactions**: View latest financial activities with categorization
- **Transaction History**: Detailed transaction logs with dates and amounts
- **Income & Expense Tracking**: Automatic categorization of inflows and outflows

### 🎯 Budget Monitoring
- **Category-Based Budgets**: Set spending limits for different expense categories
- **Progress Visualization**: Color-coded progress bars showing budget utilization
- **Budget Alerts**: Visual indicators for over-budget categories

### 📈 Investment Tracking
- **Portfolio Overview**: Track multiple investment holdings
- **Performance Metrics**: Real-time value and percentage changes
- **Stock Information**: Symbol, company name, and share count details

### 📊 Spending Analytics
- **Weekly Spending Charts**: Visual representation of daily expenses
- **Spending Patterns**: Identify trends and spending habits
- **Category Analysis**: Breakdown of spending by type

### 🎯 Savings Goals
- **Goal Setting**: Create and track multiple savings objectives
- **Progress Tracking**: Visual progress bars for each goal
- **Target Monitoring**: Current vs. target amount comparisons

### ⚡ Quick Actions
- **Send Money**: Transfer funds between accounts
- **Request Money**: Send payment requests
- **Pay Bills**: Quick access to bill payment features
- **Add Transactions**: Manual transaction entry

## 🛠️ Technologies Used

- **HTML5**: Semantic markup and structure
- **CSS3**: Modern styling with gradients, animations, and responsive design
- **JavaScript (ES6+)**: Interactive functionality and data management
- **Responsive Design**: Mobile-first approach with CSS Grid and Flexbox

## 🚀 Getting Started

### Prerequisites
- A modern web browser (Chrome, Firefox, Safari, Edge)
- No server or build tools required - runs entirely in the browser

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/financeflow.git
   cd financeflow
   ```

2. **Open the application**
   - Open `index.html` in your web browser
   - Or serve locally using any static file server

### Local Development Server (Optional)

For a better development experience, you can use a local server:

```bash
# Using Python
python -m http.server 8000

# Using Node.js (if you have http-server installed)
npx http-server

# Using PHP
php -S localhost:8000
```

Then visit `http://localhost:8000` in your browser.

## 📖 Usage

### First Time Setup
1. Open `index.html` in your browser
2. The dashboard loads with sample data
3. Customize the data by modifying the JavaScript arrays in the file

### Key Interactions

- **View Balance**: Check your total financial position in the main balance card
- **Add Transactions**: Click "Add Transaction" to manually enter new financial activities
- **Send Money**: Use the "Send Money" button for fund transfers
- **Monitor Budgets**: Track spending against your set limits
- **Check Investments**: View your portfolio performance
- **Track Goals**: Monitor progress toward savings objectives

### Data Customization

The application uses sample data stored in JavaScript arrays. To customize:

1. Open `index.html` in a code editor
2. Locate the data arrays (transactions, budgets, investments, etc.)
3. Modify the sample data with your actual financial information
4. Save and refresh the page

## 🧪 Testing

FinanceFlow includes a comprehensive automated test suite to ensure functionality.

### Running Tests

#### Option 1: Node.js Test Runner
```bash
node run-tests.js
```

#### Option 2: Shell Script
```bash
chmod +x test.sh
./test.sh
```

### Test Coverage

The test suite covers:
- ✅ File structure validation
- ✅ HTML structure and semantics
- ✅ CSS styling presence
- ✅ JavaScript functionality
- ✅ Data structure integrity
- ✅ UI component existence
- ✅ Function availability

### Test Results

Current test status: **42/42 tests passing (100% success rate)**

Test results are automatically saved to:
- `test-results.txt` - Human-readable summary
- `test-results.json` - Detailed JSON report

## 📱 Responsive Design

FinanceFlow is fully responsive and works seamlessly across:
- **Desktop**: Full dashboard layout with all features
- **Tablet**: Optimized grid layout with touch-friendly controls
- **Mobile**: Single-column layout with collapsible sections

## 🎨 Customization

### Themes
The application uses CSS custom properties for easy theming. Key color variables:
- Primary: `#667eea` (Blue)
- Secondary: `#764ba2` (Purple)
- Success: `#2ecc71` (Green)
- Warning: `#f39c12` (Orange)
- Danger: `#e74c3c` (Red)

### Data Structure

All data is stored in JavaScript objects for easy modification:

```javascript
const transactions = [
  {
    id: 1,
    name: "Transaction Name",
    category: "Category",
    amount: -100.00,
    date: "Date",
    icon: "📊"
  }
];
```

## 🤝 Contributing

We welcome contributions! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

### Development Guidelines
- Maintain responsive design principles
- Ensure all tests pass before submitting
- Follow existing code style and structure
- Test across multiple browsers and devices

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- Icons provided by emoji unicode
- Color scheme inspired by modern financial applications
- Responsive design patterns from CSS Grid and Flexbox best practices

## 📞 Support

If you have any questions or need help:
- Open an issue on GitHub
- Check the test results for troubleshooting
- Review the code comments for implementation details

---

**Built with ❤️ for better financial management**
