import { Redirect } from "expo-router";
import { StyleSheet } from "react-native";

export default function Home() {
  return <Redirect href="/(auth)/welcome" />
}

