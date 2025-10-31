import { useRouter } from "expo-router";
import React from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

const families = [
  { id: "1", name: "The Reddys" },
  { id: "2", name: "The Smiths" },
];

export default function FamiliesPage() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>👪 Your Families</Text>

      {families.map((family) => (
        <TouchableOpacity
          key={family.id}
          style={styles.familyButton}
          // ///// Use router.push() instead of Link
          onPress={() => router.push(`/family/${family.id}` as any)}
        >
          <Text style={styles.familyText}>{family.name}</Text>
        </TouchableOpacity>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: "##faf1e8ff" },
  heading: { fontSize: 24, fontWeight: "700", marginBottom: 20, color: "#FF6B00" },
  familyButton: {
    backgroundColor: "#00C2FF",
    padding: 16,
    borderRadius: 20,
    marginVertical: 8,
    alignItems: "center",
  },
  familyText: { color: "##faf1e8ff", fontSize: 18, fontWeight: "600" },
});
