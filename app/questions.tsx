import AsyncStorage from "@react-native-async-storage/async-storage";
import { useRouter } from "expo-router";
import React, { useEffect, useState } from "react";
import {
  Alert,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { supabase } from "../lib/supabase";

export default function QuestionsScreen() {
  const [currentQuestion, setCurrentQuestion] = useState("Loading question...");
  const [newQuestion, setNewQuestion] = useState("");
  const [targetMember, setTargetMember] = useState("");
  const [userName, setUserName] = useState("");
  const [questionExists, setQuestionExists] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const loadUser = async () => {
      const name = await AsyncStorage.getItem("@userName");
      if (name) setUserName(name);
    };

    const fetchLatestQuestion = async () => {
      const familyCode = await AsyncStorage.getItem("@familyCode");
      if (!familyCode) return;

      const { data, error } = await supabase
        .from("questions")
        .select("text, asked_by, target_member, created_at")
        .eq("family_code", familyCode)
        .order("created_at", { ascending: false })
        .limit(1);

      if (error) {
        console.error("Error fetching question:", error.message);
        return;
      }

      if (data && data.length > 0) {
        const { text, asked_by, target_member, created_at } = data[0];
        setCurrentQuestion(`${text}\n\nAsked by: ${asked_by}\nThis week’s spotlight: ${target_member}`);
        setTargetMember(target_member);
        setQuestionExists(true);
      } else {
        setCurrentQuestion("No question yet. Be the first to ask one!");
        setTargetMember("");
        setQuestionExists(false);
      }
    };

    loadUser();
    fetchLatestQuestion();
  }, []);

  const handleNewQuestion = async () => {
    if (!newQuestion.trim()) return;

    const familyCode = await AsyncStorage.getItem("@familyCode");
    const userName = await AsyncStorage.getItem("@userName");
    if (!familyCode || !userName) return;

    // Check if a question already exists this week
    const { data: recent } = await supabase
      .from("questions")
      .select("created_at")
      .eq("family_code", familyCode)
      .order("created_at", { ascending: false })
      .limit(1);

    const lastAsked = recent?.[0]?.created_at;
    const oneWeekAgo = new Date();
    oneWeekAgo.setDate(oneWeekAgo.getDate() - 7);

    if (lastAsked && new Date(lastAsked) > oneWeekAgo) {
      Alert.alert("Wait!", "A question has already been asked this week.");
      return;
    }

    // Get all family members
    const { data: members, error: memberError } = await supabase
      .from("family_members")
      .select("name")
      .eq("family_code", familyCode);

    if (memberError || !members || members.length === 0) {
      console.error("Error fetching members:", memberError?.message);
      return;
    }

    // Pick a random member
    const randomIndex = Math.floor(Math.random() * members.length);
    const target = members[randomIndex].name;

    // Insert question
    const { error } = await supabase
      .from("questions")
      .insert({
        text: newQuestion.trim(),
        family_code: familyCode,
        asked_by: userName,
        target_member: target,
      });

    if (error) {
      console.error("Error saving question:", error.message);
    } else {
      setCurrentQuestion(`${newQuestion.trim()}\n\nAsked by: ${userName}\nThis week’s spotlight: ${target}`);
      setTargetMember(target);
      setQuestionExists(true);
      setNewQuestion("");
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>🧠 This Week’s Question</Text>
      <Text style={styles.questionText}>{currentQuestion}</Text>

      {!questionExists && userName && (
        <>
          <TextInput
            style={styles.input}
            placeholder="Type this week's question..."
            value={newQuestion}
            onChangeText={setNewQuestion}
            placeholderTextColor="#888"
          />
          <TouchableOpacity
            style={[styles.button, styles.buttonOrange]}
            onPress={handleNewQuestion}
          >
            <Text style={styles.buttonText}>Ask This Question</Text>
          </TouchableOpacity>
        </>
      )}

      <TouchableOpacity
        style={[styles.button, styles.buttonAqua]}
        onPress={() =>
          router.push({
            pathname: "/answer",
            params: { refresh: "true" },
          })
        }
      >
        <Text style={styles.buttonText}>Answer This Question</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.buttonAlt]}
        onPress={() => router.push("/")}
      >
        <Text style={styles.buttonText}>← Back Home</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FAF1E8",
    alignItems: "center",
    justifyContent: "center",
    padding: 20,
  },
  title: {
    fontSize: 26,
    fontWeight: "800",
    color: "#FF6B00",
    marginBottom: 20,
    textAlign: "center",
  },
  questionText: {
    fontSize: 18,
    fontWeight: "600",
    color: "#333",
    marginBottom: 30,
    textAlign: "center",
    paddingHorizontal: 10,
  },
  input: {
    width: "100%",
    backgroundColor: "#fff",
    padding: 12,
    borderRadius: 20,
    fontSize: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: "#ddd",
  },
  button: {
    paddingVertical: 16,
    paddingHorizontal: 28,
    borderRadius: 20,
    marginVertical: 10,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 6,
    elevation: 5,
    width: "100%",
    alignItems: "center",
  },
  buttonAqua: { backgroundColor: "#00C2FF" },
  buttonOrange: { backgroundColor: "#FF6B00" },
  buttonAlt: {
    backgroundColor: "#999",
    paddingVertical: 14,
    paddingHorizontal: 24,
    borderRadius: 18,
    marginTop: 40,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 6,
    elevation: 5,
  },
  buttonText: {
    fontSize: 18,
    color: "#FAF1E8",
    fontWeight: "600",
    textAlign: "center",
  },
});