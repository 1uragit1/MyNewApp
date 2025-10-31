import { useLocalSearchParams } from "expo-router";
import { useEffect, useState } from "react";
import {
  FlatList,
  Image,
  SafeAreaView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { supabase } from "../../lib/supabase";

type FamilyMember = {
  name: string;
  avatar_url?: string;
};

export default function FamilyPage() {
  const { id } = useLocalSearchParams();
  const [familyMembers, setFamilyMembers] = useState<FamilyMember[]>([]);

  useEffect(() => {
    if (!id) return;

    const fetchFamily = async () => {
      const { data, error } = await supabase
        .from("users")
        .select("name, avatar_url")
        .eq("family_id", id);

      if (error) {
        console.error("Error fetching family:", error.message);
      } else {
        setFamilyMembers(data);
      }
    };

    fetchFamily();
  }, [id]);

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.heading}>Family Members</Text>

      {familyMembers.length === 0 ? (
        <Text style={styles.loading}>No members found.</Text>
      ) : (
        <FlatList
          data={familyMembers}
          keyExtractor={(item, index) => index.toString()}
          contentContainerStyle={{ paddingBottom: 20 }}
          renderItem={({ item }) => (
            <View style={styles.card}>
              {item.avatar_url ? (
                <Image source={{ uri: item.avatar_url }} style={styles.avatar} />
              ) : (
                <View style={styles.placeholderAvatar} />
              )}
              <Text style={styles.name}>{item.name}</Text>
            </View>
          )}
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff1e3ff",
    padding: 20,
  },
  heading: {
    fontSize: 26,
    fontWeight: "700",
    color: "#FF6B00",
    marginBottom: 20,
    textAlign: "center",
  },
  loading: {
    fontSize: 18,
    textAlign: "center",
    marginTop: 50,
    color: "#888",
  },
  card: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFD9B8",
    padding: 12,
    borderRadius: 16,
    marginVertical: 6,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  avatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
    marginRight: 12,
  },
  placeholderAvatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: "#ccc",
    marginRight: 12,
  },
  name: {
    fontSize: 18,
    color: "#5D3A00",
    fontWeight: "600",
  },
});