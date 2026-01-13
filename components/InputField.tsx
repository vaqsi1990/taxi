import {
    Image,
    Keyboard,
    KeyboardAvoidingView,
    Platform,
    StyleSheet,
    Text,
    TextInput,
    TouchableWithoutFeedback,
    View,
} from "react-native";

import { InputFieldProps } from "@/types/type";

const InputField = ({
  label,
  icon,
  secureTextEntry = false,
  labelStyle,
  containerStyle,
  inputStyle,
  iconStyle,
  className,
  ...props
}: InputFieldProps) => {
  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
        <View style={styles.wrapper}>
          <Text style={[styles.label, labelStyle]}>{label}</Text>
          <View style={[styles.container, containerStyle]}>
            {icon && (
              <Image source={icon} style={[styles.icon, iconStyle]} />
            )}
            <TextInput
              style={[styles.input, inputStyle]}
              secureTextEntry={secureTextEntry}
              {...props}
            />
          </View>
        </View>
      </TouchableWithoutFeedback>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  wrapper: {
    marginVertical: 8,
    width: "100%",
  },
  label: {
    fontSize: 18,
    fontFamily: "Jakarta-SemiBold",
    marginBottom: 12,
    color: "#000",
  },
  container: {
    flexDirection: "row",
    justifyContent: "flex-start",
    alignItems: "center",
    backgroundColor: "#F5F5F5",
    borderRadius: 9999,
    borderWidth: 1,
    borderColor: "#F5F5F5",
  },
  icon: {
    width: 24,
    height: 24,
    marginLeft: 16,
  },
  input: {
    borderRadius: 9999,
    padding: 16,
    fontFamily: "Jakarta-SemiBold",
    fontSize: 15,
    flex: 1,
    textAlign: "left",
    color: "#000",
  },
  iconStyle: {
    width: 24,
    height: 24,
    marginLeft: 16,
  },
});

export default InputField;