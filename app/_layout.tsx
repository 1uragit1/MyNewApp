import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import React from "react";
import { SafeAreaProvider } from "react-native-safe-area-context";
export const unstable_settings = {
  initialRouteName: "index",
};

export const screenOptions = {
  headerShown: false,
  title: "InTouch", // replaces "(tabs)" label
};


export default function RootLayout() {
  return (
    <SafeAreaProvider>
      <Stack>
        <Stack.Screen name="index" options={{ title: "Home" }} />
        <Stack.Screen name="families" options={{ title: "Families" }} />
        <Stack.Screen name="questions" options={{ title: "Questions" }} />
        <Stack.Screen name="answer" options={{ title: "Answer" }} />
        <Stack.Screen name="login" options={{ title: "Login" }} />
      </Stack>
      <StatusBar style="auto" />
    </SafeAreaProvider>
  );
}
