import AsyncStorage from "@react-native-async-storage/async-storage";
import { useRouter } from "expo-router";
import React, { useEffect, useState } from "react";
import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function Home() {
  const [name, setName] = useState<string | null>(null);
  const router = useRouter();

  useEffect(() => {
    const loadName = async () => {
      const storedName = await AsyncStorage.getItem("@userName");
      if (!storedName) router.replace("/login"); // send back to login if none
      else setName(storedName);
    };
    loadName();
  }, []);

  if (!name) return null;

  return (
    
    <View style={styles.container}>
<Image
  source={require("../../assets/images/family.png")}
  style={styles.image}
/>
      <Text style={styles.heading}>WELCOME {name}!</Text>

      <TouchableOpacity
        style={styles.button}
        onPress={() => router.push("/answer")}
      >
        <Text style={styles.buttonText}>FAMILY CHAT</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.button, { backgroundColor: "#00C2FF" }]}
        onPress={() => router.push("/questions")}
      >
        <Text style={styles.buttonText}>WEEKLY QUESTION</Text>
      </TouchableOpacity>
      </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center", backgroundColor: "#fff1e3ff", padding: 20 },
  heading: { fontSize: 25, fontWeight: "800", color: "#FF6B00", textAlign: "center"},
  button: { backgroundColor: "#FF6B00", paddingVertical: 30, paddingHorizontal: 30, borderRadius: 30, marginVertical: 5, width:250},
  buttonText: { color: "#fff", fontSize: 20, fontWeight: "700", alignSelf:'center'},
  image:{
    borderRadius: 30,
    width: 250,
    height: 250,
    marginBottom:30
  }
});
