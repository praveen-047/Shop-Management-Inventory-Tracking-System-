import { View, Text, TouchableOpacity } from 'react-native'

import 'react-native-get-random-values'


// import empList from '../dummyData/empList.json'
import { commonStyles } from '@/styles/common'

import MaterialIcons from 'react-native-vector-icons/MaterialIcons';

const EmployeeTab = ({empList,onDeleteEmp }) => {


    const empCard = ({ emp }) => {
        return (
            <View style={[commonStyles.box, commonStyles.flexRow, { justifyContent: 'space-between', alignItems: 'center' }]}>
                <View>
                    <Text style={{ color: "#000000", fontSize: 18, fontWeight: 700 }}>{emp.name}</Text>
                    <Text style={{ color: "#52796f", fontSize: 15, fontWeight: 500 }}>{emp.role}</Text>
                    <Text style={{ color: "#52796f", fontSize: 15, fontWeight: 500 }}>{emp.mobile}</Text>
                    <Text style={{ color: "#52796f", fontSize: 13, fontWeight: 500 }}>Join Date: {emp.joinDate}</Text>
                </View>
                <TouchableOpacity onPress={()=>onDeleteEmp(emp.id)}>
                    <MaterialIcons name="delete-outline" color="#dc2626" size={35} />
                </TouchableOpacity>
            </View>
        )
    }

    return (
        <View>
      {empList.map((emp) => (
        <View key={emp.id}>
          {empCard({ emp })}
        </View>
      ))}
    </View>
    )
}

export default EmployeeTab
