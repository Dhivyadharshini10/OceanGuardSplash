import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";

export default function MenuScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Aqua Alert</Text>

      <TouchableOpacity style={styles.button} onPress={() => navigation.navigate("Guest")}>
        <Text style={styles.buttonText}>CONTINUE AS GUEST</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.button} onPress={() => navigation.navigate("Admin")}>
        <Text style={styles.buttonText}>ADMIN LOGIN</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex:1, justifyContent:"center", alignItems:"center" },
  title: { fontSize:32, fontWeight:"bold", marginBottom:40 },
  button: { backgroundColor:"#3798b1", padding:15, borderRadius:10, marginVertical:10, width:"60%", alignItems:"center" },
  buttonText: { color:"#fff", fontSize:18, fontWeight:"bold" }
});
