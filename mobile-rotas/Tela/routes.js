import { createStackNavigator } from "@react-navigation/stack";
import HomeScreen from "./Home";
import Descricao from "./Descricao";

const Stack = createStackNavigator();

export default function MyStack() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: {
          backgroundColor: "#ffffff",
          elevation: 0,
          shadowOpacity: 0,
          borderBottomWidth: 1,
          borderBottomColor: "#e5e5ea",
        },
        headerTintColor: "#007aff",
        headerTitleStyle: {
          fontWeight: "600",
          fontSize: 18,
        },
        headerBackTitleVisible: false,
      }}
    >
      <Stack.Screen
        name="Home"
        component={HomeScreen}
        options={{ headerShown: false }}
      />

      <Stack.Screen 
        name="Descricao" 
        component={Descricao}
        options={{
          title: "Detalhes do Produto"
        }}
      />
    </Stack.Navigator>
  );
}