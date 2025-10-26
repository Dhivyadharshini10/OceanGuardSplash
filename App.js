import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import SplashScreen from "./screens/SplashScreen";
import AuthSelectionScreen from "./screens/AuthSelectionScreen";
import LoginScreen from "./screens/LoginScreen";
import SignupScreen from "./screens/SignupScreen";
import DashboardScreen from "./screens/DashboardScreen";
import ReportHazardScreen from "./screens/ReportHazardScreen";
import LiveMapScreen from "./screens/LiveMapScreen";
import SocialFeedScreen from "./screens/SocialFeedScreen";
import AIAdvisorScreen from "./screens/AIAdvisorScreen";
import ProfileScreen from "./screens/ProfileScreen";

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="Splash" component={SplashScreen} />
        <Stack.Screen name="AuthSelection" component={AuthSelectionScreen} />
        <Stack.Screen name="Login" component={LoginScreen} />
        <Stack.Screen name="Signup" component={SignupScreen} />
        <Stack.Screen name="Dashboard" component={DashboardScreen} />
        <Stack.Screen name="ReportHazard" component={ReportHazardScreen} />
        <Stack.Screen name="LiveMap" component={LiveMapScreen} />
        <Stack.Screen name="SocialFeed" component={SocialFeedScreen} />
        <Stack.Screen name="AIAdvisor" component={AIAdvisorScreen} />
        <Stack.Screen name="Profile" component={ProfileScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
