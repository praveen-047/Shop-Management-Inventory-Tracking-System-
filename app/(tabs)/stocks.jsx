import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
} from "react-native";
import {KeyboardAwareScrollView} from 'react-native-keyboard-aware-scroll-view'
import React, { useState, useEffect } from "react";
import { commonStyles } from "@/styles/common";
import Feather from "react-native-vector-icons/Feather";
import StockCards from "../../components/StockCards";
import { Picker } from "@react-native-picker/picker";
import DateTimePicker from "@react-native-community/datetimepicker";
import {v4 as uuidv4} from 'uuid'
const Stocks = () => {
  const [stockData, setStockData] = useState([
    {
      id: "PUR001",
      productName: "Sunflower Oil",
      purchaseDate: "10/06/2026",
      quantity: 50,
      unit: "ltr",
      pricePerUnit: 140,
      totalAmount: 7000,
      paymentStatus: "pending",
    },
    {
      id: "PUR002",
      productName: "Wheat Flour",
      purchaseDate: "12/06/2026",
      quantity: 100,
      unit: "kg",
      pricePerUnit: 42,
      totalAmount: 4200,
      paymentStatus: "paid",
    },
    {
      id: "PUR003",
      productName: "Sugar",
      purchaseDate: "15/06/2026",
      quantity: 75,
      unit: "kg",
      pricePerUnit: 48,
      totalAmount: 3600,
      paymentStatus: "pending",
    },
  ]);

  const [stockInput, setStockInput] = useState({
    id:uuidv4(),
    name: "",
    quantity: "",
    unit: "kg",
    perUnit: "",
    date: "",
  });
  const [activeTab, setActiveTab] = useState("all");
  const [showForm, setShowForm] = useState(false);
  const [showDatePicker, setShowDatePicker] = useState(false);
    const [selectedDate, setSelectedDate] = useState(new Date());

  const [totalAmount, setTotalAmount] = useState(0);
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

      setStockInput({
        ...stockInput,
        date: formattedDate,
      });
    }
  };

  const saveStock = () => {
  const { name, quantity, unit, perUnit, date } = stockInput;

  // Validation
  if (!name.trim()) {
    alert("Please enter item name");
    return;
  }

  if (!quantity || Number(quantity) <= 0) {
    alert("Please enter a valid quantity");
    return;
  }

  if (!unit) {
    alert("Please select a unit");
    return;
  }

  if (!date) {
    alert("Please select a date");
    return;
  }

  const qty = Number(quantity);
  const price = perUnit ? Number(perUnit) : 0;

  const newStock = {
    id: `PUR${Date.now()}`, // Unique ID
    productName: name,
    purchaseDate: date,
    quantity: qty,
    unit: unit,
    pricePerUnit: price,
    totalAmount: qty * price,
    paymentStatus: "pending",
  };

  setStockData((prev) => [newStock, ...prev]);

  // Reset form
  setStockInput({
    name: "",
    quantity: "",
    unit: "kg",
    perUnit: "",
    date: "",
  });

  setShowForm(false);

  alert("Stock added successfully!");
};

  useEffect(() => {
    const total = stockData.reduce((sum, item) => {
      return item.paymentStatus === "pending" ? sum + item.totalAmount : sum;
    }, 0);

    setTotalAmount(total);
  }, [stockData]);

  return (
    <KeyboardAwareScrollView
          style={{ flex: 1 }}
          contentContainerStyle={{ paddingBottom: 0 }}
          keyboardShouldPersistTaps="handled"
          enableOnAndroid
          extraScrollHeight={38}
        >
    <View style={[commonStyles.container]}>
      {/* Stocks header */}
      <View style={commonStyles.flexRow}>
        <Feather name="box" color={"#19b119"} size={20} />
        <Text style={commonStyles.heading}>Stocks</Text>
      </View>

      {/* quantity tabs */}
      <View style={[commonStyles.flexRow, { marginVertical: 10 }]}>
        <TouchableOpacity
          style={styles.tabsStyle}
          onPress={() => setActiveTab("all")}
        >
          <Text style={styles.tabText}>All</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.tabsStyle}
          onPress={() => setActiveTab("kg")}
        >
          <Text style={styles.tabText}>KG</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.tabsStyle}
          onPress={() => setActiveTab("ltr")}
        >
          <Text style={styles.tabText}>LTR</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.tabsStyle}
          onPress={() => setActiveTab("pcs")}
        >
          <Text style={styles.tabText}>PCS</Text>
        </TouchableOpacity>
      </View>

      {/* total amount */}
      <View style={styles.totalBox}>
        <Text style={{ color: "#eba626", fontSize: 14, fontWeight: 600 }}>
          Total Pending Payment
        </Text>
        <Text style={{ color: "#973c00", fontSize: 25, fontWeight: 600 }}>
          ₹{totalAmount}/-
        </Text>
      </View>

      {/* Add stocks */}
      <View style={{ marginVertical: 10 }}>
        {/* Add stockInput Button */}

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
            + Add Stock
          </Text>
        </TouchableOpacity>

        {showForm && (
          <View
            style={{
              backgroundColor: "#fff",
              borderRadius: 16,
              padding: 15,
              marginTop: 15,
            }}
          >
            {/* Item Name */}
            <Text style={styles.label}>Item Name</Text>
            <TextInput
              placeholder="e.g. Sunflower Oil"
              value={stockInput.name}
              onChangeText={(text) =>
                setStockInput({ ...stockInput, name: text })
              }
              style={styles.input}
            />

            {/* Quantity + Unit */}
            <View style={styles.row}>
              <View style={{ flex: 1 }}>
                <Text style={styles.label}>Quantity</Text>
                <TextInput
                  placeholder="0"
                  keyboardType="numeric"
                  value={stockInput.quantity}
                  onChangeText={(text) =>
                    setStockInput({ ...stockInput, quantity: text })
                  }
                  style={styles.input}
                />
              </View>

              <View style={{ width: 15 }} />

              <View style={{ flex: 1 }}>
                <Text style={styles.label}>Unit</Text>

                <View style={styles.pickerContainer}>
                  <Picker
                    selectedValue={stockInput.unit}
                    onValueChange={(itemValue) =>
                      setStockInput({ ...stockInput, unit: itemValue })
                    }
                  >
                    <Picker.Item label="KG" value="kg" />
                    <Picker.Item label="LTR" value="ltr" />
                    <Picker.Item label="PCS" value="pcs" />
                  </Picker>
                </View>
              </View>
            </View>

            {/* Price */}
            <Text style={styles.label}>Price per unit (optional)</Text>

            <View style={styles.priceContainer}>
              <Text style={styles.rupee}>₹</Text>

              <TextInput
                placeholder="0.00"
                keyboardType="decimal-pad"
                value={stockInput.perUnit}
                onChangeText={(text) =>
                  setStockInput({ ...stockInput, perUnit: text })
                }
                style={styles.priceInput}
              />
            </View>

            {/* Date */}
            <Text style={styles.label}>Date</Text>

            <TouchableOpacity onPress={() => setShowDatePicker(true)}>
              <TextInput
                value={stockInput.date}
                editable={false}
                placeholder="dd-mm-yyyy"
                style={styles.input}
              />
            </TouchableOpacity>

            {showDatePicker && (
              <DateTimePicker
                value={new Date()}
                mode="date"
                display="default"
                onChange={onDateChange}
              />
            )}

            {/* Button */}
            <TouchableOpacity style={styles.addBtn} onPress={saveStock}>
              <Text style={styles.addBtnText}>Add to Stock</Text>
            </TouchableOpacity>
          </View>
        )}
      </View>

      {/* stock cards */}
      <StockCards
        stockData={stockData}
        setStockData={setStockData}
        activeTab={activeTab}
      />
    </View>
    </KeyboardAwareScrollView>
  );
};

export default Stocks;

const styles = StyleSheet.create({
  tabsStyle: {
    paddingVertical: 8,
    paddingHorizontal: 15,
    backgroundColor: "#dcfce7",
    borderRadius: 50,
    borderWidth: 0.5,
    borderColor: "#dcece2",
  },
  tabText: { fontSize: 14, fontWeight: 600 },
  totalBox: {
    backgroundColor: "#fffbeb",
    borderWidth: 1,
    borderColor: "#feeda7",
    borderRadius: 20,
    paddingVertical: 10,
    paddingHorizontal: 10,
    marginBottom: 5,
  },
  label: {
    fontSize: 14,
    fontWeight: "600",
    color: "#355c4d",
    marginBottom: 6,
    marginTop: 10,
  },

  row: {
    flexDirection: "row",
    alignItems: "center",
  },

  input: {
    borderWidth: 1,
    borderColor: "#cde7d4",
    borderRadius: 12,
    backgroundColor: "#f5fff8",
    height: 48,
    paddingHorizontal: 14,
    marginBottom: 5,
  },

  pickerContainer: {
    borderWidth: 1,
    borderColor: "#cde7d4",
    borderRadius: 12,
    backgroundColor: "#f5fff8",
    height: 48,
    justifyContent: "center",
    overflow: "hidden",
  },

  priceContainer: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#cde7d4",
    borderRadius: 12,
    backgroundColor: "#f5fff8",
    paddingHorizontal: 12,
    height: 48,
  },

  rupee: {
    fontSize: 18,
    color: "#4b5563",
    marginRight: 8,
  },

  priceInput: {
    flex: 1,
    fontSize: 16,
  },

  addBtn: {
    backgroundColor: "#1b873d",
    height: 48,
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
    marginTop: 18,
  },

  addBtnText: {
    color: "#fff",
    fontWeight: "700",
    fontSize: 16,
  },
});
