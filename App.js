import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

// Import das telas
import LoginScreen from "./screens/LoginScreen";
import HomeScreen from "./screens/HomeScreen"; // Nova tela
import ProductsCrud from "./screens/ProductsCrud";
import UsersCrud from "./screens/UsersCrud";
import CameraCapture from "./components/CameraCapture";
import LocationCapture from "./components/LocationCaptur";
import BarcodeScannerScreen from "./components/BarcodeScannerScreen";

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="Login"
        screenOptions={{
          headerShown: true,
          contentStyle: { backgroundColor: "#f8f9fa" },
        }}
      >
        <Stack.Screen
          name="Login"
          component={LoginScreen}
          options={{
            title: "Login",
            headerShown: false, // Esconde header no login
          }}
        />
        <Stack.Screen
          name="Home"
          component={HomeScreen}
          options={{
            title: "Dashboard",
            headerBackVisible: false, 
          }}
        />
        <Stack.Screen
          name="Products"
          component={ProductsCrud}
          options={{ title: "Produtos" }}
        />
        <Stack.Screen
          name="Users"
          component={UsersCrud}
          options={{ title: "Usuários" }}
        />
        <Stack.Screen
          name="Camera"
          component={CameraCapture}
          options={{ title: "Câmera" }}
        />
        <Stack.Screen
          name="Location"
          component={LocationCapture}
          options={{ title: "Localização" }}
        />
        <Stack.Screen
          name="Barcode"
          component={BarcodeScannerScreen}
          options={{ title: "Scanner QR Code" }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
