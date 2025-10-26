import React, { useState, useEffect, useRef } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Image,
  Alert,
  Animated,
  ScrollView,
  ActivityIndicator,
} from "react-native";
import * as Location from "expo-location";
import { Ionicons } from "@expo/vector-icons";

// ✅ Use your LAN IP (from ipconfig)
const API_URL = "http://10.151.128.137:5000/api/send-sos-alert";

export default function DashboardScreen({ navigation }) {
  const [sending, setSending] = useState(false);
  const scale = useRef(new Animated.Value(1)).current;
  const scrollRef = useRef(null);

  // Pulse Animation for SOS button
  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(scale, {
          toValue: 1.2,
          duration: 800,
          useNativeDriver: true,
        }),
        Animated.timing(scale, {
          toValue: 1,
          duration: 800,
          useNativeDriver: true,
        }),
      ])
    ).start();
  }, []);

  const handleSOS = async () => {
    try {
      setSending(true);

      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== "granted") {
        Alert.alert("Permission Denied", "Location access is required to send SOS.");
        setSending(false);
        return;
      }

      const location = await Location.getCurrentPositionAsync({
        accuracy: Location.Accuracy.Highest,
      });
      const { latitude, longitude } = location.coords;

      const response = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "SOS",
          timestamp: new Date().toISOString(),
          location: { latitude, longitude },
          userId: "user123", // Replace with actual user ID
        }),
      });

      const data = await response.json().catch(() => ({}));

      if (response.ok) {
        Alert.alert("🚨 SOS Sent", data.message || "Authorities have received your location.");
      } else {
        Alert.alert("❌ Failed", data.message || "Could not send alert.");
      }
    } catch (error) {
      console.error(error);
      Alert.alert("⚠️ Error", "Unable to reach the server. Check your network or backend IP.");
    } finally {
      setSending(false);
    }
  };

  const scrollToSOS = () => {
    if (scrollRef.current) scrollRef.current.scrollTo({ y: 0, animated: true });
  };

  return (
    <View style={styles.container}>
      <ScrollView ref={scrollRef} contentContainerStyle={styles.scrollContent}>
        {/* Header */}
        <View style={styles.header}>
          <Image
            source={{
              uri: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a2/Water_icon.svg/1024px-Water_icon.svg.png",
            }}
            style={styles.logo}
          />
          <Text style={styles.title}>AquaAlert</Text>
          <Text style={styles.subtitle}>Your Safety Companion</Text>
        </View>

        {/* SOS Button */}
        <Animated.View style={[styles.sosWrapper, { transform: [{ scale }] }]}>
          <TouchableOpacity
            style={[styles.sosButton, sending && { opacity: 0.6 }]}
            onPress={handleSOS}
            disabled={sending}
          >
            {sending ? (
              <ActivityIndicator size="large" color="#fff" />
            ) : (
              <Text style={styles.sosText}>SOS</Text>
            )}
          </TouchableOpacity>
        </Animated.View>
      </ScrollView>

      {/* Bottom Navigation */}
      <View style={styles.navBar}>
        {/* SOS */}
        <TouchableOpacity style={styles.navItem} onPress={scrollToSOS}>
          <Ionicons name="alert-circle" size={28} color="#FF3B30" />
          <Text style={[styles.navLabel, { color: "#FF3B30" }]}>SOS</Text>
        </TouchableOpacity>

        {/* Report */}
        <TouchableOpacity
          style={styles.navItem}
          onPress={() => navigation.navigate("ReportHazard")}
        >
          <Ionicons name="create" size={24} color="#007bff" />
          <Text style={[styles.navLabel, { color: "#007bff" }]}>Report</Text>
        </TouchableOpacity>

        {/* Map */}
        <TouchableOpacity
          style={styles.navItem}
          onPress={() => navigation.navigate("LiveMap")}
        >
          <Ionicons name="map" size={24} color="#444" />
          <Text style={styles.navLabel}>Map</Text>
        </TouchableOpacity>

        {/* Feed */}
        <TouchableOpacity
          style={styles.navItem}
          onPress={() => navigation.navigate("SocialFeed")}
        >
          <Ionicons name="newspaper" size={24} color="#444" />
          <Text style={styles.navLabel}>Feed</Text>
        </TouchableOpacity>

        {/* AI Advisor */}
        <TouchableOpacity
          style={styles.navItem}
          onPress={() => navigation.navigate("AIAdvisor")}
        >
          <Ionicons name="chatbox-ellipses" size={24} color="#444" />
          <Text style={styles.navLabel}>AI</Text>
        </TouchableOpacity>

        {/* Profile */}
        <TouchableOpacity
          style={styles.navItem}
          onPress={() => navigation.navigate("Profile")}
        >
          <Ionicons name="person-circle" size={26} color="#444" />
          <Text style={styles.navLabel}>Profile</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#EAF6FF" },
  scrollContent: { alignItems: "center", paddingBottom: 150 },
  header: { marginTop: 80, alignItems: "center" },
  logo: { width: 70, height: 70 },
  title: { fontSize: 28, fontWeight: "bold", color: "#1E3A8A", marginTop: 10 },
  subtitle: { fontSize: 14, color: "#555", marginTop: 5 },
  sosWrapper: { marginTop: 80 },
  sosButton: {
    backgroundColor: "#FF3B30",
    width: 220,
    height: 220,
    borderRadius: 110,
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#FF3B30",
    shadowOpacity: 0.6,
    shadowOffset: { width: 0, height: 8 },
    shadowRadius: 15,
    elevation: 10,
  },
  sosText: { color: "#fff", fontSize: 42, fontWeight: "bold" },
  navBar: {
    position: "absolute",
    bottom: 0,
    width: "100%",
    height: 90,
    backgroundColor: "#fff",
    flexDirection: "row",
    justifyContent: "space-around",
    alignItems: "center",
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    elevation: 15,
  },
  navItem: { alignItems: "center" },
  navLabel: { fontSize: 12, color: "#444", marginTop: 4 },
});
