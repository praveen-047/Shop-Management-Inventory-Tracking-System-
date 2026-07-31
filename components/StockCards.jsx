import {
  View,
  Text,
  FlatList,
  StyleSheet,
  TouchableOpacity
} from 'react-native'
import React from 'react'
import { commonStyles } from '@/styles/common'
import MaterialIcons from 'react-native-vector-icons/MaterialIcons'

const StockCards = ({ stockData, setStockData, activeTab }) => {
  let filteredData = activeTab === 'all' ? stockData : stockData.filter((item)=>item.unit === activeTab)
  if (activeTab==='all'){
    filteredData = stockData
  }else{
    filteredData = stockData.filter((item)=> item.unit === activeTab)
  }
  const markAsPaid = id => {
    setStockData(prev =>
      prev.map(item =>
        item.id === id
          ? {
              ...item,
              paymentStatus: item.paymentStatus === 'paid' ? 'pending' : 'paid'
            }
          : item
      )
    )
  }
  const stockList = item => {
    return (
      <View style={[commonStyles.box]} key={item.id}>
        <View
          style={[
            commonStyles.flexRow,
            { justifyContent: 'space-between', alignItems: 'stretch' }
          ]}
        >
          <View>
            <Text style={styles.nameText}>{item.productName}</Text>
            <Text style={styles.dateText}>{item.purchaseDate}</Text>
            <View style={[commonStyles.flexRow]}>
              <View style={styles.quantityBox}>
                <Text style={{ fontSize: 13, fontWeight: 600 }}>
                  {item.quantity} {item.unit}
                </Text>
              </View>
              <Text style={{ color: '#52796f' }}>
                @ ₹{item.pricePerUnit}/{item.unit}
              </Text>
            </View>
          </View>
          <Text style={{ fontSize: 13, fontWeight: 600 }}>
              ₹{item.quantity * item.pricePerUnit}/-
            </Text>
        </View>
        {item.paymentStatus === 'pending' ? (
          <TouchableOpacity
            style={[styles.btn, { backgroundColor: '#00c950' }]}
            onPress={() => markAsPaid(item.id)}
          >
            <Text style={styles.btnText}>₹ Mark as Paid</Text>
          </TouchableOpacity>
        ) : (
          <TouchableOpacity
            style={[styles.btn, { backgroundColor: '#828282cb' }]}
            onPress={() => markAsPaid(item.id)}
          >
            <Text
              style={[styles.btnText, { textDecorationLine: 'line-through' }]}
            >
              ✓ Paid
            </Text>
          </TouchableOpacity>
        )}
      </View>
    )
  }
  return (
    filteredData.map((item ) => stockList(item))
  )
}

export default StockCards

const styles = StyleSheet.create({
  nameText: {
    fontSize: 18,
    fontWeight: 600,
  },
  dateText: {
    fontSize: 13,
    color: '#52796f'
  },
  quantityBox: {
    backgroundColor: '#dcfce7',
    paddingVertical: 5,
    paddingHorizontal: 10,
    borderRadius: 20
  },
  btn: {
    flex: 1,
    color: 'white',
    paddingVertical: 8,
    marginVertical: 5,
    borderRadius: 20
  },
  btnText: {
    textAlign: 'center',
    color: 'white',
    fontSize: 15,
    fontWeight: 600
  }
})
