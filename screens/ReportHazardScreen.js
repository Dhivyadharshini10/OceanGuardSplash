import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  ScrollView,
  ActivityIndicator,
  Image,
} from "react-native";
import * as Location from "expo-location";
import * as ImagePicker from "expo-image-picker";
import { Ionicons } from "@expo/vector-icons";

const API_URL = "http://10.151.128.137:5000/api/report-hazard"; // Your backend endpoint

export default function ReportHazardScreen({ navigation }) {
  const [hazardType, setHazardType] = useState("");
  const [severity, setSeverity] = useState("");
  const [description, setDescription] = useState("");
  const [image, setImage] = useState(null);
  const [location, setLocation] = useState(null);
  const [address, setAddress] = useState(""); // ← human-readable
  const [loading, setLoading] = useState(false);

  // 📍 Fetch location and human-readable address
  useEffect(() => {
    (async () => {
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== "granted") {
        Alert.alert("Permission denied", "Location access is required.");
        return;
      }

      const loc = await Location.getCurrentPositionAsync({});
      const coords = {
        latitude: loc.coords.latitude,
        longitude: loc.coords.longitude,
      };
      setLocation(coords);

      try {
        const geocode = await Location.reverseGeocodeAsync(coords);
        if (geocode.length > 0) {
          const addr = geocode[0];
          const formatted = `${addr.name || ""} ${addr.street || ""}, ${addr.city || ""}, ${addr.region || ""}, ${addr.postalCode || ""}, ${addr.country || ""}`;
          setAddress(formatted);
        }
      } catch (err) {
        console.warn("Reverse geocode failed", err);
        setAddress("Unable to fetch address");
      }
    })();
  }, []);

  // 🖼️ Pick image from device
  const pickImage = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      quality: 0.7,
    });

    if (!result.canceled && result.assets.length > 0) {
      const pickedImage = result.assets[0];
      const uri = pickedImage.uri.startsWith("file://") ? pickedImage.uri : "file://" + pickedImage.uri;

      setImage({
        uri,
        name: pickedImage.fileName || uri.split("/").pop(),
        type: pickedImage.type ? `${pickedImage.type}/jpeg` : "image/jpeg",
      });
    }
  };

  // 🚨 Submit handler
  const handleSubmit = async () => {
    if (!hazardType || !severity || !description.trim() || !location) {
      Alert.alert("❌ Please fill all required fields.");
      return;
    }

    setLoading(true);

    try {
      const formData = new FormData();
      formData.append("userId", "user123");
      formData.append("hazardType", hazardType);
      formData.append("severity", severity);
      formData.append("description", description);
      formData.append("timestamp", new Date().toISOString());
      formData.append("location", JSON.stringify(location));
      formData.append("address", address); // ← send human-readable address

      if (image) {
        formData.append("image", image);
      }

      const response = await fetch(API_URL, {
        method: "POST",
        headers: {
          "Content-Type": "multipart/form-data",
        },
        body: formData,
      });

      const data = await response.json().catch(() => ({}));

      if (response.ok) {
        Alert.alert("✅ Report Submitted", "Authorities have received your report!");
        setHazardType("");
        setSeverity("");
        setDescription("");
        setImage(null);
      } else {
        Alert.alert("❌ Error", data.message || "Unable to submit hazard report.");
      }
    } catch (err) {
      console.error(err);
      Alert.alert("⚠️ Error", "Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.scrollContainer} showsVerticalScrollIndicator={false}>
      <Text style={styles.header}>Report a Hazard</Text>
      <Text style={styles.subHeader}>Help us keep the waters safe — share hazard details below 🌊</Text>

      {/* Hazard Type Input */}
      <Text style={styles.label}>Hazard Type *</Text>
      <TextInput
        style={styles.input}
        placeholder="e.g. Flood, Oil Spill, Sewage Leak"
        value={hazardType}
        onChangeText={setHazardType}
      />

      {/* Severity Level Buttons */}
      <Text style={styles.label}>Severity Level *</Text>
      <View style={styles.severityRow}>
        {["Low", "Medium", "High", "Critical"].map((level) => (
          <TouchableOpacity
            key={level}
            style={[
              styles.severityBtn,
              severity === level && styles.selectedSeverity,
              level === "Low" && { backgroundColor: "#4CAF50" },
              level === "Medium" && { backgroundColor: "#FFC107" },
              level === "High" && { backgroundColor: "#FF5722" },
              level === "Critical" && { backgroundColor: "#D50000" },
            ]}
            onPress={() => setSeverity(level)}
          >
            <Text style={styles.severityText}>{level}</Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Description Input */}
      <Text style={styles.label}>Description *</Text>
      <TextInput
        style={[styles.input, { height: 120 }]}
        placeholder="Describe what you observed..."
        multiline
        textAlignVertical="top"
        value={description}
        onChangeText={setDescription}
      />

      {/* Image Picker */}
      <Text style={styles.label}>Attach Image (optional)</Text>
      <TouchableOpacity style={styles.imageButton} onPress={pickImage}>
        <Text style={styles.imageButtonText}>Choose Image</Text>
      </TouchableOpacity>
      {image && <Image source={{ uri: image.uri }} style={styles.previewImage} />}

      {/* Location Box */}
      <View style={styles.locationBox}>
        <Ionicons name="location" size={22} color="#0077B6" />
        <Text style={styles.locationText}>
          {address || "Fetching current location..."}
        </Text>
      </View>

      {/* Submit Button */}
      <TouchableOpacity style={[styles.button, loading && { opacity: 0.6 }]} onPress={handleSubmit} disabled={loading}>
        {loading ? <ActivityIndicator color="#fff" /> : <Text style={styles.buttonText}>Submit Report</Text>}
      </TouchableOpacity>

      {/* Back to Dashboard */}
      <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
        <Ionicons name="arrow-back" size={18} color="#0077B6" />
        <Text style={styles.backText}>Back to Dashboard</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scrollContainer: { flexGrow: 1, padding: 20, backgroundColor: "#EAF6FF" },
  header: { fontSize: 28, fontWeight: "bold", color: "#0077B6", marginTop: 40, textAlign: "center" },
  subHeader: { fontSize: 15, color: "#555", marginBottom: 25, textAlign: "center" },
  label: { fontSize: 16, color: "#1E3A8A", marginBottom: 6, marginTop: 12, fontWeight: "600" },
  input: { backgroundColor: "#fff", borderRadius: 10, padding: 12, fontSize: 15, elevation: 2 },
  severityRow: { flexDirection: "row", justifyContent: "space-between", marginTop: 8 },
  severityBtn: { flex: 1, marginHorizontal: 3, paddingVertical: 10, borderRadius: 8, alignItems: "center" },
  selectedSeverity: { borderWidth: 2, borderColor: "#000" },
  severityText: { color: "#fff", fontWeight: "bold" },
  imageButton: { backgroundColor: "#0077B6", padding: 12, borderRadius: 10, alignItems: "center", marginTop: 10 },
  imageButtonText: { color: "#fff", fontWeight: "600" },
  previewImage: { width: "100%", height: 200, marginTop: 10, borderRadius: 10 },
  locationBox: { flexDirection: "row", alignItems: "center", backgroundColor: "#D6EEFF", padding: 12, borderRadius: 10, marginTop: 20 },
  locationText: { marginLeft: 8, color: "#333", fontSize: 14 },
  button: { backgroundColor: "#0077B6", paddingVertical: 15, borderRadius: 12, marginTop: 30, alignItems: "center", elevation: 3 },
  buttonText: { color: "#fff", fontSize: 18, fontWeight: "600" },
  backButton: { flexDirection: "row", justifyContent: "center", alignItems: "center", marginTop: 20 },
  backText: { color: "#0077B6", fontSize: 15, marginLeft: 5 },
});
