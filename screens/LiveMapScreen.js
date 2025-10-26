import React, { useState, useCallback } from "react";
import {
  View,
  Text,
  StyleSheet,
  ActivityIndicator,
  Alert,
  Modal,
  TouchableOpacity,
  ScrollView,
} from "react-native";
import MapView, { Marker } from "react-native-maps";
import { Ionicons } from "@expo/vector-icons";
import { useFocusEffect } from "@react-navigation/native";

const API_URL = "http://10.151.128.137:5000/api/get-hazards";

export default function HazardMapScreen({ route }) {
  const [hazards, setHazards] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedHazard, setSelectedHazard] = useState(null);
  const [region] = useState({
    latitude: 11.0168,
    longitude: 76.9558,
    latitudeDelta: 0.5,
    longitudeDelta: 0.5,
  });

  // Fetch hazards from API
  const fetchHazards = async () => {
    try {
      setLoading(true);
      const response = await fetch(API_URL);
      const data = await response.json();
      if (response.ok && Array.isArray(data)) {
        setHazards(data);
      } else {
        Alert.alert("Error", "Failed to fetch hazard reports.");
      }
    } catch (err) {
      console.error(err);
      Alert.alert("Error", "Unable to load map data.");
    } finally {
      setLoading(false);
    }
  };

  // Fetch hazards when screen comes into focus
  useFocusEffect(
    useCallback(() => {
      fetchHazards();
    }, [])
  );

  // Add newly submitted hazard if passed from route params
  React.useEffect(() => {
    if (route.params?.newHazard) {
      setHazards((prev) => [...prev, route.params.newHazard]);
    }
  }, [route.params?.newHazard]);

  if (loading) {
    return (
      <View style={styles.loaderContainer}>
        <ActivityIndicator size="large" color="#0077B6" />
        <Text>Loading hazard map...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <MapView
        style={styles.map}
        initialRegion={region}
        showsUserLocation={true}
        showsMyLocationButton={true}
      >
        {hazards.map((hazard) => {
          let coords;
          try {
            coords =
              typeof hazard.location === "string"
                ? JSON.parse(hazard.location)
                : hazard.location;
            if (!coords || !coords.latitude || !coords.longitude) return null;
          } catch {
            return null;
          }

          return (
            <Marker
              key={hazard._id || hazard.id}
              coordinate={{
                latitude: coords.latitude,
                longitude: coords.longitude,
              }}
              pinColor={
                hazard.severity === "Critical"
                  ? "#D50000"
                  : hazard.severity === "High"
                  ? "#FF5722"
                  : hazard.severity === "Medium"
                  ? "#FFC107"
                  : "#4CAF50"
              }
              onPress={() => setSelectedHazard({ ...hazard, coords })}
            />
          );
        })}
      </MapView>

      {/* Manual Refresh Button */}
      <TouchableOpacity style={styles.refreshButton} onPress={fetchHazards}>
        <Ionicons name="refresh" size={28} color="#fff" />
      </TouchableOpacity>

      {/* Modal for hazard details */}
      <Modal
        visible={selectedHazard !== null}
        transparent={true}
        animationType="slide"
      >
        <View style={styles.modalBackground}>
          <View style={styles.modalContainer}>
            <ScrollView>
              <Text style={styles.title}>{selectedHazard?.hazardType}</Text>
              <Text style={styles.desc}>{selectedHazard?.description}</Text>
              <Text style={styles.severity}>
                Severity: {selectedHazard?.severity}
              </Text>
              <Text>User: {selectedHazard?.userId}</Text>
              <Text>
                Time:{" "}
                {selectedHazard?.timestamp
                  ? new Date(selectedHazard.timestamp).toLocaleString()
                  : "N/A"}
              </Text>
              <Text style={styles.address}>
                {selectedHazard?.address
                  ? selectedHazard.address
                  : `Lat: ${selectedHazard?.coords?.latitude}, Lng: ${selectedHazard?.coords?.longitude}`}
              </Text>

              <TouchableOpacity
                style={styles.closeButton}
                onPress={() => setSelectedHazard(null)}
              >
                <Text style={styles.closeButtonText}>Close</Text>
              </TouchableOpacity>
            </ScrollView>
          </View>
        </View>
      </Modal>

      <View style={styles.legend}>
        <Ionicons name="map" size={20} color="#0077B6" />
        <Text style={styles.legendText}>Hazard Reports Map</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  map: { flex: 1 },
  loaderContainer: { flex: 1, justifyContent: "center", alignItems: "center" },
  modalBackground: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)",
    justifyContent: "center",
    alignItems: "center",
  },
  modalContainer: {
    width: "90%",
    maxHeight: "80%",
    backgroundColor: "#fff",
    borderRadius: 10,
    padding: 16,
    elevation: 5,
  },
  title: { fontWeight: "bold", fontSize: 18, marginBottom: 8, color: "#0077B6" },
  desc: { fontSize: 14, color: "#333", marginBottom: 4 },
  severity: { fontSize: 14, color: "#D32F2F", marginBottom: 4 },
  address: { fontSize: 13, color: "#555", marginTop: 2, marginBottom: 10 },
  closeButton: {
    backgroundColor: "#0077B6",
    paddingVertical: 10,
    borderRadius: 8,
    marginTop: 10,
    alignItems: "center",
  },
  closeButtonText: { color: "#fff", fontWeight: "bold", fontSize: 16 },
  legend: {
    position: "absolute",
    top: 40,
    left: 20,
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "rgba(255,255,255,0.9)",
    padding: 8,
    borderRadius: 10,
    elevation: 4,
  },
  legendText: { marginLeft: 6, fontSize: 14, fontWeight: "600", color: "#0077B6" },
  refreshButton: {
    position: "absolute",
    top: 40,
    right: 20,
    backgroundColor: "#0077B6",
    padding: 10,
    borderRadius: 50,
    elevation: 5,
  },
});
