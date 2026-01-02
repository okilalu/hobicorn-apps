import CustomTextInput from "@/components/CustomTextInput";
import { ArrowLeft } from "@/components/icons";
import { ThemedView } from "@/components/themed-view";
import { router } from "expo-router";
import React, { useState } from "react";
import { Alert, Pressable, Text, View } from "react-native";

export default function Register() {
  const [name, setName] = useState("");
  const [ttl, setTtl] = useState("");
  const [address, setAddress] = useState("");
  const [elementary, setElementary] = useState("");
  const [gent, setGent] = useState("");
  const [kelas, setKelas] = useState("");
  const [schoolName, setSchoolName] = useState("");
  const [schoolAddress, setSchoolAddress] = useState("");

  const handleBack = async () => {
    router.back();
  };

  const handleRegister = async () => {
    if (
      !name ||
      !ttl ||
      !address ||
      !elementary ||
      !gent ||
      !kelas ||
      !schoolName ||
      !schoolAddress
    ) {
      Alert.alert("Lengkapi semu field");
      return;
    }
    try {
      const payload = {
        name,
        ttl,
        address,
        gent,
        kelas,
        schoolAddress,
        schoolName,
      };
      handleBack();
      console.log(payload);

      setName("");
      setTtl("");
      setAddress("");
      setElementary("");
      setGent("");
      setKelas("");
      setSchoolName("");
      setSchoolAddress("");
    } catch (error) {
      console.log(error);
    }
  };
  return (
    <ThemedView className="flex-1">
      <View className="flex-1 pt-16 px-4">
        <View className="flex-row items-center justify-between pb-6">
          <Pressable onPress={() => router.back()}>
            <ArrowLeft color="#0f0f0f" />
          </Pressable>

          <Text className="font-inter-semibold text-lg">Register</Text>

          <View className="w-6" />
        </View>
        <Text className="my-2 font-inter-semibold">Individual Register</Text>
        <View className="gap-3">
          <CustomTextInput
            placeholder="Name"
            value={name}
            onChangeText={setName}
          />
          <CustomTextInput
            placeholder="Tempat, Tanggal Lahir"
            value={ttl}
            onChangeText={setTtl}
          />
          <CustomTextInput
            placeholder="Alamat"
            value={address}
            onChangeText={setAddress}
          />
          <CustomTextInput
            placeholder="Jenjang Pendidikan"
            value={elementary}
            onChangeText={setElementary}
          />
          <CustomTextInput
            placeholder="Jenis Kelamin"
            value={gent}
            onChangeText={setGent}
          />
          <CustomTextInput
            placeholder="Kelas"
            value={kelas}
            onChangeText={setKelas}
            keyboard="numeric"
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
        <View className="flex-1 items-center justify-end">
          <Pressable
            onPress={() => handleRegister()}
            className="mb-6 py-3 rounded-2xl w-72 bg-custom-light-green-2"
          >
            <Text className="text-center text-white font-inter-semibold text-sm">
              Register
            </Text>
          </Pressable>
        </View>
      </View>
    </ThemedView>
  );
}
