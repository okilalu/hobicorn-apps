import React from "react";
import { Text, TextInput, View } from "react-native";

interface CustomTextInputProps {
  value?: string;
  placeholder?: string;
  placeholderTextColor?: string;
  className?: string;
  onChangeText?: (text: string) => void;
  secureTextEntry?: boolean;
  keyboard?:
    | "default"
    | "email-address"
    | "numeric"
    | "phone-pad"
    | "decimal-pad"
    | "url";
  errorMessage?: string;
}

export default function CustomTextInput({
  value,
  placeholder,
  onChangeText,
  secureTextEntry,
  placeholderTextColor = "#9ca3af",
  className = "border border-gray-400 rounded-lg px-3",
  keyboard = "default",
  errorMessage,
}: CustomTextInputProps) {
  return (
    <View>
      <TextInput
        value={value}
        placeholder={placeholder}
        keyboardType={keyboard}
        onChangeText={onChangeText}
        placeholderTextColor={placeholderTextColor}
        className={className}
        secureTextEntry={secureTextEntry}
      />

      {errorMessage && (
        <Text className="text-red-400 font-inter text-xs"> {errorMessage}</Text>
      )}
    </View>
  );
}
