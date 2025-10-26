import React, { useState, useRef, useEffect } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  ImageBackground,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function AIAssistantScreen() {
  const [messages, setMessages] = useState([
    { text: "Hi! I’m AquaAlert AI 🤖. What problem are you facing today?", sender: "ai" },
  ]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef(null);

  const suggestionButtons = [
    "Flood Tips",
    "Earthquake Advice",
    "Storm Guidance",
    "Tsunami Safety",
    "Heat Safety",
    "Fun Fact",
  ];

  const handleSend = (text = null) => {
    const messageText = String(text ?? input.trim()); // ensure string
    if (!messageText) return;

    const userMessage = { text: messageText, sender: "user" };
    setMessages((prev) => [...prev, userMessage]);
    setInput("");

    setIsTyping(true);
    setTimeout(() => {
      const aiMessage = {
        text: String(getAIResponse(messageText.toLowerCase())), // ensure string
        sender: "ai",
      };
      setMessages((prev) => [...prev, aiMessage]);
      setIsTyping(false);
    }, 700);
  };

  useEffect(() => {
    if (scrollRef.current) scrollRef.current.scrollToEnd({ animated: true });
  }, [messages, isTyping]);

  const getAIResponse = (text) => {
    if (text.includes("hi") || text.includes("hello"))
      return "Hello! 👋 How are you feeling today?";
    if (text.includes("flood")) return "🌊 Stay calm! Move to higher ground and avoid flooded roads. Turn around, don’t drown! 🚫💧";
    if (text.includes("earthquake")) return "🏠 Drop, cover, and hold on during the quake! Afterwards, move safely outdoors. You got this 💪";
    if (text.includes("tsunami")) return "🌊 If near the coast and you feel strong shaking, run inland to higher ground immediately! 🏃‍♂️";
    if (text.includes("storm") || text.includes("cyclone")) return "🌪️ Close windows, unplug electronics, stay calm indoors. Maybe tell a fun story while waiting! 📖";
    if (text.includes("heat") || text.includes("hot")) return "☀️ Drink water, stay shaded, and wear light clothes. Even superheroes take breaks! 🦸‍♀️🥤";
    if (text.includes("cold") || text.includes("snow")) return "❄️ Layer up and stay cozy! Warm socks are underrated heroes 🧦🔥";
    if (text.includes("fire")) return "🔥 Get low and go! Smoke rises, so keep safe and call for help 🚒";
    if (text.includes("fun") || text.includes("bored")) return "😄 Safety first, but fun too! Did you know dolphins sleep with one eye open? 🐬";
    if (text.includes("tips"))
      return "💡 You can ask me about floods, earthquakes, storms, tsunamis, heat, fire safety, or fun facts!";
    
    return "🤖 I’m still learning. Can you tell me more about your situation?";
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <KeyboardAvoidingView
        style={styles.container}
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        keyboardVerticalOffset={Platform.OS === "ios" ? 100 : 0}
      >
        {/* Background Image */}
        <ImageBackground
          source={{ uri: "https://img.freepik.com/free-vector/graident-ai-robot-vectorart_78370-4114.jpg?semt=ais_hybrid&w=740&q=80" }}
          style={styles.backgroundImage}
          imageStyle={{ opacity: 0.1 }}
          resizeMode="contain"
        >
          {/* Header lower on screen */}
          <View style={styles.headerContainer}>
            <Text style={styles.header}>AquaAlert Safety AI 🤖</Text>
          </View>

          {/* Chat */}
          <ScrollView
            style={styles.chatContainer}
            ref={scrollRef}
            contentContainerStyle={{ paddingBottom: 100 }}
          >
            {messages.map((msg, index) => (
              <View
                key={index}
                style={[
                  styles.messageWrapper,
                  msg.sender === "user"
                    ? { justifyContent: "flex-end" } // user right
                    : { justifyContent: "flex-start" }, // AI left
                ]}
              >
                <View
                  style={[
                    styles.messageBubble,
                    msg.sender === "user"
                      ? { backgroundColor: "#073a67ff" } // user bubble color
                      : { backgroundColor: "#ffffffff" }, // AI bubble color
                  ]}
                >
                  <Text
                    style={[
                      styles.messageText,
                      msg.sender === "user" ? { color: "#fff" } : { color: "#000" },
                    ]}
                  >
                    {String(msg.text)}
                  </Text>
                </View>
              </View>
            ))}

            {/* Typing Indicator */}
           {isTyping && (
  <View style={[styles.messageWrapper, { justifyContent: "flex-start" }]}>
    <View style={[styles.messageBubble, styles.aiBubble]}>
      <Text style={styles.messageText}>...</Text>
    </View>
  </View>
)}
 
          </ScrollView>

          {/* Quick Suggestion Buttons */}
          <View style={styles.suggestionContainer}>
            {suggestionButtons.map((btn, idx) => (
              <TouchableOpacity
                key={idx}
                style={styles.suggestionButton}
                onPress={() => handleSend(btn)}
              >
                <Text style={styles.suggestionText}>{btn}</Text>
              </TouchableOpacity>
            ))}
          </View>

          {/* Input */}
          <View style={styles.inputContainer}>
            <TextInput
              style={styles.input}
              value={input}
              placeholder="Type your message..."
              onChangeText={setInput}
              returnKeyType="send"
              onSubmitEditing={(e) => handleSend(e.nativeEvent.text)}
            />
            <TouchableOpacity style={styles.sendButton} onPress={() => handleSend(input)}>
              <Text style={styles.sendText}>Send</Text>
            </TouchableOpacity>
          </View>
        </ImageBackground>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#EAF6FF",
  },
  container: {
    flex: 1,
    paddingHorizontal: 15,
  },
  backgroundImage: {
    flex: 1,
    width: "100%",
    height: "100%",
  },
  headerContainer: {
    alignItems: "center",
    marginBottom: 11,
    marginTop: 10,
  },
  header: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#0077B6",
    textAlign: "center",
  },
  chatContainer: {
    flex: 1,
    marginVertical: 5,
  },
  messageWrapper: {
    flexDirection: "row",
    marginVertical: 5,
  },
  messageBubble: {
    borderRadius: 15,
    padding: 12,
    maxWidth: "75%",
  },
  userBubble: {
    backgroundColor: "#0077B6",
    alignSelf: "flex-end",
  },
  aiBubble: {
    backgroundColor: "#fff",
    borderWidth: 1,
    borderColor: "#0077B6",
    alignSelf: "flex-start",
  },
  messageText: {
    fontSize: 16,
    color: "#000",
  },
  suggestionContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "center",
    marginVertical: 5,
  },
  suggestionButton: {
    backgroundColor: "#0077B6",
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 20,
    margin: 3,
  },
  suggestionText: {
    color: "#fff",
    fontSize: 12,
  },
  inputContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 10,
  },
  input: {
    flex: 1,
    backgroundColor: "#fff",
    borderRadius: 8,
    paddingHorizontal: 10,
    height: 42,
  },
  sendButton: {
    backgroundColor: "#0077B6",
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 8,
    marginLeft: 8,
  },
  sendText: {
    color: "#fff",
    fontWeight: "bold",
  },
});
