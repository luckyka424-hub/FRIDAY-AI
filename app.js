import { useState } from "react";
import { StyleSheet, Text, TextInput, View, TouchableOpacity, ScrollView } from "react-native";
import axios from "axios";

export default function App() {
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState([
    { sender: "bot", text: "नमस्ते! मैं FRIDAY हूँ, आपकी AI Assistant। पूछिए, मैं कैसे मदद करूँ?" }
  ]);

  const sendMessage = async () => {
    if (!input.trim()) return;

    const userMsg = { sender: "user", text: input };
    setMessages((prev) => [...prev, userMsg]);

    const temp = input;
    setInput("");

    try {
      const res = await axios.post("https://api-inference.huggingface.co/models/Qwen/Qwen2.5-7B-Instruct", {
        inputs: temp,
      }, {
        headers: {
          Authorization: "Bearer hf_xxx_your_api_key"
        }
      });

      const botReply = res.data[0]?.generated_text || "मुझे समझ नहीं आया, कृपया दोबारा पूछें।";

      setMessages((prev) => [...prev, { sender: "bot", text: botReply }]);

    } catch (error) {
      setMessages((prev) => [...prev, { sender: "bot", text: "Server से कनेक्शन में समस्या है।" }]);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>FRIDAY AI</Text>

      <ScrollView style={styles.chatBox}>
        {messages.map((msg, index) => (
          <View
            key={index}
            style={[
              styles.message,
              msg.sender === "user" ? styles.userMsg : styles.botMsg
            ]}
          >
            <Text style={styles.msgText}>{msg.text}</Text>
          </View>
        ))}
      </ScrollView>

      <View style={styles.inputBox}>
        <TextInput
          style={styles.input}
          placeholder="अपना मैसेज लिखें..."
          value={input}
          onChangeText={setInput}
        />
        <TouchableOpacity style={styles.sendBtn} onPress={sendMessage}>
          <Text style={{ color: "white", fontWeight: "bold" }}>SEND</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, paddingTop: 50, backgroundColor: "#000" },
  title: { fontSize: 26, color: "white", textAlign: "center", marginBottom: 10, fontWeight: "bold" },
  chatBox: { flex: 1, paddingHorizontal: 10 },
  message: { padding: 10, marginVertical: 5, borderRadius: 10, maxWidth: "80%" },
  userMsg: { backgroundColor: "#1E90FF", alignSelf: "flex-end" },
  botMsg: { backgroundColor: "#333", alignSelf: "flex-start" },
  msgText: { color: "white" },
  inputBox: { flexDirection: "row", padding: 10, backgroundColor: "#111" },
  input: { backgroundColor: "#222", color: "white", flex: 1, borderRadius: 10, paddingHorizontal: 10 },
  sendBtn: { backgroundColor: "#1E90FF", padding: 12, borderRadius: 10, marginLeft: 5 }
});
