import React from "react";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import DashboardScreen from "./DashboardScreen";
import ReportHazardScreen from "./ReportHazardScreen";
import LiveMapScreen from "./LiveMapScreen";

import SocialFeedScreen from "./SocialFeedScreen";
import AnalyticsScreen from "./AnalyticsScreen";

const Tab = createBottomTabNavigator();

export default function GuestScreen() {
  return (
    <Tab.Navigator screenOptions={{ headerShown: false }}>
      <Tab.Screen name="Dashboard" component={DashboardScreen} />
      <Tab.Screen name="Report Hazard" component={ReportHazardScreen} />
      <Tab.Screen name="Live Map" component={LiveMapScreen} />
      
      <Tab.Screen name="Social Feed" component={SocialFeedScreen} />
      <Tab.Screen name="Analytics" component={AnalyticsScreen} />
    </Tab.Navigator>
  );
}
