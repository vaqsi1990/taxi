import CustomButton from "@/components/CustomButton";
import InputField from "@/components/InputField";
import OAuth from "@/components/Oath";
import { icons, images } from "@/constants";
import { signUpWithEmail, type UserRole } from "@/lib/auth";
import { router } from "expo-router";
import React, { useState } from "react";
import {
  Alert,
  Image,
  Keyboard,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TouchableWithoutFeedback,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const SignUp = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
  });

  const [role, setRole] = useState<UserRole>("passenger");
  const [isLoading, setIsLoading] = useState(false);

  const validateForm = () => {
    if (!form.name.trim()) {
      Alert.alert("Error", "Please enter your name");
      return false;
    }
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
    if (form.password.length < 6) {
      Alert.alert("Error", "Password must be at least 6 characters");
      return false;
    }
    return true;
  };

  const handleSignUp = async () => {
    if (!validateForm()) {
      return;
    }

    setIsLoading(true);
    Keyboard.dismiss();

    try {
      const result = await signUpWithEmail(
        form.email,
        form.password,
        form.name,
        role
      );

      if (result.success) {
        Alert.alert("Success", "Account created successfully!", [
          {
            text: "OK",
            onPress: () => router.replace("/(auth)/sign-in"),
          },
        ]);
      } else {
        Alert.alert("Error", result.message);
      }
    } catch (error: any) {
      Alert.alert("Error", error.message || "Failed to create account");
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
            <Text style={styles.titleText}>Create Your Account</Text>
          </View>

          <View style={styles.form}>
            <InputField
              label="Name"
              placeholder="Enter name"
              icon={icons.person}
              value={form.name}
              onChangeText={(value: string) =>
                setForm({ ...form, name: value })
              }
              autoCapitalize="words"
            />

            <InputField
              label="Email"
              placeholder="Enter email"
              icon={icons.email}
              value={form.email}
              onChangeText={(value: string) =>
                setForm({ ...form, email: value })
              }
              keyboardType="email-address"
              autoCapitalize="none"
              textContentType="emailAddress"
            />

            <InputField
              label="Password"
              placeholder="Enter password"
              icon={icons.lock}
              value={form.password}
              onChangeText={(value: string) =>
                setForm({ ...form, password: value })
              }
              secureTextEntry
              textContentType="password"
              autoCapitalize="none"
            />

            <View style={styles.roleContainer}>
              <Text style={styles.roleLabel}>I want to register as:</Text>
              <View style={styles.roleButtons}>
                <Pressable
                  style={[
                    styles.roleButton,
                    role === "passenger" && styles.roleButtonActive,
                  ]}
                  onPress={() => setRole("passenger")}
                >
                  <Text
                    style={[
                      styles.roleButtonText,
                      role === "passenger" && styles.roleButtonTextActive,
                    ]}
                  >
                    Passenger
                  </Text>
                </Pressable>
                <Pressable
                  style={[
                    styles.roleButton,
                    role === "driver" && styles.roleButtonActive,
                  ]}
                  onPress={() => setRole("driver")}
                >
                  <Text
                    style={[
                      styles.roleButtonText,
                      role === "driver" && styles.roleButtonTextActive,
                    ]}
                  >
                    Driver
                  </Text>
                </Pressable>
              </View>
            </View>

            <View style={styles.buttonContainer}>
              <CustomButton
                title={isLoading ? "Creating Account..." : "Sign Up"}
                onPress={handleSignUp}
                disabled={isLoading}
                bgVariant="primary"
              />
            </View>

            <OAuth />

            <View style={styles.footer}>
              <Text style={styles.footerText}>
                Already have an account?{" "}
                <Text
                  style={styles.linkText}
                  onPress={() => router.push("/(auth)/sign-in")}
                >
                  Sign In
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
    fontSize: 14,
    color: "#666",
    fontFamily: "Jakarta-Regular",
  },
  linkText: {
    color: "#0286FF",
    fontFamily: "Jakarta-SemiBold",
  },
  roleContainer: {
    marginTop: 20,
    marginBottom: 8,
  },
  roleLabel: {
    fontSize: 16,
    color: "#000",
    fontFamily: "Jakarta-SemiBold",
    marginBottom: 12,
  },
  roleButtons: {
    flexDirection: "row",
    gap: 12,
  },
  roleButton: {
    flex: 1,
    paddingVertical: 14,
    paddingHorizontal: 20,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: "#E5E7EB",
    backgroundColor: "#F9FAFB",
    alignItems: "center",
    justifyContent: "center",
  },
  roleButtonActive: {
    borderColor: "#0286FF",
    backgroundColor: "#E6F3FF",
  },
  roleButtonText: {
    fontSize: 16,
    color: "#6B7280",
    fontFamily: "Jakarta-SemiBold",
  },
  roleButtonTextActive: {
    color: "#0286FF",
  },
});

export default SignUp;