import { BottomTabBarProps } from "@react-navigation/bottom-tabs";
import { Tabs } from "expo-router";
import {
  Image,
  ImageSourcePropType,
  Platform,
  StyleSheet,
  Text,
  TouchableOpacity,
  View
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { icons } from "@/constants";

const TabIcon = ({
  source,
  focused,
}: {
  source: ImageSourcePropType;
  focused: boolean;
}) => (
  <View
    style={[
      styles.tabIconContainer,
      focused && styles.tabIconContainerFocused,
    ]}
  >
    <Image
      source={source}
      tintColor={focused ? "white" : "#9CA3AF"}
      resizeMode="contain"
      style={styles.tabIconImage}
    />
  </View>
);

const CustomTabBar = ({ state, descriptors, navigation }: BottomTabBarProps) => {
  const insets = useSafeAreaInsets();
  
  return (
    <View style={[styles.tabBarWrapper, { paddingBottom: insets.bottom }]}>
      <View style={styles.tabBar}>
        {state.routes.map((route, index) => {
          const { options } = descriptors[route.key];
          const isFocused = state.index === index;

          const onPress = () => {
            const event = navigation.emit({
              type: "tabPress",
              target: route.key,
              canPreventDefault: true,
            });

            if (!isFocused && !event.defaultPrevented) {
              navigation.navigate(route.name);
            }
          };

          let iconSource;
          let label = "";
          if (route.name === "home") {
            iconSource = icons.home;
            label = "Home";
          } else if (route.name === "rides") {
            iconSource = icons.list;
            label = "Rides";
          } else if (route.name === "chat") {
            iconSource = icons.chat;
            label = "Chat";
          } else if (route.name === "profile") {
            iconSource = icons.profile;
            label = "Profile";
          }

          return (
            <TouchableOpacity
              key={route.key}
              accessibilityRole="button"
              accessibilityState={isFocused ? { selected: true } : {}}
              accessibilityLabel={options.tabBarAccessibilityLabel}
              onPress={onPress}
              style={styles.tabItem}
            >
              <TabIcon source={iconSource} focused={isFocused} />
              <Text
                style={[
                  styles.labelText,
                  isFocused && styles.labelTextFocused,
                ]}
              >
                {label}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
};

export default function Layout() {
  return (
    <Tabs
      initialRouteName="home"
      tabBar={(props) => <CustomTabBar {...props} />}
      screenOptions={{
        tabBarActiveTintColor: "#0286FF",
        tabBarInactiveTintColor: "#9CA3AF",
        tabBarShowLabel: false,
        headerShown: false,
      }}
    >
      <Tabs.Screen
        name="home"
        options={{
          title: "Home",
          headerShown: false,
        }}
      />
      <Tabs.Screen
        name="rides"
        options={{
          title: "Rides",
          headerShown: false,
        }}
      />
      <Tabs.Screen
        name="chat"
        options={{
          title: "Chat",
          headerShown: false,
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: "Profile",
          headerShown: false,
        }}
      />
    </Tabs>
  );
}

const styles = StyleSheet.create({
  tabBarWrapper: {
    backgroundColor: "#ffffff",
    borderTopWidth: 1,
    borderTopColor: "#E5E7EB",
    elevation: 8,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    ...(Platform.OS === "android" && {
      paddingBottom: 0, // Will be set dynamically via insets
    }),
  },
  tabBar: {
    flexDirection: "row",
    minHeight: 70,
    paddingBottom: 8,
    paddingTop: 8,
    justifyContent: "space-around",
    alignItems: "center",
  },
  tabItem: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  tabIconContainer: {
    width: 40,
    height: 40,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "transparent",
    marginBottom: 4,
  },
  tabIconContainerFocused: {
    backgroundColor: "#0286FF",
  },
  tabIconImage: {
    width: 24,
    height: 24,
  },
  labelContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 2,
    gap: 4,
  },
  labelText: {
    fontSize: 12,
    fontFamily: "Jakarta-Medium",
    color: "#9CA3AF",
  },
  labelTextFocused: {
    color: "#0286FF",
  },
  arrowIcon: {
    width: 10,
    height: 10,
  },
  arrowIconFocused: {
    tintColor: "#0286FF",
  },
});