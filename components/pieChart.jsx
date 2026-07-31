import { View, Text, StyleSheet } from "react-native";
import React from "react";

import { PieChart } from "react-native-gifted-charts";

export const renderLegend = (text, color) => (
  <View style={{ flexDirection: "row", marginBottom: 12 }}>
    <View
      style={{
        height: 18,
        width: 18,
        marginRight: 10,
        borderRadius: 4,
        backgroundColor: color || "white",
      }}
    />
    <Text style={{ color: "#75948c", fontSize: 16 }}>{text || ""}</Text>
  </View>
);

export const renderPieChart = (upi, cash) => {
  return (
    <View>
      <View
        style={{
          borderRadius: 10,
          justifyContent: "center",
          alignItems: "center",
          marginVertical: 10,
        }}
      >
        <PieChart
          strokeColor="white"
          strokeWidth={4}
          donut
          data={[
            { value: upi, color: "#22c55e" },
            { value: cash, color: "#8b5cf6" },
          ]}
          innerCircleBorderWidth={4}
          innerCircleBorderColor={"white"}
          showValuesAsLabels={true}
          showText
          textSize={14}
          showTextBackground={false}
          textColor="black"
          centerLabelComponent={() => {
            return (
              <View>
                <Text style={{ color: "black", fontSize: 15 }}>
                  {92000 + 42300}
                </Text>
                <Text style={{ color: "black", fontSize: 15 }}>Total</Text>
              </View>
            );
          }}
        />

        {/*********************    Custom Legend component      ********************/}
        <View
          style={{
            width: "100%",
            flexDirection: "row",
            justifyContent: "space-evenly",
            marginTop: 15,
          }}
        >
          {renderLegend("UPI", "#22c55e")}
          {renderLegend("Cash", "#8b5cf6")}
        </View>
        {/****************************************************************************/}
      </View>
    </View>
  );
};

export const expenseChart = (expenseData) => {
  return (
    <View style={styles.container}>
      {/* Pie Chart */}
      <View style={{flex:1}}>
        <PieChart data={expenseData} donut={false} radius={60} />
      </View>

      {/* Legend */}
      <View style={styles.legend}>
        {expenseData.map((item, index) => (
          <View key={index} style={styles.legendRow}>
            <View style={[styles.dot, { backgroundColor: item.color }]} />

            <Text style={styles.label} numberOfLines={1}>
              {item.text.charAt(0).toUpperCase() + item.text.slice(1)}
            </Text>

            <Text style={styles.amount}>
              ₹{(item.value / 1000).toFixed(1)}K
            </Text>
          </View>
        ))}
      </View>
    </View>
  );
};

export const dailyBreakdown = ( data ) => {
  const totalSales = data.reduce((sum, item) => sum + item.sales, 0);
  const totalUPI = data.reduce((sum, item) => sum + item.upi, 0);
  const totalCash = data.reduce((sum, item) => sum + item.cash, 0);

  const formatAmount = (value) => {
  if (value >= 100000) {
    return `₹${(value / 100000).toFixed(1)}L`;
  }
  return `₹${(value / 1000).toFixed(1)}K`;
};

  return (
    <View style={styles.tableContainer}>
      {/* Header */}
      <View style={[styles.tableRow, styles.tableHeader]}>
        <Text style={[styles.tableCell, styles.tableDay]}>Day</Text>
        <Text style={[styles.tableCell, styles.tableValue]}>Sales</Text>
        <Text style={[styles.tableCell, styles.tableValue]}>UPI</Text>
        <Text style={[styles.tableCell, styles.tableValue]}>Cash</Text>
      </View>

      {/* Data */}
      {data.map((item, index) => (
        <View key={index} style={styles.tableRow}>
          <Text style={[styles.tableCell, styles.tableDay]}>{item.day}</Text>

          <Text style={[styles.tableCell, styles.tableValue]}>
            {formatAmount(item.sales)}
          </Text>

          <Text style={[styles.tableCell, styles.tableValue, styles.upiValue]}>
            {formatAmount(item.upi)}
          </Text>

          <Text style={[styles.tableCell, styles.tableValue, styles.cashValue]}>
            {formatAmount(item.cash)}
          </Text>
        </View>
      ))}

      {/* Total */}
      <View style={[styles.tableRow, styles.tableFooter]}>
        <Text style={[styles.tableCell, styles.tableDay, styles.tableBold]}>
          Total
        </Text>

        <Text style={[styles.tableCell, styles.tableValue, styles.tableBold]}>
          {formatAmount(totalSales)}
        </Text>

        <Text
          style={[
            styles.tableCell,
            styles.tableValue,
            styles.tableBold,
            styles.upiValue,
          ]}
        >
          {formatAmount(totalUPI)}
        </Text>

        <Text
          style={[
            styles.tableCell,
            styles.tableValue,
            styles.tableBold,
            styles.cashValue,
          ]}
        >
          {formatAmount(totalCash)}
        </Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    padding: 10,
  },

  legend: {
    flex: 1,
    marginLeft: 20,
  },

  legendRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 5,
  },

  dot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    marginRight: 8,
  },

  label: {
    flex: 1,
    wordWrap:'no-wrap',
    fontSize: 14,
    color: "#555",
  },

  amount: {
    fontSize: 14,
    fontWeight: "600",
    color: "#111",
  },
  //   daily sales
  tableContainer: {
    marginTop: 15,
    backgroundColor: "#fff",
    borderRadius: 12,
    overflow: "hidden",
  },

  tableHeader: {
    backgroundColor: "#F8FAFC",
  },

  tableRow: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: "#E5E7EB",
  },

  tableCell: {
    fontSize: 14,
  },

  tableDay: {
    flex: 1,
    color: "#111827",
  },

  tableValue: {
    flex: 1,
    textAlign: "right",
    color: "#111827",
    fontSize: 14,
  },

  tableFooter: {
    backgroundColor: "#ECFDF5",
    borderBottomWidth: 0,
  },

  tableBold: {
    fontWeight: "700",
  },

  upiValue: {
    color: "#8B5CF6",
  },

  cashValue: {
    color: "#16A34A",
  },
});
