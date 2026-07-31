import * as Print from "expo-print";
import * as Sharing from "expo-sharing";

export const generateWeeklyReport = async (
  weeklySalesData,
  expenseData
) => {
  try {
    // ===========================
    // Report Date Range (Last 7 Days)
    // ===========================

    const today = new Date();

    const toDate = today.toLocaleDateString("en-GB");

    const from = new Date(today);
    from.setDate(from.getDate() - 6);

    const fromDate = from.toLocaleDateString("en-GB");

    // ===========================
    // Calculations
    // ===========================

    const totalSales = weeklySalesData.reduce(
      (sum, item) => sum + item.sales,
      0
    );

    const totalUPI = weeklySalesData.reduce(
      (sum, item) => sum + item.upi,
      0
    );

    const totalCash = weeklySalesData.reduce(
      (sum, item) => sum + item.cash,
      0
    );

    const totalExpense = expenseData.reduce(
      (sum, item) => sum + item.value,
      0
    );

    const profit = totalSales - totalExpense;

    const paymentPercentUPI = (
      (totalUPI / totalSales) *
      100
    ).toFixed(1);

    const paymentPercentCash = (
      (totalCash / totalSales) *
      100
    ).toFixed(1);

    const money = (value) =>
      `₹${value.toLocaleString("en-IN")}`;

    // ===========================
    // Daily Sales Rows
    // ===========================

    const salesRows = weeklySalesData
      .map(
        (item) => `
<tr>
<td>${item.day}</td>
<td>${money(item.sales)}</td>
<td>${money(item.upi)}</td>
<td>${money(item.cash)}</td>
</tr>
`
      )
      .join("");

    // ===========================
    // Expense Rows
    // ===========================

    const expenseRows = expenseData
      .map(
        (item) => `
<tr>
<td>${item.text}</td>
<td>${money(item.value)}</td>
</tr>
`
      )
      .join("");

    // ===========================
    // HTML
    // ===========================

    const html = `
<html>

<head>

<meta charset="UTF-8"/>

<style>

body{
font-family:Arial,sans-serif;
padding:28px;
color:#333;
}

.header{
text-align:center;
border-bottom:3px solid #0F766E;
padding-bottom:15px;
margin-bottom:25px;
}

.title{
font-size:28px;
font-weight:bold;
color:#0F766E;
}

.period{
font-size:16px;
margin-top:10px;
}

.generated{
font-size:12px;
color:#777;
margin-top:8px;
}

.sectionTitle{
font-size:20px;
color:#0F766E;
margin-top:25px;
margin-bottom:10px;
}

.summaryTable{
width:100%;
margin-top:10px;
margin-bottom:25px;
}

.summaryTable td{
padding:12px;
background:#F4F7F8;
border:1px solid #ddd;
}

table{
width:100%;
border-collapse:collapse;
margin-top:10px;
margin-bottom:25px;
}

th{
background:#0F766E;
color:white;
padding:10px;
}

td{
padding:10px;
border:1px solid #ddd;
}

tfoot{
font-weight:bold;
background:#F1F5F9;
}

.profit{
color:#16A34A;
font-weight:bold;
font-size:24px;
}

.loss{
color:#DC2626;
font-weight:bold;
font-size:24px;
}

.footer{
margin-top:40px;
text-align:center;
font-size:12px;
color:#888;
border-top:1px solid #ddd;
padding-top:12px;
}

</style>

</head>

<body>

<div class="header">

<div class="title">
📊 Weekly Business Report
</div>

<div class="period">

<b>Report Period</b><br/>

${fromDate} - ${toDate}

</div>

<div class="generated">

Generated on ${today.toLocaleString("en-IN")}

</div>

</div>

<div class="sectionTitle">
💰 Sales Summary
</div>

<table class="summaryTable">

<tr>
<td><b>Total Sales</b></td>
<td>${money(totalSales)}</td>
</tr>

<tr>
<td><b>UPI Collection</b></td>
<td>${money(totalUPI)}</td>
</tr>

<tr>
<td><b>Cash Collection</b></td>
<td>${money(totalCash)}</td>
</tr>

<tr>
<td><b>UPI Split</b></td>
<td>${paymentPercentUPI}%</td>
</tr>

<tr>
<td><b>Cash Split</b></td>
<td>${paymentPercentCash}%</td>
</tr>

</table>

<div class="sectionTitle">

📅 Daily Breakdown

</div>

<table>

<tr>

<th>Day</th>
<th>Sales</th>
<th>UPI</th>
<th>Cash</th>

</tr>

${salesRows}

<tfoot>

<tr>

<td>Total</td>

<td>${money(totalSales)}</td>

<td>${money(totalUPI)}</td>

<td>${money(totalCash)}</td>

</tr>

</tfoot>

</table>

<div class="sectionTitle">

🧾 Expense Breakdown

</div>

<table>

<tr>

<th>Expense</th>

<th>Amount</th>

</tr>

${expenseRows}

<tfoot>

<tr>

<td>Total Expense</td>

<td>${money(totalExpense)}</td>

</tr>

</tfoot>

</table>

<div class="sectionTitle">

📈 Financial Summary

</div>

<table>

<tr>

<td>Total Sales</td>

<td>${money(totalSales)}</td>

</tr>

<tr>

<td>Total Expenses</td>

<td>${money(totalExpense)}</td>

</tr>

<tr>

<td><b>Net Profit</b></td>

<td>

<span class="${
      profit >= 0 ? "profit" : "loss"
    }">

${money(profit)}

</span>

</td>

</tr>

</table>

<div class="footer">

Retail Management System

<br/><br/>

Weekly Report

<br/>

${fromDate} - ${toDate}

</div>

</body>

</html>
`;

    const { uri } = await Print.printToFileAsync({
      html,
    });

    if (await Sharing.isAvailableAsync()) {
      await Sharing.shareAsync(uri);
    }
  } catch (error) {
    console.log(error);
  }
};