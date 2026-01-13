import { router } from "expo-router";
import React, { useState } from "react";
import {
  Alert,
  Image,
  Keyboard,
  ScrollView,
  StyleSheet,
  Text,
  TouchableWithoutFeedback,
  View
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import CustomButton from "@/components/CustomButton";
import InputField from "@/components/InputField";
import { icons, images } from "@/constants";
import { signInWithEmail } from "@/lib/auth";

const SignIn = () => {
  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const [isLoading, setIsLoading] = useState(false);

  const validateForm = () => {
    if (!form.email.trim()) {
      Alert.alert("Error", "Please enter your email");
      return false;
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(form.email)) {
      Alert.alert("Error", "Please enter a valid email address");
      return false;
    }
    if (!form.password.trim()) {
      Alert.alert("Error", "Please enter your password");
      return false;
    }
    return true;
  };

  const handleSignIn = async () => {
    if (!validateForm()) {
      return;
    }

    setIsLoading(true);
    Keyboard.dismiss();

    try {
      const result = await signInWithEmail(form.email, form.password);

      if (result.success) {
        router.replace("/(root)/(tabs)/home");
      } else {
        Alert.alert("Error", result.message);
      }
    } catch (error: any) {
      Alert.alert("Error", error.message || "Failed to sign in");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
        <ScrollView
          style={styles.container}
          contentContainerStyle={styles.contentContainer}
          keyboardShouldPersistTaps="handled"
        >
          <View style={styles.imageContainer}>
            <Image source={images.signUpCar} style={styles.image} />
            <Text style={styles.titleText}>Welcome 👋</Text>
          </View>

          <View style={styles.form}>
            <InputField
              label="Email"
              placeholder="Enter email"
              icon={icons.email}
              keyboardType="email-address"
              autoCapitalize="none"
              textContentType="emailAddress"
              value={form.email}
              onChangeText={(value: string) =>
                setForm({ ...form, email: value })
              }
            />

            <InputField
              label="Password"
              placeholder="Enter password"
              icon={icons.lock}
              secureTextEntry
              textContentType="password"
              autoCapitalize="none"
              value={form.password}
              onChangeText={(value: string) =>
                setForm({ ...form, password: value })
              }
            />

            <View style={styles.buttonContainer}>
              <CustomButton
                title={isLoading ? "Signing in..." : "Sign In"}
                onPress={handleSignIn}
                disabled={isLoading}
                bgVariant="primary"
              />
            </View>

            <View style={styles.footer}>
              <Text style={styles.footerText}>
                Don't have an account?{" "}
                <Text
                  style={styles.linkText}
                  onPress={() => router.push("/(auth)/sign-up")}
                >
                  Sign Up
                </Text>
              </Text>
            </View>
          </View>
        </ScrollView>
      </TouchableWithoutFeedback>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#fff",
  },
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },
  contentContainer: {
    flexGrow: 1,
  },
  imageContainer: {
    position: "relative",
    width: "100%",
    height: 250,
  },
  image: {
    width: "100%",
    height: 250,
    resizeMode: "cover",
  },
  titleText: {
    fontSize: 24,
    color: "#000",
    fontFamily: "Jakarta-SemiBold",
    position: "absolute",
    bottom: 20,
    left: 20,
    zIndex: 1,
  },
  form: {
    padding: 20,
  },
  buttonContainer: {
    marginTop: 24,
    marginBottom: 16,
  },
  footer: {
    marginTop: 16,
    alignItems: "center",
  },
  footerText: {
    fontSize: 16,
    color: "#666",
    fontFamily: "Jakarta-Regular",
    textAlign: "center",
  },
  linkText: {
    color: "#0286FF",
    fontFamily: "Jakarta-SemiBold",
  },
});

export default SignIn;