import { View, Text, ScrollView, TouchableOpacity } from "react-native";
import React from "react";

import { commonStyles } from "../../styles/common";

import Entypo from "react-native-vector-icons/Entypo";
import Fontisto from 'react-native-vector-icons/Fontisto';

import {
  renderPieChart,
  expenseChart,
  dailyBreakdown,
} from "@/components/pieChart";

import { generateWeeklyReport } from "./../../components/ReportGenerator.js";
import { PdfPreview } from "@/components/PdfPreview";
import { getWeeklyReportData } from "./../../utils/reportUtils";

const Index = () => {
  const expenseData = [
    {
      value: 42200,
      color: "#f59e0b",
      text: "stocks",
    },
    {
      value: 18000,
      color: "#8b5cf6",
      text: "salary",
    },
    {
      value: 8000,
      color: "#3b82f6",
      text: "rent",
    },
    {
      value: 3200,
      color: "#06b6d4",
      text: "electricity",
    },
    {
      value: 2400,
      color: "#6b7280",
      text: "other",
    },
  ];

  const weeklySalesData = [
    {
      day: "Mon",
      sales: 14200,
      upi: 9800,
      cash: 4400,
    },
    {
      day: "Tue",
      sales: 16800,
      upi: 11200,
      cash: 5600,
    },
    {
      day: "Wed",
      sales: 13500,
      upi: 8900,
      cash: 4600,
    },
    {
      day: "Thu",
      sales: 19200,
      upi: 13500,
      cash: 5700,
    },
    {
      day: "Fri",
      sales: 22000,
      upi: 15800,
      cash: 6200,
    },
    {
      day: "Sat",
      sales: 28500,
      upi: 19200,
      cash: 9300,
    },
    {
      day: "Sun",
      sales: 21000,
      upi: 14500,
      cash: 6500,
    },
  ];

  const reportData = getWeeklyReportData(weeklySalesData, expenseData);

  return (
    <ScrollView showsVerticalScrollIndicator={false}>
      <View style={commonStyles.container}>
        {/* Weeks */}
        <View style={commonStyles.flexRow}>
          <Entypo name="bar-graph" color={"#19b119"} size={20} />
          <Text style={commonStyles.heading}>Report</Text>
        </View>

        {/* Total sales, upi, cash */}
        <View style={[commonStyles.flexCol, commonStyles.box]}>
          <View>
            <Text style={{ color: "#75948c", fontSize: 13, fontWeight: 600 }}>
              Total Sales
            </Text>
            <Text style={{ marginBottom: 10, fontSize: 20, fontWeight: 800 }}>
              ₹1,35,200
            </Text>
          </View>
          <View style={[commonStyles.flexRow, { gap: 20 }]}>
            <View>
              <Text style={{ color: "#75948c", fontSize: 13, fontWeight: 600 }}>
                UPI
              </Text>
              <Text style={{ color: "#b24dfa", fontSize: 16, fontWeight: 600 }}>
                ₹92,900
              </Text>
            </View>
            <View>
              <Text style={{ color: "#75948c", fontSize: 13, fontWeight: 600 }}>
                Cash
              </Text>
              <Text style={{ color: "#00a33d", fontSize: 16, fontWeight: 600 }}>
                ₹42,500
              </Text>
            </View>
          </View>
        </View>

        {/* NetProfit, StocksBrought, TotalExpense */}
        <View style={{ flexDirection: "row", flexWrap: "wrap" }}>
          <View
            style={{
              width: "48%",
              margin: 2,
              backgroundColor: "#ecfdf5",
              borderColor: "#0df3889e",
              borderWidth: 1,
              borderRadius: 20,
              height: 70,
              padding: 15,
            }}
          >
            <Text style={{ color: "#75948c", fontSize: 15, fontWeight: 600 }}>
              ₹ Net Profit
            </Text>
            <Text style={{ color: "#009966", fontSize: 15, fontWeight: 600 }}>
              ₹92,900
            </Text>
          </View>
          <View
            style={{
              width: "48%",
              margin: 2,
              backgroundColor: "#fffbeb",
              borderColor: "#ffcc0075",
              borderWidth: 1,
              borderRadius: 20,
              height: 70,
              padding: 15,
            }}
          >
            <Text style={{ color: "#75948c", fontSize: 15, fontWeight: 600 }}>
              ₹ Stocks Brought
            </Text>
            <Text style={{ color: "#ea9d4a", fontSize: 15, fontWeight: 600 }}>
              ₹92,900
            </Text>
          </View>
          <View
            style={{
              width: "48%",
              margin: 2,
              backgroundColor: "#fef2f2",
              borderColor: "#ff030386",
              borderWidth: 1,
              borderRadius: 20,
              height: 70,
              padding: 15,
            }}
          >
            <Text style={{ color: "#75948c", fontSize: 15, fontWeight: 600 }}>
              ₹ Total Expense
            </Text>
            <Text style={{ color: "#f05a61", fontSize: 15, fontWeight: 600 }}>
              ₹92,900
            </Text>
          </View>
        </View>

        {/* Payment Mode Split */}
        <View style={[commonStyles.box]}>
          <Text style={[commonStyles.boxHeading]}>Payment Mode Split</Text>
          {renderPieChart(92000, 43200)}
        </View>

        {/* Expense breakdown */}
        <View style={[commonStyles.box]}>
          <Text style={[commonStyles.boxHeading]}>Expense breakdown</Text>
          {expenseChart(expenseData)}
        </View>

        {/* Daily Breakdown */}
        <View style={[commonStyles.box]}>
          <Text style={[commonStyles.boxHeading]}>Expense breakdown</Text>
          {dailyBreakdown(weeklySalesData)}
        </View>

        {/* Weekly report */}
        <View style={[commonStyles.box]}>
          <Text style={[commonStyles.boxHeading]}>Expense breakdown</Text>
          <PdfPreview report={reportData} expenseData={expenseData} />
          <TouchableOpacity style={[commonStyles.flexRow, commonStyles.downloadBtn,{justifyContent:'center'}]}
            onPress={() => generateWeeklyReport(weeklySalesData, expenseData)}
          >
             <Fontisto name="whatsapp" color="white" size={24} />
            <Text style={{color:'white', fontWeight:'bold', fontSize:15}}>Share Report</Text>
          </TouchableOpacity>
        </View>
      </View>
    </ScrollView>
  );
};


export default Index;
