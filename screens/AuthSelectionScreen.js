import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { LinearGradient } from "expo-linear-gradient";

export default function AuthSelectionScreen({ navigation }) {
  return (
    <LinearGradient
      colors={["#00B4DB", "#0083B0"]}
      style={styles.container}
    >
      <View style={styles.card}>
        <Text style={styles.title}>Welcome to Aqua Alert 🌊</Text>
        <Text style={styles.subtitle}>Your ocean safety companion</Text>

        <TouchableOpacity
          style={styles.button}
          onPress={() => navigation.navigate("Login")}
        >
          <Text style={styles.buttonText}>Login</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.button}
          onPress={() => navigation.navigate("Signup")}
        >
          <Text style={styles.buttonText}>Signup</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.button, styles.guestButton]}
          onPress={() => navigation.replace("Dashboard")}
        >
          <Text style={styles.guestText}>Continue as Guest</Text>
        </TouchableOpacity>
      </View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  card: {
    width: "85%",
    padding: 30,
    backgroundColor: "rgba(255, 255, 255, 0.15)",
    borderRadius: 20,
    alignItems: "center",
    backdropFilter: "blur(10px)",
    shadowColor: "#000",
    shadowOpacity: 0.2,
    shadowRadius: 10,
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#ffffff",
    marginBottom: 10,
    textAlign: "center",
  },
  subtitle: {
    fontSize: 16,
    color: "#e0f7fa",
    marginBottom: 30,
    textAlign: "center",
  },
  button: {
    width: "100%",
    paddingVertical: 14,
    backgroundColor: "#ffffff",
    borderRadius: 10,
    marginVertical: 8,
    alignItems: "center",
  },
  buttonText: {
    color: "#0077B6",
    fontSize: 18,
    fontWeight: "600",
  },
  guestButton: {
    backgroundColor: "transparent",
    borderWidth: 1,
    borderColor: "#ffffff",
  },
  guestText: {
    color: "#ffffff",
    fontSize: 18,
    fontWeight: "500",
  },
});
