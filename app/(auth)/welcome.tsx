import { onboarding } from "@/constants";
import { router } from "expo-router";
import { useRef, useState } from "react";
import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import {
  SafeAreaView,
  useSafeAreaInsets,
} from "react-native-safe-area-context";
import Swiper from "react-native-swiper";
const Welcome = () => {
  const swiperRef = useRef<Swiper>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const insets = useSafeAreaInsets();

  return (
    <SafeAreaView style={styles.container}>
      <TouchableOpacity
        onPress={() => router.replace("/(auth)/sign-up")}
        style={[styles.skipButton, { top: insets.top + 10, right: 20 }]}
      >
        <Text style={styles.skipText}>Skip</Text>
      </TouchableOpacity>

      <Swiper
        ref={swiperRef}
        loop={false}
        dot={<View style={styles.dot} />}
        activeDot={<View style={styles.activeDot} />}
      >
        {onboarding.map((item) => (
          <View key={item.id} style={styles.slideContainer}>
            <Image
              source={item.image}
              style={styles.image}
              resizeMode="contain"
            />
            <View style={styles.titleContainer}>
              <Text style={styles.title}>{item.title}</Text>
            </View>
            <Text style={styles.description}>{item.description}</Text>
          </View>
        ))}
      </Swiper>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    backgroundColor: "#fff",
  },
  skipButton: {
    position: "absolute",
    padding: 10,
    zIndex: 10,
  },
  skipText: {
    fontSize: 16,
    color: "black",
    fontWeight: "medium",
  },
  dot: {
    width: 32,
    height: 4,
    marginHorizontal: 4,
    backgroundColor: "#E2E8F0",
    borderRadius: 2,
  },
  activeDot: {
    width: 32,
    height: 4,
    marginHorizontal: 4,
    backgroundColor: "#0286FF",
    borderRadius: 2,
  },
  slideContainer: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: 20,
  },
  image: {
    width: "100%",
    height: 300,
  },
  titleContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    width: "100%",
    marginTop: 40,
  },
  title: {
    color: "#000",
    fontSize: 30,
    fontWeight: "bold",
    marginHorizontal: 40,
    textAlign: "center",
  },
  description: {
    fontSize: 16,
    fontFamily: "Jakarta-SemiBold",
    textAlign: "center",
    color: "#858585",
    marginHorizontal: 40,
    marginTop: 12,
  },
});

export default Welcome;

