import * as Google from "expo-auth-session/providers/google";
import { router } from "expo-router";
import * as WebBrowser from "expo-web-browser";
import React, { useEffect, useState } from "react";
import { Alert, Image, StyleSheet, Text, View } from "react-native";

import CustomButton from "@/components/CustomButton";
import { icons } from "@/constants";
import { handleGoogleSignInResult } from "@/lib/auth";

// Complete the auth session
WebBrowser.maybeCompleteAuthSession();

const GOOGLE_WEB_CLIENT_ID =
  process.env.EXPO_PUBLIC_GOOGLE_WEB_CLIENT_ID ??
  "919419332208-dfi46s6274te84eh23vl32j13t24it31.apps.googleusercontent.com";

const OAuth = () => {
  const [isLoading, setIsLoading] = useState(false);

  const [request, response, promptAsync] = Google.useAuthRequest({
    iosClientId: process.env.EXPO_PUBLIC_GOOGLE_IOS_CLIENT_ID || "",
    androidClientId: process.env.EXPO_PUBLIC_GOOGLE_ANDROID_CLIENT_ID || "",
    webClientId: GOOGLE_WEB_CLIENT_ID,
  });

  useEffect(() => {
    if (response?.type === "success") {
      handleGoogleSignIn(response.params.id_token);
    } else if (response?.type === "error") {
      Alert.alert("Error", "Google sign-in failed");
      setIsLoading(false);
    }
  }, [response]);

  const handleGoogleSignIn = async (idToken: string) => {
    try {
      const result = await handleGoogleSignInResult(idToken);

      if (!result.success) {
        Alert.alert("Error", result.message);
        return;
      }

      router.replace("/(root)/(tabs)/home");
    } catch (e: any) {
      Alert.alert("Error", e.message);
    } finally {
      setIsLoading(false);
    }
  };

  const handleGoogleSignInPress = async () => {
    setIsLoading(true);
    try {
      await promptAsync();
    } catch (error: any) {
      Alert.alert("Error", error.message);
      setIsLoading(false);
    }
  };
  

  return (
    <View style={styles.container}>
      <View style={styles.dividerContainer}>
        <View style={styles.dividerLine} />
        <Text style={styles.dividerText}>Or</Text>
        <View style={styles.dividerLine} />
      </View>

      <CustomButton
        title={isLoading ? "Signing in..." : "Log In with Google"}
        IconLeft={() => (
          <Image
            source={icons.google}
            resizeMode="contain"
            style={styles.googleIcon}
          />
        )}
        bgVariant="outline"
        textVariant="primary"
        onPress={handleGoogleSignInPress}
        disabled={isLoading}
        style={styles.button}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: "100%",
  },
  dividerContainer: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    marginTop: 16,
    gap: 12,
  },
  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: "#E5E7EB",
  },
  dividerText: {
    fontSize: 18,
    color: "#6B7280",
    fontFamily: "Jakarta-Regular",
  },
  button: {
    marginTop: 20,
    width: "100%",
    shadowOpacity: 0,
    elevation: 0,
  },
  googleIcon: {
    width: 20,
    height: 20,
    marginRight: 8,
  },
});

export default OAuth;