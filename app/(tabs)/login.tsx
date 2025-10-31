import AsyncStorage from "@react-native-async-storage/async-storage";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import { Pressable, StyleSheet, Text, TextInput, View } from "react-native";
import { supabase } from "../../lib/supabase";

export default function Login() {
  const [familyCode, setFamilyCode] = useState("");
  const [name, setName] = useState("");
  const router = useRouter();

const joinFamily = async () => {
  if (!familyCode.trim() || !name.trim()) return;

  await AsyncStorage.setItem("@familyCode", familyCode.trim());
  await AsyncStorage.setItem("@userName", name.trim());

  // Insert into Supabase
  await supabase
    .from("family_members")
    .insert({ name: name.trim(), family_code: familyCode.trim() });

  router.replace("/"); // go to Home
};

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Join a Family</Text>

      <TextInput
        style={styles.input}
        placeholder="Your Name"
        value={name}
        onChangeText={setName}
      />

      <TextInput
        style={styles.input}
        placeholder="Family Code"
        value={familyCode}
        onChangeText={setFamilyCode}
      />

      <Pressable style={styles.button} onPress={joinFamily}>
        <Text style={styles.buttonText}>Join</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center", padding: 20, backgroundColor: "#fff1e3ff" },
  heading: { fontSize: 24, fontWeight: "800", marginBottom: 20, color: "#FF6B00" },
  input: { width: "80%", backgroundColor: "##faf1e8ff", padding: 12, borderRadius: 20, marginVertical: 10, fontSize: 16 },
  button: { backgroundColor: "#FF6B00", padding: 14, borderRadius: 20, marginTop: 12, width: "80%", alignItems: "center" },
  buttonText: { color: "#fff", fontSize: 16, fontWeight: "600" },
});
