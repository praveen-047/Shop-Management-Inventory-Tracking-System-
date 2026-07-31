import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  KeyboardAvoidingView,
  TextInput,
} from "react-native";
import { KeyboardAwareScrollView } from "react-native-keyboard-aware-scroll-view";
import { v4 as uuidv4 } from "uuid";
import React, { useState } from "react";
import { StyleSheet } from "react-native";
import DateTimePicker from "@react-native-community/datetimepicker";
import { Platform } from "react-native";

import { commonStyles } from "../../styles/common";
import EmployeeTab from "@/components/EmployeeTab";
import AttendanceTab from "@/components/AttendanceTab";

import Octicons from "react-native-vector-icons/Octicons";

const Staff = () => {
  const [attendanceCount, setAttendanceCount] = useState({
    present: 0,
    absent: 0,
    half: 0,
  });
  const [activeTab, setTab] = useState("employees");
  const [showForm, setShowForm] = useState(false);
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [selectedDate, setSelectedDate] = useState(new Date());

  const today = new Date();
  const formatedDate = today.toLocaleDateString("en-GB", {
    weekday: "long",
    day: "numeric",
    month: "long",
  });

  const [employee, setEmployee] = useState({
    name: "",
    role: "",
    mobile: "",
    joinDate: "",
  });
  const [empList, setEmpList] = useState([
    {
      id: "a78cc86a-ec6c-40a8-bc42-a0c74b0e8d3d",
      name: "Rahul Sharma",
      role: "Site Engineer",
      mobile: "9876543210",
      joinDate: "01-07-2026",
    },
    {
      id: "d31f7c52-8e7b-4f2b-9c5e-1b0a2e9d4f67",
      name: "Priya Nair",
      role: "Supervisor",
      mobile: "9123456780",
      joinDate: "01-06-2026",
    },
  ]);

  const saveEmployee = () => {
    if (
      employee.name.trim() === "" ||
      employee.role.trim() === "" ||
      employee.mobile.trim() === ""
    ) {
      alert("Please fill all fields");
      return;
    }

    const newEmployee = {
      id: uuidv4(),
      name: employee.name,
      role: employee.role,
      mobile: employee.mobile,
      joinDate: employee.joinDate,
    };

    setEmpList((prev) => [newEmployee, ...prev]);

    setEmployee({
      name: "",
      role: "",
      mobile: "",
      joinDate: "",
    });

    setShowForm(false);
  };

  const onDateChange = (event, date) => {
    setShowDatePicker(false);

    if (date) {
      setSelectedDate(date);

      const formattedDate =
        ("0" + date.getDate()).slice(-2) +
        "-" +
        ("0" + (date.getMonth() + 1)).slice(-2) +
        "-" +
        date.getFullYear();

      setEmployee({
        ...employee,
        joinDate: formattedDate,
      });
    }
  };
  const onDeleteEmp = (id) => {
    setEmpList((prev) => prev.filter((emp) => emp.id !== id));
  };

  return (
    <KeyboardAwareScrollView
      style={{ flex: 1 }}
      contentContainerStyle={{ paddingBottom: 0 }}
      keyboardShouldPersistTaps="handled"
      enableOnAndroid
      extraScrollHeight={38}
    >
      <View style={[commonStyles.container]}>
        {/* Staff */}
        <View style={commonStyles.flexRow}>
          <Octicons name="people" color={"#19b119"} size={20} />
          <Text style={commonStyles.heading}>Employees</Text>
        </View>

        {/* present absent half */}
        <View
          style={[
            commonStyles.flexRow,
            {
              marginVertical: 10,
              width: "100%",
              justifyContent: "space-between",
            },
          ]}
        >
          <View
            style={[
              commonStyles.flexCol,
              {
                backgroundColor: "#dbfce7",
                paddingVertical: 10,
                flex: 1,
                borderRadius: 15,
              },
            ]}
          >
            <Text style={{ color: "#008236", fontSize: 23, fontWeight: 600 }}>
              {attendanceCount["present"]}
            </Text>
            <Text style={{ color: "#008236", fontSize: 15, fontWeight: 600 }}>
              Present
            </Text>
          </View>
          <View
            style={[
              commonStyles.flexCol,
              {
                backgroundColor: "#ffe2e2",
                paddingVertical: 10,
                flex: 1,
                borderRadius: 15,
              },
            ]}
          >
            <Text style={{ color: "#c10007", fontSize: 23, fontWeight: 600 }}>
              {attendanceCount["absent"]}
            </Text>
            <Text style={{ color: "#c10007", fontSize: 15, fontWeight: 600 }}>
              Absent
            </Text>
          </View>
          <View
            style={[
              commonStyles.flexCol,
              {
                backgroundColor: "#fef9c2",
                paddingVertical: 10,
                flex: 1,
                borderRadius: 15,
              },
            ]}
          >
            <Text style={{ color: "#a65f00", fontSize: 23, fontWeight: 600 }}>
              {attendanceCount["half"]}
            </Text>
            <Text style={{ color: "#a65f00", fontSize: 15, fontWeight: 600 }}>
              Half
            </Text>
          </View>
        </View>

        {/* Tabs- employees, Attendance */}
        <View style={[commonStyles.flexRow, { marginVertical: 5 }]}>
          <TouchableOpacity
            onPress={() => setTab("employees")}
            style={[
              commonStyles.flexCol,
              {
                backgroundColor:
                  activeTab === "employees" ? "#19b119" : "#e2e2e2",
                paddingVertical: 10,
                flex: 1,
                borderRadius: 15,
              },
            ]}
          >
            <Text
              style={{
                color: activeTab === "employees" ? "white" : "black",
                fontSize: 15,
                fontWeight: 600,
              }}
            >
              Employees
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => setTab("attendance")}
            style={[
              commonStyles.flexCol,
              {
                backgroundColor:
                  activeTab === "attendance" ? "#19b119" : "#e2e2e2",
                paddingVertical: 10,
                flex: 1,
                borderRadius: 15,
              },
            ]}
          >
            <Text
              style={{
                color: activeTab === "attendance" ? "white" : "black",
                fontSize: 15,
                fontWeight: 600,
              }}
            >
              Attendance
            </Text>
          </TouchableOpacity>
        </View>
        {/* Add Employee */}
        <View style={{ paddingTop: 15 }}>
          {/* Add Employee Button */}

          <TouchableOpacity
            onPress={() => setShowForm(!showForm)}
            style={{
              borderWidth: 2,
              borderStyle: "dashed",
              borderColor: "#7bcf8d",
              borderRadius: 12,
              paddingVertical: 14,
              alignItems: "center",
            }}
          >
            <Text
              style={{
                color: "#147d35",
                fontWeight: "600",
                fontSize: 16,
              }}
            >
              + Add Employee
            </Text>
          </TouchableOpacity>

          {showForm && (
            <View>
              <View
                style={{
                  backgroundColor: "#fff",
                  borderRadius: 15,
                  padding: 15,
                }}
              >
                <Text>Full Name</Text>

                <TextInput
                  placeholder="Ravi Kumar"
                  value={employee.name}
                  onChangeText={(text) =>
                    setEmployee({ ...employee, name: text })
                  }
                  style={styles.input}
                />

                <Text>Role</Text>

                <TextInput
                  placeholder="Cashier / Stock Manager"
                  value={employee.role}
                  onChangeText={(text) =>
                    setEmployee({ ...employee, role: text })
                  }
                  style={styles.input}
                />

                <Text>Phone</Text>

                <TextInput
                  placeholder="9876543210"
                  keyboardType="phone-pad"
                  value={employee.mobile}
                  onChangeText={(text) =>
                    setEmployee({ ...employee, mobile: text })
                  }
                  style={styles.input}
                />

                <Text>Join Date</Text>

                <TouchableOpacity onPress={() => setShowDatePicker(true)}>
                  <TextInput
                    placeholder="dd-mm-yyyy"
                    value={employee.joinDate}
                    editable={false}
                    pointerEvents="none"
                    style={styles.input}
                  />
                </TouchableOpacity>

                {showDatePicker && (
                  <DateTimePicker
                    value={selectedDate}
                    mode="date"
                    display={Platform.OS === "ios" ? "spinner" : "default"}
                    onChange={onDateChange}
                    maximumDate={new Date()}
                  />
                )}

                <TouchableOpacity
                  onPress={saveEmployee}
                  style={{
                    backgroundColor: "#16823b",
                    padding: 15,
                    borderRadius: 10,
                    marginTop: 15,
                    alignItems: "center",
                  }}
                >
                  <Text
                    style={{
                      color: "#fff",
                      fontWeight: "700",
                      fontSize: 16,
                    }}
                  >
                    Save Employee
                  </Text>
                </TouchableOpacity>
              </View>
            </View>
          )}
        </View>

        {/* Today date */}
        <View style={{ alignItems: "center", marginTop: 5 }}>
          <Text style={{ color: "#52796f", fontWeight: 500 }}>
            Today : {formatedDate}
          </Text>
        </View>

        {/* Active tab */}
        {activeTab == "employees" ? (
          <EmployeeTab empList={empList} onDeleteEmp={onDeleteEmp} />
        ) : (
          <AttendanceTab
            empList={empList}
            attendanceCount={attendanceCount}
            setAttendanceCount={setAttendanceCount}
          />
        )}
      </View>
    </KeyboardAwareScrollView>
  );
};

export default Staff;

const styles = StyleSheet.create({
  input: {
    borderWidth: 1,
    borderColor: "#cde7d4",
    borderRadius: 10,
    paddingHorizontal: 12,
    height: 48,
    marginTop: 5,
    marginBottom: 5,
    backgroundColor: "#f6fffa",
  },
});
