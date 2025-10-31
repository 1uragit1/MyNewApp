import AsyncStorage from "@react-native-async-storage/async-storage";
import { useLocalSearchParams } from "expo-router";
import React, { useEffect, useState } from "react";
import {
  FlatList,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { supabase } from "../lib/supabase";

type Message = {
  id: number;
  family_code: string;
  user_name: string;
  text: string;
  created_at: string;
};

export default function FamilyChat() {
  const [familyCode, setFamilyCode] = useState("");
  const [name, setName] = useState("");
  const [joined, setJoined] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [currentQuestion, setCurrentQuestion] = useState("Loading question...");
  const { refresh } = useLocalSearchParams();

  // Load saved family & name
  useEffect(() => {
    const loadData = async () => {
      const savedFamily = await AsyncStorage.getItem("@familyCode");
      const savedName = await AsyncStorage.getItem("@userName");
      if (savedFamily && savedName) {
        setFamilyCode(savedFamily);
        setName(savedName);
        setJoined(true);
        console.log("Loaded familyCode:", savedFamily);
      }
    };
    loadData();
  }, []);

  // Fetch latest question
  const fetchQuestion = async () => {
    if (!familyCode) return;

    const { data, error } = await supabase
      .from("questions")
      .select("text")
      .eq("family_code", familyCode)
      .order("created_at", { ascending: false })
      .limit(1);

    if (error) {
      console.error("Fetch question error:", error.message);
      return;
    }

    if (data && data.length > 0 && data[0].text) {
      setCurrentQuestion(data[0].text);
    } else {
      setCurrentQuestion("No question found.");
    }
  };

  // Fetch messages
  const fetchMessages = async () => {
    const { data, error } = await supabase
      .from("messages")
      .select("*")
      .eq("family_code", familyCode)
      .order("created_at", { ascending: true });

    if (error) console.error("Fetch messages error:", error.message);
    if (data) setMessages(data as Message[]);
  };

  // Main effect
  useEffect(() => {
    if (!joined || !familyCode) return;

    fetchMessages();
    fetchQuestion();

    const interval = setInterval(fetchQuestion, 5000);

    const subscription = supabase
      .channel("realtime-messages")
      .on(
        "postgres_changes",
        { event: "INSERT", schema: "public", table: "messages" },
        (payload: any) => {
          if (payload.new.family_code === familyCode) {
            setMessages((prev) => [...prev, payload.new as Message]);
          }
        }
      )
      .subscribe();

    return () => {
      clearInterval(interval);
      supabase.removeChannel(subscription);
    };
  }, [joined, familyCode]);

  // Manual refresh from param
useEffect(() => {
  if (refresh === "true") {
    fetchQuestion();
  }
}, [refresh]);

  const joinFamily = async () => {
    if (!familyCode.trim() || !name.trim()) return;
    await AsyncStorage.setItem("@familyCode", familyCode.trim());
    await AsyncStorage.setItem("@userName", name.trim());
    setJoined(true);
  };

  const sendMessage = async () => {
    if (!input.trim()) return;

    try {
      const { data, error } = await supabase
        .from("messages")
        .insert({
          family_code: familyCode,
          user_name: name,
          text: input.trim(),
        })
        .select();

      if (error) {
        console.error("Insert failed:", error.message);
        return;
      }

      setInput("");
    } catch (err) {
      console.error("Send failed:", err);
    }
  };

  // Join screen
  if (!joined) {
    return (
      <View style={styles.container}>
        {!name ? (
          <>
            <Text style={styles.heading}>Enter your name:</Text>
            <TextInput
              style={styles.input}
              placeholder="Your name"
              value={name}
              onChangeText={setName}
            />
          </>
        ) : (
          <>
            <Text style={styles.heading}>Enter Family Code:</Text>
            <TextInput
              style={styles.input}
              placeholder="Family Code"
              value={familyCode}
              onChangeText={setFamilyCode}
            />
          </>
        )}
        <Pressable style={styles.button} onPress={joinFamily}>
          <Text style={styles.buttonText}>Join Family</Text>
        </Pressable>
      </View>
    );
  }

  // Chat screen
  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <View style={styles.questionBubble}>
        <Text style={styles.questionText}>{currentQuestion}</Text>
      </View>

      <FlatList
        data={messages}
        keyExtractor={(item) => item.id.toString()}
        contentContainerStyle={{ paddingVertical: 10 }}
        renderItem={({ item }) => {
          const isMine = item.user_name === name;
          return (
            <View
              style={[
                styles.messageWrapper,
                isMine ? styles.messageWrapperRight : styles.messageWrapperLeft,
              ]}
            >
              {!isMine && <Text style={styles.messageUser}>{item.user_name}</Text>}
              <View
                style={[
                  styles.messageBubble,
                  isMine ? styles.myBubble : styles.otherBubble,
                ]}
              >
                <Text
                  style={[
                    styles.messageText,
                    isMine ? styles.myText : styles.otherText,
                  ]}
                >
                  {item.text}
                </Text>
              </View>
            </View>
          );
        }}
      />

      <View style={styles.inputRow}>
        <TextInput
          placeholder="Type your answer..."
          value={input}
          onChangeText={setInput}
          style={styles.input}
          placeholderTextColor="#888"
        />
        <Pressable onPress={sendMessage} style={styles.sendButton}>
          <Text style={styles.sendButtonText}>Send</Text>
        </Pressable>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 50,
    backgroundColor: "#fff1e3ff",
  },
  heading: {
    fontSize: 24,
    fontWeight: "800",
    color: "#FF6B00",
    marginBottom: 20,
    textAlign: "center",
  },
  input: {
    flex: 1,
    backgroundColor: "#FAF1E8",
    padding: 12,
    borderRadius: 20,
    fontSize: 16,
    marginRight: 8,
  },
  button: {
    backgroundColor: "#FF6B00",
    padding: 14,
    borderRadius: 20,
    alignItems: "center",
    marginTop: 12,
  },
  buttonText: { color: "#00C2FF", fontSize: 16, fontWeight: "600" },
  inputRow: {
    backgroundColor: "#fef5edff",
    flexDirection: "row",
    alignItems: "center",
    marginVertical: 10,
  },
  sendButton: {
    backgroundColor: "#00C2FF",
    borderRadius: 20,
    paddingVertical: 12,
    paddingHorizontal: 18,
  },
  sendButtonText: {
    color: "#fcf1e7ff",
    fontSize: 16,
    fontWeight: "600",
  },
  messageWrapper: { marginVertical: 6 },
  messageUser: {
    fontSize: 12,
    color: "#555",
    marginBottom: 2,
    marginLeft: 4,
  },
  messageBubble: {
    backgroundColor: "#FFD9B8",
    padding: 12,
    borderRadius: 16,
    maxWidth: "80%",
  },
  messageText: { fontSize: 16, color: "#5D3A00" },
  questionBubble: {
    backgroundColor: "#FF6B00",
    padding: 14,
    borderRadius: 20,
    marginBottom: 16,
    alignSelf: "center",
    width: "90%",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 4,
  },
  questionText: { color: "#fff", fontSize: 18, fontWeight: "700", textAlign: "center" },
  messageWrapperLeft: {
  alignItems: "flex-start",
  marginVertical: 6,
},
messageWrapperRight: {
  alignItems: "flex-end",
  marginVertical: 6,
},
myBubble: {
  backgroundColor: "#FF6B00",
  padding: 12,
  borderRadius: 16,
  maxWidth: "80%",
},
otherBubble: {
  backgroundColor: "#FFD9B8",
  padding: 12,
  borderRadius: 16,
  maxWidth: "80%",
},
myText: {
  fontSize: 16,
  color: "#fff",
},
otherText: {
  fontSize: 16,
  color: "#5D3A00",
},
});
