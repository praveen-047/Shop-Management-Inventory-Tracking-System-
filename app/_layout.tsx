import { Stack } from "expo-router";
import { Entypo } from "react-native-vector-icons";
import { View, Text } from "react-native";
import {StatusBar} from 'expo-status-bar'
import { SafeAreaView } from "react-native-safe-area-context";
export default function RootLayout() {
  const today = new Date();
  const date = `${today.getDate()}/${today.getMonth() + 1
    }/${today.getFullYear()}`;
  return (
    <SafeAreaView edges={['top']} style={{flex:1,backgroundColor:"#28920d",marginBottom:18}}>
      <Stack>
      <Stack.Screen
        name="(tabs)"
        options={{
          header: () => (
            <View
              style={{
                height: 70,
                paddingHorizontal: 15,
                backgroundColor: "#28920d",
                display: "flex",
                flexDirection: "row",
                justifyContent: "start",
                alignItems: "center",
              }}
            >
              <View
                style={{
                  padding: 8,
                  borderRadius: 10,
                  backgroundColor: "#ebe5e5aa",
                  marginRight: 8,
                }}
              >
                <Entypo name="shop" color="#000" size={19} />
              </View>
              <View>
                <Text
                  style={{ color: "white", fontSize: 18, fontWeight: "800" }}
                >
                  CMR
                </Text>
                <Text
                  style={{ color: "#e2e0e0", fontSize: 13, fontWeight: "500" }}
                >
                  {date}
                </Text>
              </View>
            </View>
          ),
        }}
      />
    </Stack>
    </SafeAreaView>
  );
}
