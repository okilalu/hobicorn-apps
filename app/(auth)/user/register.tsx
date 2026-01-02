import CustomTextInput from "@/components/CustomTextInput";
import { Eye, EyeSlash } from "@/components/icons";
import { ThemedView } from "@/components/themed-view";
import { RegisterSchema, registerSchema } from "@/src/features/auth/authSchema";
import { useAuth } from "@/src/features/auth/useAuthHooks";
import { zodResolver } from "@hookform/resolvers/zod";
import { router } from "expo-router";
import React, { useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { Pressable, Text, View } from "react-native";

export default function Register() {
  const { registerUser } = useAuth();
  const [show, setShow] = useState(false);

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterSchema>({
    resolver: zodResolver(registerSchema),
    defaultValues: { email: "", password: "", role: "" },
  });
  const onSubmit = async (values: RegisterSchema) => {
    console.log("FORM VALUES:", values);
    const res = await registerUser(values);
    if (res?.success && res.data) router.replace("/(auth)/user/login");
  };

  return (
    <ThemedView className="flex-1">
      <View className="flex-1 bg-[#e9ecf5] pt-20 px-4">
        <Text className="text-blue-600 text-4xl font-bold text-center mb-10">
          HobiCon
        </Text>
        <View className="bg-white border border-gray-200 rounded-[35px] pb-10 mt-10">
          <View className="items-center mt-8 mb-6">
            <Text className="text-2xl font-semibold text-gray-800">
              Welcome Back
            </Text>
            <Text className="text-gray-400 mt-1">Sign in to continue</Text>
          </View>
          <View className="gap-5">
            <Controller
              name="email"
              control={control}
              render={({ field: { value, onChange } }) => (
                <View className="px-6">
                  <Text className="text-gray-600 font-medium mb-2">Email</Text>
                  <CustomTextInput
                    value={value}
                    onChangeText={onChange}
                    placeholder="johndoe@gmail.com"
                    placeholderTextColor="#9ca3af"
                    className="bg-gray-100 rounded-xl px-4 py-4 text-gray-800"
                    errorMessage={errors.email?.message}
                  />
                </View>
              )}
            />

            <Controller
              name="password"
              control={control}
              render={({ field: { value, onChange } }) => (
                <View className="px-6">
                  <Text className="text-gray-600 font-medium mb-2">
                    Password
                  </Text>
                  <View className="relative">
                    <CustomTextInput
                      value={value}
                      placeholder="Password"
                      placeholderTextColor="#9ca3af"
                      onChangeText={onChange}
                      secureTextEntry={!show}
                      className="bg-gray-100 rounded-xl px-4 py-4 pr-12 text-gray-800"
                      errorMessage={errors.password?.message}
                    />
                    <Pressable
                      onPress={() => setShow(!show)}
                      hitSlop={10}
                      className="absolute right-4 top-1/2 -translate-y-1/2"
                    >
                      {show ? (
                        <EyeSlash size={20} color="#6b7280" />
                      ) : (
                        <Eye size={20} color="#6b7280" />
                      )}
                    </Pressable>
                  </View>
                </View>
              )}
            />
            <Controller
              name="role"
              control={control}
              render={({ field: { value, onChange } }) => (
                <View className="px-6">
                  <Text className="text-gray-600 font-medium mb-2">Role</Text>
                  <CustomTextInput
                    value={value}
                    onChangeText={onChange}
                    placeholder="johndoe@gmail.com"
                    placeholderTextColor="#9ca3af"
                    className="bg-gray-100 rounded-xl px-4 py-4 text-gray-800"
                    errorMessage={errors.email?.message}
                  />
                </View>
              )}
            />
          </View>

          <Pressable
            onPress={handleSubmit(onSubmit)}
            className="bg-blue-600 mx-6 mt-8 py-4 rounded-full items-center active:opacity-90"
          >
            <Text className="text-white font-semibold text-base">Register</Text>
          </Pressable>

          <View className="flex-row items-center px-6 my-6">
            <View className="flex-1 h-[1px] bg-gray-200" />
            <Text className="mx-3 text-gray-400 text-sm">Or continue as</Text>
            <View className="flex-1 h-[1px] bg-gray-200" />
          </View>

          <Pressable
            onPress={() => router.back()}
            className="bg-blue-600 mx-6 mt-8 py-4 rounded-full items-center active:opacity-90"
          >
            <Text className="text-white font-semibold text-base">Back</Text>
          </Pressable>
        </View>
      </View>
    </ThemedView>
  );
}
