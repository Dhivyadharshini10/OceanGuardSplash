import React, { useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";

const sampleHazards = [
  {
    id: "1",
    type: "Flood",
    severity: "High",
    description: "Heavy flooding near the river.",
    location: { latitude: 12.9716, longitude: 77.5946 },
    address: "Bangalore, Karnataka, India",
    timestamp: "2025-10-14T10:00:00Z",
  },
  {
    id: "2",
    type: "Oil Spill",
    severity: "Medium",
    description: "Oil spill near port area.",
    location: { latitude: 12.2958, longitude: 76.6394 },
    address: "Mysore, Karnataka, India",
    timestamp: "2025-10-14T09:00:00Z",
  },
  {
    id: "3",
    type: "Sewage Leak",
    severity: "Low",
    description: "Sewage leak near main street.",
    location: { latitude: 12.9141, longitude: 74.8560 },
    address: "Mangalore, Karnataka, India",
    timestamp: "2025-10-14T08:30:00Z",
  },
];

export default function AlertCenterScreen({ navigation }) {
  const [selectedHazard, setSelectedHazard] = useState(null);

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Alert Center</Text>

      <ScrollView contentContainerStyle={styles.scrollContainer}>
        {sampleHazards.map((hazard) => (
          <TouchableOpacity
            key={hazard.id}
            style={styles.card}
            onPress={() => navigation.navigate("LiveMap", { hazards: [hazard] })}
          >
            <Text style={styles.type}>{hazard.type}</Text>
            <Text style={styles.severity}>Severity: {hazard.severity}</Text>
            <Text numberOfLines={1} style={styles.desc}>
              {hazard.description}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* Back Button */}
      <TouchableOpacity
        style={styles.backButton}
        onPress={() => navigation.navigate("Dashboard")}
      >
        <Ionicons name="arrow-back" size={20} color="#fff" />
        <Text style={styles.backText}>Back to Dashboard</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#EAF6FF",
    paddingTop: 80, // slightly down
    paddingHorizontal: 20,
  },
  header: { fontSize: 28, fontWeight: "bold", color: "#0077B6", marginBottom: 20, textAlign: "center" },
  scrollContainer: { paddingBottom: 20 },
  card: {
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 15,
    marginBottom: 15,
    elevation: 3,
  },
  type: { fontSize: 18, fontWeight: "bold", color: "#0077B6" },
  severity: { fontSize: 14, fontWeight: "600", marginTop: 5 },
  desc: { fontSize: 14, color: "#333", marginTop: 5 },
  backButton: {
    flexDirection: "row",
    backgroundColor: "#0077B6",
    padding: 15,
    borderRadius: 10,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 30,
  },
  backText: { color: "#fff", fontWeight: "600", marginLeft: 8, fontSize: 16 },
});
