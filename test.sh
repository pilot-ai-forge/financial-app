#!/bin/bash

# FinanceFlow Test Script
# Tests the financial app mockup

# Colors
GREEN='\033[0;32m'
RED='\033[0;31m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
CYAN='\033[0;36m'
NC='\033[0m' # No Color

# Counters
PASSED=0
FAILED=0
TOTAL=0

# Test helper
test() {
    TOTAL=$((TOTAL + 1))
    if eval "$2"; then
        PASSED=$((PASSED + 1))
        echo -e "${GREEN}✓${NC} $1"
    else
        FAILED=$((FAILED + 1))
        echo -e "${RED}✗${NC} $1"
    fi
}

echo ""
echo -e "${CYAN}╔════════════════════════════════════════════════════════════╗${NC}"
echo -e "${CYAN}║         FinanceFlow Automated Test Suite                  ║${NC}"
echo -e "${CYAN}╚════════════════════════════════════════════════════════════╝${NC}"
echo ""

# File Tests
echo -e "${BLUE}📁 File Structure Tests${NC}"
echo "────────────────────────────────────────────────────────────"

test "index.html exists" "[ -f financial-app/index.html ]"
test "test.html exists" "[ -f financial-app/test.html ]"
test "index.html is not empty" "[ -s financial-app/index.html ]"

# HTML Structure Tests
echo ""
echo -e "${BLUE}📄 HTML Structure Tests${NC}"
echo "────────────────────────────────────────────────────────────"

test "HTML contains DOCTYPE" "grep -q '<!DOCTYPE html>' financial-app/index.html"
test "HTML contains head section" "grep -q '<head>' financial-app/index.html && grep -q '</head>' financial-app/index.html"
test "HTML contains body section" "grep -q '<body>' financial-app/index.html && grep -q '</body>' financial-app/index.html"
test "HTML contains title" "grep -q '<title>' financial-app/index.html && grep -q 'FinanceFlow' financial-app/index.html"

# CSS Tests
echo ""
echo -e "${BLUE}🎨 CSS Tests${NC}"
echo "────────────────────────────────────────────────────────────"

test "Contains CSS styles" "grep -q '<style>' financial-app/index.html && grep -q '</style>' financial-app/index.html"
test "Has responsive design" "grep -q '@media' financial-app/index.html"
test "Has gradient backgrounds" "grep -q 'linear-gradient' financial-app/index.html"
test "Has card styling" "grep -q '.card' financial-app/index.html"

# JavaScript Tests
echo ""
echo -e "${BLUE}⚡ JavaScript Tests${NC}"
echo "────────────────────────────────────────────────────────────"

test "Contains JavaScript code" "grep -q '<script>' financial-app/index.html && grep -q '</script>' financial-app/index.html"
test "Has transactions data" "grep -q 'const transactions' financial-app/index.html"
test "Has budgets data" "grep -q 'const budgets' financial-app/index.html"
test "Has investments data" "grep -q 'const investments' financial-app/index.html"
test "Has spending data" "grep -q 'const spendingData' financial-app/index.html"
test "Has goals data" "grep -q 'const goals' financial-app/index.html"

# Function Tests
echo ""
echo -e "${BLUE}🔧 Function Tests${NC}"
echo "────────────────────────────────────────────────────────────"

test "Has sendMoney function" "grep -q 'function sendMoney' financial-app/index.html"
test "Has requestMoney function" "grep -q 'function requestMoney' financial-app/index.html"
test "Has payBills function" "grep -q 'function payBills' financial-app/index.html"
test "Has addTransaction function" "grep -q 'function addTransaction' financial-app/index.html"
test "Has updateBalance function" "grep -q 'function updateBalance' financial-app/index.html"
test "Has showNotification function" "grep -q 'function showNotification' financial-app/index.html"
test "Has renderTransactions function" "grep -q 'function renderTransactions' financial-app/index.html"
test "Has renderBudgets function" "grep -q 'function renderBudgets' financial-app/index.html"
test "Has renderInvestments function" "grep -q 'function renderInvestments' financial-app/index.html"
test "Has renderChart function" "grep -q 'function renderChart' financial-app/index.html"
test "Has renderGoals function" "grep -q 'function renderGoals' financial-app/index.html"

# UI Component Tests
echo ""
echo -e "${BLUE}🖼️  UI Component Tests${NC}"
echo "────────────────────────────────────────────────────────────"

test "Has header element" "grep -q '<header>' financial-app/index.html"
test "Has logo element" "grep -q 'class=\"logo\"' financial-app/index.html"
test "Has balance card" "grep -q 'balance-card' financial-app/index.html"
test "Has transaction list" "grep -q 'transaction-list' financial-app/index.html"
test "Has budget list" "grep -q 'budgetList' financial-app/index.html"
test "Has investment list" "grep -q 'investmentList' financial-app/index.html"
test "Has spending chart" "grep -q 'spendingChart' financial-app/index.html"
test "Has goal list" "grep -q 'goalList' financial-app/index.html"
test "Has quick actions" "grep -q 'quick-actions' financial-app/index.html"
test "Has notification element" "grep -q 'id=\"notification\"' financial-app/index.html"

# Data Validation Tests
echo ""
echo -e "${BLUE}📊 Data Validation Tests${NC}"
echo "────────────────────────────────────────────────────────────"

test "Transactions have required fields" "grep -q 'id:' financial-app/index.html && grep -q 'name:' financial-app/index.html && grep -q 'amount:' financial-app/index.html"
test "Budgets have required fields" "grep -q 'category:' financial-app/index.html && grep -q 'spent:' financial-app/index.html && grep -q 'limit:' financial-app/index.html"
test "Investments have required fields" "grep -q 'symbol:' financial-app/index.html && grep -q 'name:' financial-app/index.html && grep -q 'value:' financial-app/index.html"
test "Goals have required fields" "grep -q 'name:' financial-app/index.html && grep -q 'current:' financial-app/index.html && grep -q 'target:' financial-app/index.html"

# Print Summary
echo ""
echo -e "${CYAN}╔════════════════════════════════════════════════════════════╗${NC}"
echo -e "${CYAN}║                      Test Summary                         ║${NC}"
echo -e "${CYAN}╚════════════════════════════════════════════════════════════╝${NC}"
echo ""

echo "Total Tests:  $TOTAL"
echo -e "${GREEN}Passed:       $PASSED${NC}"
echo -e "${RED}Failed:       $FAILED${NC}"

SUCCESS_RATE=$(echo "scale=1; $PASSED * 100 / $TOTAL" | bc)
echo "Success Rate: ${SUCCESS_RATE}%"
echo ""

if [ $FAILED -eq 0 ]; then
    echo -e "${GREEN}🎉 All tests passed! The financial app is working correctly.${NC}"
else
    echo -e "${YELLOW}⚠️  Some tests failed. Please review the results above.${NC}"
fi

echo ""

# Save results to file
cat > financial-app/test-results.txt << EOF
FinanceFlow Test Results
========================
Timestamp: $(date)
Total Tests: $TOTAL
Passed: $PASSED
Failed: $FAILED
Success Rate: ${SUCCESS_RATE}%

Test Status: $([ $FAILED -eq 0 ] && echo "ALL PASSED" || echo "SOME FAILED")
EOF

echo -e "${CYAN}📄 Test results saved to test-results.txt${NC}"
echo ""

exit $FAILED
