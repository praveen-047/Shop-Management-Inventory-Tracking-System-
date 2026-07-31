import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import React, { useState } from "react";
import { commonStyles } from "@/styles/common";

const AttendanceTab = ({ empList, attendanceCount, setAttendanceCount }) => {
  const [attendace, setAttendance] = useState("");
  const [todayAttendance, setTodayAttendance] = useState({});

  const statusColors = {
    present: "#22c55e",
    absent: "#fb2c36",
    half: "#f59e0b",
  };

  const handleAttendance = (empName, newStatus) => {
    const oldStatus = todayAttendance[empName]

    if (oldStatus === newStatus) return;
    setTodayAttendance((prev) => ({
      ...prev,
      [empName]: newStatus,
    }));

    setAttendanceCount((prev)=>{
      const updated = {...prev}
      if(oldStatus){
        updated[oldStatus]--;
      }
      updated[newStatus]++;
      return updated;
    })
  };

  const empCard = ({ emp }) => {
    const status = todayAttendance[emp.name];

    return (
      <View style={[commonStyles.box]}>
        <Text style={{ color: "#000000", fontSize: 18, fontWeight: 700 }}>
          {emp.name}
        </Text>
        <Text style={{ color: "#52796f", fontSize: 15, fontWeight: 500 }}>
          {emp.role}
        </Text>
        <View
          style={[
            commonStyles.flexRow,
            { justifyContent: "space-between", marginTop: 10, gap: 8 },
          ]}
        >
          <TouchableOpacity
            onPress={() => handleAttendance(emp.name, "present")}
            style={{
              flex: 1,
              paddingVertical: 10,
              borderRadius: 8,
              backgroundColor:
                status === "present" ? statusColors.present : "#dcfce7",
            }}
          >
            <Text style={styles.textStyle}>✓ Present</Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => handleAttendance(emp.name, "absent")}
            style={{
              flex: 1,
              paddingVertical: 10,
              borderRadius: 8,
              backgroundColor:
                status === "absent" ? statusColors.absent : "#dcfce7",
            }}
          >
            <Text style={styles.textStyle}>X Absent</Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => handleAttendance(emp.name, "half")}
            style={{
              flex: 1,
              paddingVertical: 10,
              borderRadius: 8,
              backgroundColor:
                status === "half" ? statusColors.half : "#dcfce7",
            }}
          >
            <Text style={styles.textStyle}>½ Half</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  };
  return (
    <View>
      {empList.map((emp) => (
        <View key={emp.id}>{empCard({ emp })}</View>
      ))}
    </View>
  );
};

export default AttendanceTab;


const styles = StyleSheet.create({
  textStyle: {
    color: "#000000", textAlign: "center",
    fontSize: 15,
    fontWeight: 'semibold'
  }
})