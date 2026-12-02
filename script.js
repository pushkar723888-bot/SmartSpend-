/* =====================================================
   SMARTSPEND - MAIN JAVASCRIPT
===================================================== */


let budget =
    Number(localStorage.getItem("smartSpendBudget")) || 10000;

let expenses =
    JSON.parse(
        localStorage.getItem("smartSpendExpenses")
    ) || [];

let savingsGoal =
    Number(
        localStorage.getItem("smartSpendSavingsGoal")
    ) || 0;


let expenseChart = null;
let monthlyChart = null;

let editingExpenseId = null;


/* =====================================================
   DOM ELEMENTS
===================================================== */

const budgetDisplay =
    document.getElementById("budgetDisplay");

const spentDisplay =
    document.getElementById("spentDisplay");

const remainingDisplay =
    document.getElementById("remainingDisplay");

const monthlySummary =
    document.getElementById("monthlySummary");

const budgetInput =
    document.getElementById("budgetInput");

const setBudgetButton =
    document.getElementById("setBudgetButton");

const budgetUsed =
    document.getElementById("budgetUsed");

const progressBar =
    document.getElementById("progressBar");

const budgetStatus =
    document.getElementById("budgetStatus");


const expenseName =
    document.getElementById("expenseName");

const expenseAmount =
    document.getElementById("expenseAmount");

const expenseCategory =
    document.getElementById("expenseCategory");

const expenseDate =
    document.getElementById("expenseDate");

const addExpenseButton =
    document.getElementById("addExpenseButton");

const cancelEditButton =
    document.getElementById("cancelEditButton");

const formTitle =
    document.getElementById("formTitle");

const expenseList =
    document.getElementById("expenseList");

const searchInput =
    document.getElementById("searchInput");

const categoryFilter =
    document.getElementById("categoryFilter");

const exportButton =
    document.getElementById("exportButton");


const savingsGoalInput =
    document.getElementById("savingsGoalInput");

const setSavingsGoalButton =
    document.getElementById("setSavingsGoalButton");

const savingsGoalDisplay =
    document.getElementById("savingsGoalDisplay");

const savingsSavedDisplay =
    document.getElementById("savingsSavedDisplay");

const savingsProgressDisplay =
    document.getElementById("savingsProgressDisplay");

const savingsProgressDisplay2 =
    document.getElementById("savingsProgressDisplay2");

const savingsProgressBar =
    document.getElementById("savingsProgressBar");

const savingsStatus =
    document.getElementById("savingsStatus");


const smartInsights =
    document.getElementById("smartInsights");

const smartAlerts =
    document.getElementById("smartAlerts");


const totalExpenses =
    document.getElementById("totalExpenses");

const averageExpense =
    document.getElementById("averageExpense");

const topCategory =
    document.getElementById("topCategory");


const darkModeButton =
    document.getElementById("darkModeButton");

const logoutButton =
    document.getElementById("logoutButton");

const welcomeUser =
    document.getElementById("welcomeUser");


/* =====================================================
   WEEKLY ANALYSIS ELEMENTS
===================================================== */

const thisWeekSpending =
    document.getElementById("thisWeekSpending");

const lastWeekSpending =
    document.getElementById("lastWeekSpending");

const weeklyDifference =
    document.getElementById("weeklyDifference");

const weeklyPercentage =
    document.getElementById("weeklyPercentage");

const highestSpendingDay =
    document.getElementById("highestSpendingDay");


/* =====================================================
   HELPERS
===================================================== */

function formatCurrency(amount) {

    return "₹" +
        Number(amount || 0).toLocaleString("en-IN", {
            maximumFractionDigits: 2
        });
}


function getCurrentMonth() {

    const date = new Date();

    return (
        date.getFullYear() +
        "-" +
        String(date.getMonth() + 1).padStart(2, "0")
    );
}


function formatDate(dateString) {

    if (!dateString) {
        return "-";
    }

    const date = new Date(dateString);

    if (isNaN(date)) {
        return dateString;
    }

    return date.toLocaleDateString("en-IN", {
        day: "2-digit",
        month: "short",
        year: "numeric"
    });
}


function escapeHTML(value) {

    return String(value)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#039;");
}


/* =====================================================
   LOCAL STORAGE
===================================================== */

function saveExpenses() {

    localStorage.setItem(
        "smartSpendExpenses",
        JSON.stringify(expenses)
    );
}


function saveBudget() {

    localStorage.setItem(
        "smartSpendBudget",
        budget
    );
}


function saveSavingsGoal() {

    localStorage.setItem(
        "smartSpendSavingsGoal",
        savingsGoal
    );
}


/* =====================================================
   CURRENT USER
===================================================== */

function loadCurrentUser() {

    const user =
        JSON.parse(
            localStorage.getItem("smartSpendUser")
        );

    if (user && welcomeUser) {

        welcomeUser.textContent =
            "Welcome, " +
            (user.name || "User") +
            " 👋";
    }
}


/* =====================================================
   LOGOUT
===================================================== */

if (logoutButton) {

    logoutButton.addEventListener(
        "click",
        function () {

            localStorage.removeItem(
                "smartSpendLoggedIn"
            );

            window.location.href = "login.html";

        }
    );
}


/* =====================================================
   DEFAULT DATE
===================================================== */

if (expenseDate) {

    const today =
        new Date().toISOString().split("T")[0];

    expenseDate.value = today;
}


/* =====================================================
   SET BUDGET
===================================================== */

if (setBudgetButton) {

    setBudgetButton.addEventListener(
        "click",
        function () {

            const value =
                Number(budgetInput.value);

            if (!value || value <= 0) {

                alert(
                    "Please enter a valid budget."
                );

                return;
            }

            budget = value;

            saveBudget();

            budgetInput.value = "";

            updateDashboard();

            alert(
                "Monthly budget updated successfully!"
            );

        }
    );
}


/* =====================================================
   SET SAVINGS GOAL
===================================================== */

if (setSavingsGoalButton) {

    setSavingsGoalButton.addEventListener(
        "click",
        function () {

            const value =
                Number(savingsGoalInput.value);

            if (value < 0 || isNaN(value)) {

                alert(
                    "Please enter a valid savings goal."
                );

                return;
            }

            savingsGoal = value;

            saveSavingsGoal();

            savingsGoalInput.value = "";

            updateDashboard();

            alert(
                "Savings goal updated successfully!"
            );

        }
    );
}


/* =====================================================
   ADD / UPDATE EXPENSE
===================================================== */

if (addExpenseButton) {

    addExpenseButton.addEventListener(
        "click",
        function () {

            const name =
                expenseName.value.trim();

            const amount =
                Number(expenseAmount.value);

            const category =
                expenseCategory.value;

            const date =
                expenseDate.value;


            if (!name) {

                alert(
                    "Please enter expense name."
                );

                return;
            }


            if (!amount || amount <= 0) {

                alert(
                    "Please enter a valid amount."
                );

                return;
            }


            if (!date) {

                alert(
                    "Please select a date."
                );

                return;
            }


            if (editingExpenseId !== null) {

                const index =
                    expenses.findIndex(
                        expense =>
                            expense.id ===
                            editingExpenseId
                    );


                if (index !== -1) {

                    expenses[index] = {

                        ...expenses[index],

                        name: name,

                        amount: amount,

                        category: category,

                        date: date

                    };
                }


                alert(
                    "Expense updated successfully!"
                );

            } else {

                const newExpense = {

                    id: Date.now(),

                    name: name,

                    amount: amount,

                    category: category,

                    date: date

                };


                expenses.push(newExpense);

                alert(
                    "Expense added successfully!"
                );
            }


            saveExpenses();

            resetExpenseForm();

            updateDashboard();

        }
    );
}


/* =====================================================
   RESET EXPENSE FORM
===================================================== */

function resetExpenseForm() {

    expenseName.value = "";

    expenseAmount.value = "";

    expenseCategory.value = "Food";

    expenseDate.value =
        new Date()
            .toISOString()
            .split("T")[0];


    editingExpenseId = null;


    formTitle.textContent =
        "➕ Add Expense";


    addExpenseButton.textContent =
        "Add Expense";


    cancelEditButton.style.display =
        "none";
}


if (cancelEditButton) {

    cancelEditButton.addEventListener(
        "click",
        resetExpenseForm
    );
}


/* =====================================================
   EDIT EXPENSE
===================================================== */

function editExpense(id) {

    const expense =
        expenses.find(
            item => item.id === id
        );


    if (!expense) {
        return;
    }


    expenseName.value =
        expense.name;

    expenseAmount.value =
        expense.amount;

    expenseCategory.value =
        expense.category;

    expenseDate.value =
        expense.date;


    editingExpenseId =
        id;


    formTitle.textContent =
        "✏️ Edit Expense";


    addExpenseButton.textContent =
        "Update Expense";


    cancelEditButton.style.display =
        "inline-block";


    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}


/* =====================================================
   DELETE EXPENSE
===================================================== */

function deleteExpense(id) {

    const confirmDelete =
        confirm(
            "Are you sure you want to delete this expense?"
        );


    if (!confirmDelete) {
        return;
    }


    expenses =
        expenses.filter(
            expense =>
                expense.id !== id
        );


    saveExpenses();

    updateDashboard();
}


/* =====================================================
   DISPLAY EXPENSES
===================================================== */

function displayExpenses() {

    const searchTerm =
        searchInput.value
            .toLowerCase()
            .trim();


    const selectedCategory =
        categoryFilter.value;


    let filteredExpenses =
        expenses.filter(
            expense => {

                const matchesSearch =
                    expense.name
                        .toLowerCase()
                        .includes(searchTerm);


                const matchesCategory =
                    selectedCategory === "All" ||
                    expense.category ===
                    selectedCategory;


                return (
                    matchesSearch &&
                    matchesCategory
                );

            }
        );


    filteredExpenses.sort(
        (a, b) =>
            new Date(b.date) -
            new Date(a.date)
    );


    if (filteredExpenses.length === 0) {

        expenseList.innerHTML = `
            <div class="empty-state">
                No expenses found.
            </div>
        `;

        return;
    }


    expenseList.innerHTML =
        filteredExpenses.map(
            expense => `

                <div class="expense-row">

                    <span class="expense-name">
                        ${escapeHTML(expense.name)}
                    </span>

                    <span class="expense-amount">
                        ${formatCurrency(expense.amount)}
                    </span>

                    <span>
                        <span class="expense-category">
                            ${escapeHTML(expense.category)}
                        </span>
                    </span>

                    <span class="expense-date">
                        ${formatDate(expense.date)}
                    </span>

                    <span class="expense-actions">

                        <button
                            onclick="editExpense(${expense.id})"
                        >
                            ✏️ Edit
                        </button>

                        <button
                            onclick="deleteExpense(${expense.id})"
                        >
                            🗑️ Delete
                        </button>

                    </span>

                </div>

            `
        ).join("");
}


/* =====================================================
   DASHBOARD UPDATE
===================================================== */

function updateDashboard() {

    const currentMonth =
        getCurrentMonth();


    const monthlyExpenses =
        expenses.filter(
            expense =>
                expense.date.startsWith(
                    currentMonth
                )
        );


    const totalSpent =
        monthlyExpenses.reduce(
            (sum, expense) =>
                sum + Number(expense.amount),
            0
        );


    const remaining =
        budget - totalSpent;


    budgetDisplay.textContent =
        formatCurrency(budget);


    spentDisplay.textContent =
        formatCurrency(totalSpent);


    remainingDisplay.textContent =
        formatCurrency(
            Math.max(remaining, 0)
        );


    monthlySummary.textContent =
        formatCurrency(totalSpent);


    updateBudgetStatus(
        totalSpent
    );


    updateAnalytics(
        monthlyExpenses
    );


    updateExpenseChart(
        monthlyExpenses
    );


    updateMonthlyChart();


    updateSavingsGoal(
        totalSpent
    );


    updateSmartInsights(
        monthlyExpenses,
        totalSpent
    );


    updateSmartAlerts(
        monthlyExpenses,
        totalSpent
    );


    updateWeeklyAnalysis();


    displayExpenses();
}


/* =====================================================
   BUDGET STATUS
===================================================== */

function updateBudgetStatus(
    totalSpent
) {

    if (budget <= 0) {

        budgetUsed.textContent =
            "0%";

        progressBar.style.width =
            "0%";

        budgetStatus.textContent =
            "Set a monthly budget.";

        return;
    }


    const percentage =
        (totalSpent / budget) * 100;


    budgetUsed.textContent =
        Math.round(percentage) + "%";


    progressBar.style.width =
        Math.min(percentage, 100) + "%";


    if (percentage >= 100) {

        budgetStatus.textContent =
            "⚠️ You have exceeded your monthly budget.";

    } else if (percentage >= 80) {

        budgetStatus.textContent =
            "⚠️ You are close to your monthly budget limit.";

    } else {

        budgetStatus.textContent =
            "✅ Your spending is currently under control.";

    }
}


/* =====================================================
   ADVANCED ANALYTICS
===================================================== */

function updateAnalytics(
    monthlyExpenses
) {

    const total =
        monthlyExpenses.reduce(
            (sum, expense) =>
                sum + Number(expense.amount),
            0
        );


    const count =
        monthlyExpenses.length;


    const average =
        count > 0
            ? total / count
            : 0;


    const categoryTotals = {};


    monthlyExpenses.forEach(
        expense => {

            categoryTotals[
                expense.category
            ] =
                (
                    categoryTotals[
                        expense.category
                    ] || 0
                ) +
                Number(expense.amount);

        }
    );


    let highestCategory =
        "None";


    let highestAmount =
        0;


    Object.keys(categoryTotals)
        .forEach(category => {

            if (
                categoryTotals[category] >
                highestAmount
            ) {

                highestAmount =
                    categoryTotals[category];

                highestCategory =
                    category;
            }

        });


    totalExpenses.textContent =
        count;


    averageExpense.textContent =
        formatCurrency(average);


    topCategory.textContent =
        highestCategory;
}


/* =====================================================
   CATEGORY CHART
===================================================== */

function updateExpenseChart(
    monthlyExpenses
) {

    const categoryTotals = {};


    monthlyExpenses.forEach(
        expense => {

            categoryTotals[
                expense.category
            ] =
                (
                    categoryTotals[
                        expense.category
                    ] || 0
                ) +
                Number(expense.amount);

        }
    );


    const labels =
        Object.keys(categoryTotals);


    const values =
        Object.values(categoryTotals);


    const canvas =
        document.getElementById(
            "expenseChart"
        );


    if (!canvas) {
        return;
    }


    if (expenseChart) {

        expenseChart.destroy();
    }


    expenseChart =
        new Chart(
            canvas,
            {

                type: "doughnut",

                data: {

                    labels: labels,

                    datasets: [{

                        data: values

                    }]

                },

                options: {

                    responsive: true,

                    maintainAspectRatio: false

                }

            }
        );
}


/* =====================================================
   MONTHLY CHART
===================================================== */

function updateMonthlyChart() {

    const monthlyTotals = {};


    expenses.forEach(
        expense => {

            const month =
                expense.date.substring(
                    0,
                    7
                );


            monthlyTotals[month] =
                (
                    monthlyTotals[month] ||
                    0
                ) +
                Number(expense.amount);

        }
    );


    const sortedMonths =
        Object.keys(monthlyTotals)
            .sort();


    const labels =
        sortedMonths.map(
            month => {

                const [year, monthNumber] =
                    month.split("-");

                const date =
                    new Date(
                        year,
                        Number(monthNumber) - 1
                    );

                return date.toLocaleDateString(
                    "en-IN",
                    {
                        month: "short",
                        year: "numeric"
                    }
                );
            }
        );


    const values =
        sortedMonths.map(
            month =>
                monthlyTotals[month]
        );


    const canvas =
        document.getElementById(
            "monthlyChart"
        );


    if (!canvas) {
        return;
    }


    if (monthlyChart) {

        monthlyChart.destroy();
    }


    monthlyChart =
        new Chart(
            canvas,
            {

                type: "bar",

                data: {

                    labels: labels,

                    datasets: [{

                        label:
                            "Monthly Spending",

                        data: values

                    }]

                },

                options: {

                    responsive: true,

                    maintainAspectRatio: false

                }

            }
        );
}


/* =====================================================
   SAVINGS GOAL
===================================================== */

function updateSavingsGoal(
    totalSpent
) {

    savingsGoalDisplay.textContent =
        formatCurrency(
            savingsGoal
        );


    const savedAmount =
        Math.max(
            budget - totalSpent,
            0
        );


    savingsSavedDisplay.textContent =
        formatCurrency(
            savedAmount
        );


    if (savingsGoal <= 0) {

        savingsProgressDisplay.textContent =
            "0%";

        savingsProgressDisplay2.textContent =
            "Set a savings goal to start tracking.";

        savingsProgressBar.style.width =
            "0%";

        savingsStatus.textContent =
            "";

        return;
    }


    const percentage =
        Math.min(
            (savedAmount / savingsGoal) * 100,
            100
        );


    savingsProgressDisplay.textContent =
        Math.round(percentage) + "%";


    savingsProgressDisplay2.textContent =
        Math.round(percentage) +
        "% of your savings goal completed.";


    savingsProgressBar.style.width =
        percentage + "%";


    if (savedAmount >= savingsGoal) {

        savingsStatus.textContent =
            "🎉 Great! You have reached your savings goal.";

    } else {

        savingsStatus.textContent =
            "Keep controlling your expenses to reach your goal.";

    }
}


/* =====================================================
   SMART INSIGHTS
===================================================== */

function updateSmartInsights(
    monthlyExpenses,
    totalSpent
) {

    if (!smartInsights) {
        return;
    }


    if (monthlyExpenses.length === 0) {

        smartInsights.innerHTML = `

            <div class="insight-card success">

                <div class="insight-icon">
                    💡
                </div>

                <div>

                    <h3>
                        Start Tracking
                    </h3>

                    <p>
                        Add your first expense to receive
                        personalized spending insights.
                    </p>

                </div>

            </div>

        `;

        return;
    }


    const categoryTotals = {};


    monthlyExpenses.forEach(
        expense => {

            categoryTotals[
                expense.category
            ] =
                (
                    categoryTotals[
                        expense.category
                    ] || 0
                ) +
                Number(expense.amount);

        }
    );


    let highestCategory =
        "None";


    let highestAmount =
        0;


    Object.keys(categoryTotals)
        .forEach(category => {

            if (
                categoryTotals[category] >
                highestAmount
            ) {

                highestAmount =
                    categoryTotals[category];

                highestCategory =
                    category;
            }

        });


    const average =
        totalSpent /
        monthlyExpenses.length;


    let insightHTML = "";


    insightHTML += `

        <div class="insight-card warning">

            <div class="insight-icon">
                💸
            </div>

            <div>

                <h3>
                    Top Spending Category
                </h3>

                <p>
                    ${escapeHTML(highestCategory)}
                    is currently your highest
                    spending category with
                    ${formatCurrency(highestAmount)}.
                </p>

            </div>

        </div>

    `;


    insightHTML += `

        <div class="insight-card success">

            <div class="insight-icon">
                📊
            </div>

            <div>

                <h3>
                    Average Expense
                </h3>

                <p>
                    Your average recorded expense
                    is ${formatCurrency(average)}.
                </p>

            </div>

        </div>

    `;


    if (
        budget > 0 &&
        totalSpent > budget
    ) {

        insightHTML += `

            <div class="insight-card danger">

                <div class="insight-icon">
                    ⚠️
                </div>

                <div>

                    <h3>
                        Budget Exceeded
                    </h3>

                    <p>
                        Your current spending is
                        above the monthly budget.
                    </p>

                </div>

            </div>

        `;

    } else {

        insightHTML += `

            <div class="insight-card success">

                <div class="insight-icon">
                    ✅
                </div>

                <div>

                    <h3>
                        Budget Check
                    </h3>

                    <p>
                        Your spending is within
                        your current monthly budget.
                    </p>

                </div>

            </div>

        `;
    }


    smartInsights.innerHTML =
        insightHTML;
}


/* =====================================================
   SMART ALERTS
===================================================== */

function updateSmartAlerts(
    monthlyExpenses,
    totalSpent
) {

    if (!smartAlerts) {
        return;
    }


    const alerts = [];


    if (budget <= 0) {

        alerts.push({

            type: "info",

            icon: "💡",

            title:
                "Set Your Monthly Budget",

            message:
                "Set a monthly budget to receive budget alerts."

        });

    } else {

        const percentage =
            (totalSpent / budget) * 100;


        if (percentage >= 100) {

            alerts.push({

                type: "danger",

                icon: "🚨",

                title:
                    "Budget Exceeded",

                message:
                    "Your monthly spending has exceeded your budget."

            });

        } else if (percentage >= 80) {

            alerts.push({

                type: "warning",

                icon: "⚠️",

                title:
                    "Budget Warning",

                message:
                    "You have used more than 80% of your monthly budget."

            });

        } else {

            alerts.push({

                type: "success",

                icon: "✅",

                title:
                    "Budget Under Control",

                message:
                    "Your current spending is within a safe range."

            });

        }
    }


    const categoryTotals = {};


    monthlyExpenses.forEach(
        expense => {

            categoryTotals[
                expense.category
            ] =
                (
                    categoryTotals[
                        expense.category
                    ] || 0
                ) +
                Number(expense.amount);

        }
    );


    let topCat = null;

    let topAmount = 0;


    Object.keys(categoryTotals)
        .forEach(category => {

            if (
                categoryTotals[category] >
                topAmount
            ) {

                topAmount =
                    categoryTotals[category];

                topCat =
                    category;
            }

        });


    if (
        topCat &&
        totalSpent > 0 &&
        (topAmount / totalSpent) >= 0.5
    ) {

        alerts.push({

            type: "warning",

            icon: "📌",

            title:
                "High Category Spending",

            message:
                `${topCat} accounts for more than 50% of your monthly spending.`

        });
    }


    smartAlerts.innerHTML =
        alerts.map(
            alert => `

                <div class="alert-card ${alert.type}">

                    <div class="alert-icon">
                        ${alert.icon}
                    </div>

                    <div class="alert-content">

                        <h3>
                            ${escapeHTML(alert.title)}
                        </h3>

                        <p>
                            ${escapeHTML(alert.message)}
                        </p>

                    </div>

                </div>

            `
        ).join("");
}


/* =====================================================
   WEEKLY SPENDING ANALYSIS
===================================================== */

function getStartOfWeek(date) {

    const result =
        new Date(date);

    const day =
        result.getDay();

    const difference =
        day === 0
            ? -6
            : 1 - day;


    result.setDate(
        result.getDate() + difference
    );


    result.setHours(
        0,
        0,
        0,
        0
    );


    return result;
}


function getEndOfWeek(date) {

    const start =
        getStartOfWeek(date);


    const end =
        new Date(start);


    end.setDate(
        end.getDate() + 6
    );


    end.setHours(
        23,
        59,
        59,
        999
    );


    return end;
}


function getWeekTotal(
    startDate,
    endDate
) {

    return expenses.reduce(
        (total, expense) => {

            const expenseDate =
                new Date(
                    expense.date + "T00:00:00"
                );


            if (
                expenseDate >= startDate &&
                expenseDate <= endDate
            ) {

                return (
                    total +
                    Number(expense.amount)
                );
            }


            return total;

        },
        0
    );
}


function updateWeeklyAnalysis() {

    if (
        !thisWeekSpending ||
        !lastWeekSpending
    ) {
        return;
    }


    const today =
        new Date();


    const currentWeekStart =
        getStartOfWeek(today);


    const currentWeekEnd =
        getEndOfWeek(today);


    const previousWeekStart =
        new Date(
            currentWeekStart
        );


    previousWeekStart.setDate(
        previousWeekStart.getDate() - 7
    );


    const previousWeekEnd =
        new Date(
            currentWeekEnd
        );


    previousWeekEnd.setDate(
        previousWeekEnd.getDate() - 7
    );


    const currentTotal =
        getWeekTotal(
            currentWeekStart,
            currentWeekEnd
        );


    const previousTotal =
        getWeekTotal(
            previousWeekStart,
            previousWeekEnd
        );


    const difference =
        currentTotal -
        previousTotal;


    let percentage = 0;


    if (previousTotal > 0) {

        percentage =
            (
                difference /
                previousTotal
            ) * 100;

    } else if (currentTotal > 0) {

        percentage = 100;
    }


    thisWeekSpending.textContent =
        formatCurrency(
            currentTotal
        );


    lastWeekSpending.textContent =
        formatCurrency(
            previousTotal
        );


    if (difference > 0) {

        weeklyDifference.textContent =
            "+" +
            formatCurrency(difference);

    } else {

        weeklyDifference.textContent =
            formatCurrency(difference);

    }


    weeklyPercentage.textContent =
        (
            difference > 0
                ? "+"
                : ""
        ) +
        percentage.toFixed(1) +
        "%";


    updateHighestSpendingDay(
        currentWeekStart,
        currentWeekEnd
    );
}


/* =====================================================
   HIGHEST SPENDING DAY
===================================================== */

function updateHighestSpendingDay(
    weekStart,
    weekEnd
) {

    const dailyTotals = {};


    expenses.forEach(
        expense => {

            const expenseDate =
                new Date(
                    expense.date + "T00:00:00"
                );


            if (
                expenseDate >= weekStart &&
                expenseDate <= weekEnd
            ) {

                const dateKey =
                    expense.date;


                dailyTotals[dateKey] =
                    (
                        dailyTotals[dateKey] ||
                        0
                    ) +
                    Number(expense.amount);
            }

        }
    );


    const dates =
        Object.keys(dailyTotals);


    if (dates.length === 0) {

        highestSpendingDay.textContent =
            "No data";

        return;
    }


    let highestDate =
        dates[0];


    dates.forEach(
        date => {

            if (
                dailyTotals[date] >
                dailyTotals[highestDate]
            ) {

                highestDate =
                    date;
            }

        }
    );


    const dateObject =
        new Date(
            highestDate + "T00:00:00"
        );


    const formattedDate =
        dateObject.toLocaleDateString(
            "en-IN",
            {
                weekday: "short",
                day: "numeric",
                month: "short"
            }
        );


    highestSpendingDay.textContent =
        formattedDate +
        " (" +
        formatCurrency(
            dailyTotals[highestDate]
        ) +
        ")";
}


/* =====================================================
   SEARCH
===================================================== */

if (searchInput) {

    searchInput.addEventListener(
        "input",
        displayExpenses
    );
}


/* =====================================================
   CATEGORY FILTER
===================================================== */

if (categoryFilter) {

    categoryFilter.addEventListener(
        "change",
        displayExpenses
    );
}


/* =====================================================
   CSV EXPORT
===================================================== */

if (exportButton) {

    exportButton.addEventListener(
        "click",
        function () {

            if (expenses.length === 0) {

                alert(
                    "There are no expenses to export."
                );

                return;
            }


            let csv =
                "Name,Amount,Category,Date\n";


            expenses.forEach(
                expense => {

                    csv +=
                        `"${expense.name.replace(/"/g, '""')}",` +
                        `"${expense.amount}",` +
                        `"${expense.category}",` +
                        `"${expense.date}"\n`;

                }
            );


            const blob =
                new Blob(
                    [csv],
                    {
                        type:
                            "text/csv;charset=utf-8;"
                    }
                );


            const url =
                URL.createObjectURL(
                    blob
                );


            const link =
                document.createElement(
                    "a"
                );


            link.href = url;

            link.download =
                "SmartSpend_Expenses.csv";


            document.body.appendChild(
                link
            );


            link.click();


            document.body.removeChild(
                link
            );


            URL.revokeObjectURL(
                url
            );

        }
    );
}


/* =====================================================
   DARK MODE
===================================================== */

function applyDarkMode() {

    const enabled =
        localStorage.getItem(
            "smartSpendDarkMode"
        ) === "true";


    if (enabled) {

        document.body.classList.add(
            "dark-mode"
        );

        darkModeButton.textContent =
            "☀️";

    } else {

        document.body.classList.remove(
            "dark-mode"
        );

        darkModeButton.textContent =
            "🌙";
    }
}


if (darkModeButton) {

    darkModeButton.addEventListener(
        "click",
        function () {

            const enabled =
                document.body.classList.toggle(
                    "dark-mode"
                );


            localStorage.setItem(
                "smartSpendDarkMode",
                enabled
            );


            darkModeButton.textContent =
                enabled
                    ? "☀️"
                    : "🌙";

        }
    );
}


/* =====================================================
   GLOBAL FUNCTIONS
===================================================== */

window.editExpense =
    editExpense;

window.deleteExpense =
    deleteExpense;


/* =====================================================
   INITIALIZE
===================================================== */

loadCurrentUser();

applyDarkMode();

updateDashboard();