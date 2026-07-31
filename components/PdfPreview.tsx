import { View, Text, StyleSheet, ScrollView } from 'react-native'
import React from 'react'

export const PdfPreview = ({ report, expenseData }) => {
  const {
    totalSales,
    totalUPI,
    totalCash,
    totalExpense,
    profit,
    fromDate,
    toDate,
    money,
  } = report;

  return (
  <View style={styles.reportPreview}>
    <ScrollView
  nestedScrollEnabled={true}
  showsVerticalScrollIndicator={true}
>
        <Text style={styles.previewTitle}>
      📊 Weekly Report
    </Text>

    <Text style={styles.previewDate}>
      📅 {fromDate} - {toDate}
    </Text>

    <View style={styles.divider} />

    <Text style={styles.sectionHeading}>
      💰 SALES SUMMARY
    </Text>

    <Text style={styles.previewText}>
      Total Sales: {money(totalSales)}
    </Text>

    <Text style={styles.previewText}>
      UPI Collected: {money(totalUPI)}
    </Text>

    <Text style={styles.previewText}>
      Cash Collected: {money(totalCash)}
    </Text>

    <Text style={styles.previewText}>
      vs Last Week: ▲ 9%
    </Text>

    <View style={styles.divider} />

    <Text style={styles.sectionHeading}>
      🧾 EXPENSES
    </Text>

    {expenseData.map((item) => (
      <Text key={item.text} style={styles.previewText}>
        • {item.text}: {money(item.value)}
      </Text>
    ))}

    <Text style={styles.previewTotal}>
      Total Expense: {money(totalExpense)}
    </Text>

    <View style={styles.divider} />

    <Text style={styles.sectionHeading}>
      📈 NET PROFIT
    </Text>

    <Text
      style={[
        styles.previewProfit,
        {
          color: profit >= 0 ? "#16A34A" : "#DC2626",
        },
      ]}
    >
      {money(profit)}
    </Text>
    </ScrollView>
  </View>
);
};
const styles = StyleSheet.create(
    {reportPreview: {
  backgroundColor: "#F5FFFB",
  borderWidth: 1,
  borderColor: "#D1FAE5",
  borderRadius: 12,
  padding: 16,
  maxHeight: 260,
  marginBottom: 16
},

previewTitle: {
  fontSize: 18,
  fontWeight: "700",
  color: "#065F46",
},

previewDate: {
  marginTop: 6,
  fontSize: 14,
  color: "#4B5563",
},

divider: {
  height: 1,
  backgroundColor: "#D1D5DB",
  marginVertical: 12,
},

sectionHeading: {
  fontSize: 15,
  fontWeight: "700",
  color: "#111827",
  marginBottom: 6,
},

previewText: {
  fontSize: 14,
  color: "#374151",
  marginBottom: 4,
},

previewTotal: {
  marginTop: 8,
  fontSize: 15,
  fontWeight: "700",
  color: "#111827",
},

previewProfit: {
  fontSize: 24,
  fontWeight: "bold",
  marginTop: 4,
},

downloadButton: {
  backgroundColor: "#0F766E",
  paddingVertical: 14,
  borderRadius: 10,
  alignItems: "center",
},

downloadButtonText: {
  color: "#fff",
  fontSize: 16,
  fontWeight: "700",
},});