import CustomTextInput from "@/components/CustomTextInput";
import { ArrowLeft } from "@/components/icons";
import { ThemedView } from "@/components/themed-view";
import { router } from "expo-router";
import React, { useState } from "react";
import { Pressable, Text, View } from "react-native";

export default function GroupRegister() {
  const [name, setName] = useState("");
  const [groupSum, setGroupSum] = useState("");
  const [coach, setCoach] = useState("");
  const [elementary, setElementary] = useState("");
  const [schoolName, setSchoolName] = useState("");
  const [schoolAddress, setSchoolAddress] = useState("");
  return (
    <ThemedView className="flex-1">
      <View className="flex-1 pt-16 px-4 ">
        <View className="flex-row items-center justify-between pb-6">
          <Pressable onPress={() => router.back()}>
            <ArrowLeft color="#0f0f0f" />
          </Pressable>

          <Text className="font-inter-semibold text-lg">Group Register</Text>

          <View className="w-6" />
        </View>

        <Text className="my-2 font-inter-semibold">Group Register</Text>
        <View className="gap-3">
          <CustomTextInput
            placeholder="Name"
            value={name}
            onChangeText={setName}
          />
          <CustomTextInput
            placeholder="Jumlah Anggota"
            value={groupSum}
            onChangeText={setGroupSum}
          />
          <CustomTextInput
            placeholder="Nama Pembina"
            value={coach}
            onChangeText={setCoach}
          />
          <CustomTextInput
            placeholder="Jenjang Pendidikan"
            value={elementary}
            onChangeText={setElementary}
          />
        </View>
        <Text className="my-2 font-inter-semibold">School Information</Text>
        <View className="gap-3">
          <CustomTextInput
            placeholder="Asal Sekolah"
            value={schoolName}
            onChangeText={setSchoolName}
          />
          <CustomTextInput
            placeholder="Alamat Sekolah"
            value={schoolAddress}
            onChangeText={setSchoolAddress}
          />
        </View>
        <View className="flex-1 items-center justify-end mb-6">
          <Pressable className="bg-custom-light-green-2 w-72 py-3 rounded-2xl">
            <Text className="text-center text-white font-inter-semibold text-sm">
              Next
            </Text>
          </Pressable>
        </View>
      </View>
    </ThemedView>
  );
}
