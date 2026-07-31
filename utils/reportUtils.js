export const getWeeklyReportData = (
  weeklySalesData,
  expenseData
) => {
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

  const today = new Date();

  const toDate = today.toLocaleDateString("en-GB");

  const from = new Date(today);
  from.setDate(from.getDate() - 6);

  const fromDate = from.toLocaleDateString("en-GB");

  const money = (value) => `₹${value.toLocaleString("en-IN")}`;

  return {
    totalSales,
    totalUPI,
    totalCash,
    totalExpense,
    profit,
    fromDate,
    toDate,
    money,
  };
};