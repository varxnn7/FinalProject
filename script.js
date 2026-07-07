const title =
document.getElementById("title");

const amount =
document.getElementById("amount");

const type =
document.getElementById("type");

const addBtn =
document.getElementById("addBtn");

const transactionList =
document.getElementById("transactionList");

const balance =
document.getElementById("balance");

const income =
document.getElementById("income");

const expense =
document.getElementById("expense");

const filter =
document.getElementById("filter");

let transactions =
JSON.parse(localStorage.getItem("transactions")) || [];

let chart;

renderTransactions();
updateSummary();
updateChart();

addBtn.addEventListener("click",addTransaction);

filter.addEventListener("change",renderTransactions);

function addTransaction()
{
    const transactionTitle =
    title.value.trim();

    const transactionAmount =
    parseFloat(amount.value);

    const transactionType =
    type.value;

    if(transactionTitle === "" || isNaN(transactionAmount) || transactionAmount <= 0)
    {
        alert("Please enter valid details.");
        return;
    }

    const transaction =
    {
        id:Date.now(),
        title:transactionTitle,
        amount:transactionAmount,
        type:transactionType,
        date:new Date().toLocaleDateString()
    };

    transactions.push(transaction);

    saveData();

    title.value = "";
    amount.value = "";
    type.value = "income";

    renderTransactions();
    updateSummary();
    updateChart();
}

function renderTransactions()
{
    transactionList.innerHTML = "";

    let filtered =
    transactions;

    if(filter.value !== "all")
    {
        filtered =
        transactions.filter(item => item.type === filter.value);
    }

    if(filtered.length === 0)
    {
        transactionList.innerHTML =
        `
        <p class="empty">
            No transactions found.
        </p>
        `;

        return;
    }

    filtered.forEach(item =>
    {
        const li =
        document.createElement("li");

        li.className =
        "transaction-item";

        li.innerHTML =
        `
        <div class="transaction-info">

            <strong>${item.title}</strong>

            <span>${item.date}</span>

        </div>

        <div>

            <span class="amount ${item.type === "income" ? "income-text" : "expense-text"}">

                ${item.type === "income" ? "+" : "-"}₹${item.amount}

            </span>

            <button
                class="delete-btn"
                onclick="deleteTransaction(${item.id})"
            >
                Delete
            </button>

        </div>
        `;

        transactionList.appendChild(li);
    });
}

function deleteTransaction(id)
{
    if(confirm("Delete this transaction?"))
    {
        transactions =
        transactions.filter(item => item.id !== id);

        saveData();

        renderTransactions();
        updateSummary();
        updateChart();
    }
}

function updateSummary()
{
    let totalIncome = 0;

    let totalExpense = 0;

    transactions.forEach(item =>
    {
        if(item.type === "income")
        {
            totalIncome += item.amount;
        }
        else
        {
            totalExpense += item.amount;
        }
    });

    income.innerText =
    "₹" + totalIncome.toFixed(2);

    expense.innerText =
    "₹" + totalExpense.toFixed(2);

    balance.innerText =
    "₹" + (totalIncome - totalExpense).toFixed(2);
}

function updateChart()
{
    const ctx =
    document
    .getElementById("financeChart");

    let totalIncome = 0;

    let totalExpense = 0;

    transactions.forEach(item =>
    {
        if(item.type === "income")
        {
            totalIncome += item.amount;
        }
        else
        {
            totalExpense += item.amount;
        }
    });

    if(chart)
    {
        chart.destroy();
    }

    chart =
    new Chart(ctx,
    {
        type:"pie",

        data:
        {
            labels:
            [
                "Income",
                "Expense"
            ],

            datasets:
            [
                {
                    data:
                    [
                        totalIncome,
                        totalExpense
                    ],

                    backgroundColor:
                    [
                        "#2ecc71",
                        "#e74c3c"
                    ],

                    borderColor:"#1e1e1e",

                    borderWidth:2,

                    hoverOffset:15
                }
            ]
        },

        options:
        {
            responsive:true,

            maintainAspectRatio:false,

            plugins:
            {
                legend:
                {
                    position:"top",

                    labels:
                    {
                        color:"white",
                        font:
                        {
                            size:14
                        }
                    }
                }
            }
        }
    });
}

function saveData()
{
    localStorage.setItem(
        "transactions",
        JSON.stringify(transactions)
    );
}