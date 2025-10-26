// screens/ReportHazardScreen.js
import React from "react";
import { View, Text, StyleSheet } from "react-native";

export default function ReportHazardScreen() {
  return (
    <View style={styles.container}>
      <Text>Report Hazard Screen</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center" }
});
