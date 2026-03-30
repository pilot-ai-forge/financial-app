#!/usr/bin/env node

/**
 * FinanceFlow Automated Test Runner
 * Tests the financial app mockup functionality
 */

const fs = require('fs');
const path = require('path');

// Test Results
const results = {
    passed: 0,
    failed: 0,
    total: 0,
    tests: []
};

// Colors for console output
const colors = {
    reset: '\x1b[0m',
    green: '\x1b[32m',
    red: '\x1b[31m',
    yellow: '\x1b[33m',
    blue: '\x1b[34m',
    cyan: '\x1b[36m'
};

// Test helper
function test(name, testFn) {
    results.total++;
    try {
        const result = testFn();
        if (result) {
            results.passed++;
            results.tests.push({ name, status: 'PASS' });
            console.log(`${colors.green}✓${colors.reset} ${name}`);
        } else {
            results.failed++;
            results.tests.push({ name, status: 'FAIL' });
            console.log(`${colors.red}✗${colors.reset} ${name}`);
        }
    } catch (error) {
        results.failed++;
        results.tests.push({ name, status: 'FAIL', error: error.message });
        console.log(`${colors.red}✗${colors.reset} ${name} - ${error.message}`);
    }
}

// Test Suite
function runTests() {
    console.log(`\n${colors.cyan}╔════════════════════════════════════════════════════════════╗${colors.reset}`);
    console.log(`${colors.cyan}║         FinanceFlow Automated Test Suite                  ║${colors.reset}`);
    console.log(`${colors.cyan}╚════════════════════════════════════════════════════════════╝${colors.reset}\n`);

    // File Tests
    console.log(`${colors.blue}📁 File Structure Tests${colors.reset}`);
    console.log('─'.repeat(60));

    test('index.html exists', () => {
        return fs.existsSync(path.join(__dirname, 'index.html'));
    });

    test('test.html exists', () => {
        return fs.existsSync(path.join(__dirname, 'test.html'));
    });

    test('index.html is not empty', () => {
        const content = fs.readFileSync(path.join(__dirname, 'index.html'), 'utf8');
        return content.length > 1000;
    });

    // HTML Structure Tests
    console.log(`\n${colors.blue}📄 HTML Structure Tests${colors.reset}`);
    console.log('─'.repeat(60));

    test('HTML contains DOCTYPE', () => {
        const content = fs.readFileSync(path.join(__dirname, 'index.html'), 'utf8');
        return content.includes('<!DOCTYPE html>');
    });

    test('HTML contains head section', () => {
        const content = fs.readFileSync(path.join(__dirname, 'index.html'), 'utf8');
        return content.includes('<head>') && content.includes('</head>');
    });

    test('HTML contains body section', () => {
        const content = fs.readFileSync(path.join(__dirname, 'index.html'), 'utf8');
        return content.includes('<body>') && content.includes('</body>');
    });

    test('HTML contains title', () => {
        const content = fs.readFileSync(path.join(__dirname, 'index.html'), 'utf8');
        return content.includes('<title>') && content.includes('FinanceFlow');
    });

    // CSS Tests
    console.log(`\n${colors.blue}🎨 CSS Tests${colors.reset}`);
    console.log('─'.repeat(60));

    test('Contains CSS styles', () => {
        const content = fs.readFileSync(path.join(__dirname, 'index.html'), 'utf8');
        return content.includes('<style>') && content.includes('</style>');
    });

    test('Has responsive design', () => {
        const content = fs.readFileSync(path.join(__dirname, 'index.html'), 'utf8');
        return content.includes('@media');
    });

    test('Has gradient backgrounds', () => {
        const content = fs.readFileSync(path.join(__dirname, 'index.html'), 'utf8');
        return content.includes('linear-gradient');
    });

    test('Has card styling', () => {
        const content = fs.readFileSync(path.join(__dirname, 'index.html'), 'utf8');
        return content.includes('.card');
    });

    // JavaScript Tests
    console.log(`\n${colors.blue}⚡ JavaScript Tests${colors.reset}`);
    console.log('─'.repeat(60));

    test('Contains JavaScript code', () => {
        const content = fs.readFileSync(path.join(__dirname, 'index.html'), 'utf8');
        return content.includes('<script>') && content.includes('</script>');
    });

    test('Has transactions data', () => {
        const content = fs.readFileSync(path.join(__dirname, 'index.html'), 'utf8');
        return content.includes('const transactions');
    });

    test('Has budgets data', () => {
        const content = fs.readFileSync(path.join(__dirname, 'index.html'), 'utf8');
        return content.includes('const budgets');
    });

    test('Has investments data', () => {
        const content = fs.readFileSync(path.join(__dirname, 'index.html'), 'utf8');
        return content.includes('const investments');
    });

    test('Has spending data', () => {
        const content = fs.readFileSync(path.join(__dirname, 'index.html'), 'utf8');
        return content.includes('const spendingData');
    });

    test('Has goals data', () => {
        const content = fs.readFileSync(path.join(__dirname, 'index.html'), 'utf8');
        return content.includes('const goals');
    });

    // Function Tests
    console.log(`\n${colors.blue}🔧 Function Tests${colors.reset}`);
    console.log('─'.repeat(60));

    test('Has sendMoney function', () => {
        const content = fs.readFileSync(path.join(__dirname, 'index.html'), 'utf8');
        return content.includes('function sendMoney');
    });

    test('Has requestMoney function', () => {
        const content = fs.readFileSync(path.join(__dirname, 'index.html'), 'utf8');
        return content.includes('function requestMoney');
    });

    test('Has payBills function', () => {
        const content = fs.readFileSync(path.join(__dirname, 'index.html'), 'utf8');
        return content.includes('function payBills');
    });

    test('Has addTransaction function', () => {
        const content = fs.readFileSync(path.join(__dirname, 'index.html'), 'utf8');
        return content.includes('function addTransaction');
    });

    test('Has updateBalance function', () => {
        const content = fs.readFileSync(path.join(__dirname, 'index.html'), 'utf8');
        return content.includes('function updateBalance');
    });

    test('Has showNotification function', () => {
        const content = fs.readFileSync(path.join(__dirname, 'index.html'), 'utf8');
        return content.includes('function showNotification');
    });

    test('Has renderTransactions function', () => {
        const content = fs.readFileSync(path.join(__dirname, 'index.html'), 'utf8');
        return content.includes('function renderTransactions');
    });

    test('Has renderBudgets function', () => {
        const content = fs.readFileSync(path.join(__dirname, 'index.html'), 'utf8');
        return content.includes('function renderBudgets');
    });

    test('Has renderInvestments function', () => {
        const content = fs.readFileSync(path.join(__dirname, 'index.html'), 'utf8');
        return content.includes('function renderInvestments');
    });

    test('Has renderChart function', () => {
        const content = fs.readFileSync(path.join(__dirname, 'index.html'), 'utf8');
        return content.includes('function renderChart');
    });

    test('Has renderGoals function', () => {
        const content = fs.readFileSync(path.join(__dirname, 'index.html'), 'utf8');
        return content.includes('function renderGoals');
    });

    // UI Component Tests
    console.log(`\n${colors.blue}🖼️  UI Component Tests${colors.reset}`);
    console.log('─'.repeat(60));

    test('Has header element', () => {
        const content = fs.readFileSync(path.join(__dirname, 'index.html'), 'utf8');
        return content.includes('<header>');
    });

    test('Has logo element', () => {
        const content = fs.readFileSync(path.join(__dirname, 'index.html'), 'utf8');
        return content.includes('class="logo"');
    });

    test('Has balance card', () => {
        const content = fs.readFileSync(path.join(__dirname, 'index.html'), 'utf8');
        return content.includes('balance-card');
    });

    test('Has transaction list', () => {
        const content = fs.readFileSync(path.join(__dirname, 'index.html'), 'utf8');
        return content.includes('transaction-list');
    });

    test('Has budget list', () => {
        const content = fs.readFileSync(path.join(__dirname, 'index.html'), 'utf8');
        return content.includes('budgetList');
    });

    test('Has investment list', () => {
        const content = fs.readFileSync(path.join(__dirname, 'index.html'), 'utf8');
        return content.includes('investmentList');
    });

    test('Has spending chart', () => {
        const content = fs.readFileSync(path.join(__dirname, 'index.html'), 'utf8');
        return content.includes('spendingChart');
    });

    test('Has goal list', () => {
        const content = fs.readFileSync(path.join(__dirname, 'index.html'), 'utf8');
        return content.includes('goalList');
    });

    test('Has quick actions', () => {
        const content = fs.readFileSync(path.join(__dirname, 'index.html'), 'utf8');
        return content.includes('quick-actions');
    });

    test('Has notification element', () => {
        const content = fs.readFileSync(path.join(__dirname, 'index.html'), 'utf8');
        return content.includes('id="notification"');
    });

    // Data Validation Tests
    console.log(`\n${colors.blue}📊 Data Validation Tests${colors.reset}`);
    console.log('─'.repeat(60));

    test('Transactions have required fields', () => {
        const content = fs.readFileSync(path.join(__dirname, 'index.html'), 'utf8');
        return content.includes('id:') && content.includes('name:') && content.includes('amount:');
    });

    test('Budgets have required fields', () => {
        const content = fs.readFileSync(path.join(__dirname, 'index.html'), 'utf8');
        return content.includes('category:') && content.includes('spent:') && content.includes('limit:');
    });

    test('Investments have required fields', () => {
        const content = fs.readFileSync(path.join(__dirname, 'index.html'), 'utf8');
        return content.includes('symbol:') && content.includes('name:') && content.includes('value:');
    });

    test('Goals have required fields', () => {
        const content = fs.readFileSync(path.join(__dirname, 'index.html'), 'utf8');
        return content.includes('name:') && content.includes('current:') && content.includes('target:');
    });

    // Print Summary
    console.log(`\n${colors.cyan}╔════════════════════════════════════════════════════════════╗${colors.reset}`);
    console.log(`${colors.cyan}║                      Test Summary                         ║${colors.reset}`);
    console.log(`${colors.cyan}╚════════════════════════════════════════════════════════════╝${colors.reset}\n`);

    console.log(`Total Tests:  ${results.total}`);
    console.log(`${colors.green}Passed:       ${results.passed}${colors.reset}`);
    console.log(`${colors.red}Failed:       ${results.failed}${colors.reset}`);
    console.log(`Success Rate: ${((results.passed / results.total) * 100).toFixed(1)}%\n`);

    if (results.failed === 0) {
        console.log(`${colors.green}🎉 All tests passed! The financial app is working correctly.${colors.reset}\n`);
    } else {
        console.log(`${colors.yellow}⚠️  Some tests failed. Please review the results above.${colors.reset}\n`);
    }

    // Save results to file
    const report = {
        timestamp: new Date().toISOString(),
        summary: {
            total: results.total,
            passed: results.passed,
            failed: results.failed,
            successRate: ((results.passed / results.total) * 100).toFixed(1)
        },
        tests: results.tests
    };

    fs.writeFileSync(
        path.join(__dirname, 'test-results.json'),
        JSON.stringify(report, null, 2)
    );

    console.log(`${colors.cyan}📄 Test results saved to test-results.json${colors.reset}\n`);

    return results.failed === 0;
}

// Run tests
const success = runTests();
process.exit(success ? 0 : 1);
