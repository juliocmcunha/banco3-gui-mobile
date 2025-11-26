import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import React from "react";

import { AuthProvider } from "./AuthContext";

import EditUserScreen from "./tabs/EditUserScreen";
import LoginScreen from "./tabs/LoginScreen";
import ProfileScreen from "./tabs/ProfileScreen";
import RegisterScreen from "./tabs/RegisterScreen";

export type RootStackParamList = {
  Login: undefined;
  Register: undefined;
  Profile: undefined;
  EditUser: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function App() {
  return (
    <AuthProvider>
      <NavigationContainer>
        <Stack.Navigator initialRouteName="Login">
          <Stack.Screen name="Login" component={LoginScreen} />
          <Stack.Screen name="Register" component={RegisterScreen} />
          <Stack.Screen name="Profile" component={ProfileScreen} />
          <Stack.Screen name="EditUser" component={EditUserScreen} />
        </Stack.Navigator>
      </NavigationContainer>
    </AuthProvider>
  );
}
