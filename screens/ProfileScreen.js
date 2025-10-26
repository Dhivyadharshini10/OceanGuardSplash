import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Alert,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";

export default function ProfileScreen({ navigation }) {
  const [user, setUser] = useState(null);
  const [tip, setTip] = useState("");
  const [quote, setQuote] = useState("");

  const tipsList = [
    "🌊 Avoid flooded roads — even 6 inches of moving water can sweep you away.",
    "⚡ Unplug electronics during storms to prevent damage.",
    "🔥 Keep an emergency kit ready with flashlight, water, and first aid.",
    "📞 Always share your live location with trusted contacts in emergencies.",
    "🚨 Install alerts for weather warnings and coastal safety updates.",
  ];

  const quotes = [
    "“Preparedness is the calm before the storm.”",
    "“Courage is grace under pressure.”",
    "“Safety is not expensive, it’s priceless.”",
    "“Stay aware, stay alive.”",
    "“Prevention is the best protection.”",
  ];

  useEffect(() => {
    // Simulate user login check (replace with Firebase later)
    const loggedIn = Math.random() > 0.5; // demo purpose
    if (loggedIn) {
      setUser({ name: "Dhivya", email: "dhivya@example.com", reports: 3 });
    } else {
      setUser(null);
    }

    setQuote(quotes[Math.floor(Math.random() * quotes.length)]);
  }, []);

  const handleShowTip = () => {
    const randomTip = tipsList[Math.floor(Math.random() * tipsList.length)];
    setTip(randomTip);
  };

  const handleLogout = () => {
    Alert.alert("Logout", "You have been logged out successfully.");
    setUser(null);
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Ionicons name="person-circle" size={100} color="#0077B6" />
      <Text style={styles.title}>Profile</Text>

      <View style={styles.card}>
        {user ? (
          <>
            <Text style={styles.label}>👤 Name</Text>
            <Text style={styles.value}>{user.name}</Text>

            <Text style={styles.label}>📧 Email</Text>
            <Text style={styles.value}>{user.email}</Text>

           
          </>
        ) : (
          <>
            <Text style={styles.guest}>You are in Guest Mode 🕊️</Text>

            <TouchableOpacity
              style={styles.loginButton}
              onPress={() => navigation.navigate("Login")}
            >
              <Text style={styles.loginText}>Login to personalize</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.guestButton}
              onPress={() => navigation.navigate("Dashboard")}
            >
              <Text style={styles.guestButtonText}>Continue as Guest</Text>
            </TouchableOpacity>
          </>
        )}
      </View>

      {/* Safety Tip Section */}
      <TouchableOpacity style={styles.tipButton} onPress={handleShowTip}>
        <Ionicons name="bulb" size={20} color="#fff" />
        <Text style={styles.tipText}>Show Safety Tip</Text>
      </TouchableOpacity>

      {tip ? (
        <View style={styles.tipBox}>
          <Text style={styles.tipContent}>{tip}</Text>
        </View>
      ) : null}

      {/* Quote Section */}
      <View style={styles.quoteBox}>
        <Text style={styles.quoteText}>{quote}</Text>
      </View>

      {/* Settings and Logout */}
      <View style={styles.actions}>
        {user && (
          <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
            <Ionicons name="log-out" size={18} color="#fff" />
            <Text style={styles.logoutText}>Logout</Text>
          </TouchableOpacity>
        )}

        <TouchableOpacity
          style={styles.settingsButton}
          onPress={() => navigation.navigate("AIAdvisor")}
        >
          <Ionicons name="bulb-outline" size={18} color="#0077B6" />
          <Text style={styles.settingsText}>Go to AI Advisor</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: "#EAF6FF",
    alignItems: "center",
    paddingVertical: 50,
    paddingHorizontal: 20,
  },
  title: { fontSize: 28, fontWeight: "bold", color: "#0077B6", marginBottom: 20 },
  card: {
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 20,
    width: "100%",
    marginBottom: 25,
    elevation: 5,
  },
  label: { fontSize: 15, color: "#0077B6", fontWeight: "600", marginTop: 10 },
  value: { fontSize: 16, color: "#333", marginTop: 4 },
  guest: { fontSize: 16, color: "#555", textAlign: "center", marginBottom: 15 },
  loginButton: {
    backgroundColor: "#0077B6",
    padding: 12,
    borderRadius: 8,
    alignItems: "center",
    marginBottom: 10,
  },
  loginText: { color: "#fff", fontWeight: "600" },
  guestButton: {
    backgroundColor: "#00B4D8",
    padding: 12,
    borderRadius: 8,
    alignItems: "center",
  },
  guestButtonText: { color: "#fff", fontWeight: "600" },
  tipButton: {
    flexDirection: "row",
    backgroundColor: "#0077B6",
    padding: 12,
    borderRadius: 8,
    alignItems: "center",
    marginBottom: 10,
  },
  tipText: { color: "#fff", fontWeight: "bold", marginLeft: 8 },
  tipBox: {
    backgroundColor: "#fff",
    borderLeftWidth: 4,
    borderLeftColor: "#0077B6",
    padding: 15,
    borderRadius: 8,
    width: "100%",
    marginBottom: 20,
  },
  tipContent: { color: "#333", fontSize: 15, lineHeight: 22 },
  quoteBox: {
    backgroundColor: "#fff",
    padding: 15,
    borderRadius: 8,
    borderColor: "#0077B6",
    borderWidth: 1,
    width: "100%",
    marginBottom: 30,
  },
  quoteText: {
    color: "#0077B6",
    fontSize: 15,
    fontStyle: "italic",
    textAlign: "center",
  },
  actions: { flexDirection: "column", alignItems: "center" },
  logoutButton: {
    flexDirection: "row",
    backgroundColor: "#FF3B30",
    padding: 10,
    borderRadius: 8,
    alignItems: "center",
    marginBottom: 10,
  },
  logoutText: { color: "#fff", marginLeft: 8, fontWeight: "600" },
  settingsButton: {
    flexDirection: "row",
    alignItems: "center",
    padding: 10,
  },
  settingsText: { color: "#0077B6", marginLeft: 6, fontWeight: "600" },
});
