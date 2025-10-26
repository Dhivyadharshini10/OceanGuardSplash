import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  ActivityIndicator,
  TouchableOpacity,
  Linking,
  TextInput,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";

export default function SocialFeedScreen({ navigation }) {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [keyword, setKeyword] = useState("flood");
  const [searching, setSearching] = useState(false);

  const fetchPosts = async (searchKeyword) => {
    try {
      setSearching(true);
      const response = await fetch(
        `http://10.151.128.137:5000/api/get-posts/${encodeURIComponent(searchKeyword)}`
      );
      const data = await response.json();
      setPosts(data);
    } catch (error) {
      console.error("Error fetching posts:", error);
      setPosts([]);
    } finally {
      setLoading(false);
      setSearching(false);
    }
  };

  useEffect(() => {
    fetchPosts(keyword);
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Community Hazard Feed</Text>

      {/* Search Bar */}
      <View style={{ flexDirection: "row", marginBottom: 15 }}>
        <TextInput
          style={{
            flex: 1,
            backgroundColor: "#fff",
            borderRadius: 8,
            paddingHorizontal: 10,
            height: 40,
            borderColor: "#0077B6",
            borderWidth: 1,
          }}
          placeholder="Enter keyword (e.g., flood, tsunami)"
          value={keyword}
          onChangeText={setKeyword}
        />
        <TouchableOpacity
          onPress={() => fetchPosts(keyword)}
          style={{
            marginLeft: 10,
            backgroundColor: "#0077B6",
            paddingHorizontal: 15,
            borderRadius: 8,
            justifyContent: "center",
          }}
        >
          <Text style={{ color: "#fff", fontWeight: "600" }}>Search</Text>
        </TouchableOpacity>
      </View>

      {loading ? (
        <ActivityIndicator size="large" color="#0077B6" style={{ marginTop: 50 }} />
      ) : posts.length === 0 ? (
        <Text style={styles.noData}>No posts available.</Text>
      ) : (
        <ScrollView contentContainerStyle={styles.scrollContainer}>
          {posts.map((post) => (
            <View key={post.id} style={styles.postCard}>
              <Text style={styles.user}>@{post.user}</Text>
              <Text style={styles.content}>{post.title || post.content}</Text>
              <Text style={styles.timestamp}>
                {new Date(post.timestamp).toLocaleString()}
              </Text>
              <Text
                style={styles.mapLink}
                onPress={() => Linking.openURL(post.url)}
              >
                🌐 View on Reddit
              </Text>
            </View>
          ))}
        </ScrollView>
      )}

      {searching && <ActivityIndicator size="small" color="#0077B6" style={{ marginTop: 10 }} />}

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
  container: { flex: 1, backgroundColor: "#EAF6FF", paddingTop: 60, paddingHorizontal: 20 },
  header: { fontSize: 28, fontWeight: "bold", color: "#0077B6", marginBottom: 20, textAlign: "center" },
  scrollContainer: { paddingBottom: 20 },
  postCard: { backgroundColor: "#fff", borderRadius: 12, padding: 15, marginBottom: 15, elevation: 3 },
  user: { fontWeight: "bold", fontSize: 16, color: "#0077B6" },
  content: { marginTop: 5, fontSize: 14, color: "#333" },
  timestamp: { fontSize: 12, color: "#777", marginTop: 8 },
  mapLink: { color: "#0077B6", marginTop: 8, fontWeight: "600" },
  backButton: { flexDirection: "row", backgroundColor: "#0077B6", padding: 15, borderRadius: 10, justifyContent: "center", alignItems: "center", marginTop: 10, marginBottom: 30 },
  backText: { color: "#fff", fontWeight: "600", marginLeft: 8, fontSize: 16 },
  noData: { textAlign: "center", marginTop: 50, color: "#555", fontSize: 16 },
});
