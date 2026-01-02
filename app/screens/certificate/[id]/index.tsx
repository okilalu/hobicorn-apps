import { ArrowLeft } from "@/components/icons";
import { ThemedView } from "@/components/themed-view";
import { CertificatesCard } from "@/src/data/cardCert";
import { Image } from "expo-image";
import { router, useLocalSearchParams } from "expo-router";
import React from "react";
import { Pressable, Text, View } from "react-native";
const resultBadgeStyle = (result: string) => {
  const normalized = result.toLowerCase();

  if (normalized.includes("juara 1")) {
    return {
      bg: "bg-yellow-200",
      text: "text-yellow-900",
    };
  }

  if (normalized.includes("juara 2")) {
    return {
      bg: "bg-gray-200",
      text: "text-gray-900",
    };
  }

  if (normalized.includes("juara 3")) {
    return {
      bg: "bg-orange-200",
      text: "text-orange-900",
    };
  }

  return {
    bg: "bg-blue-100",
    text: "text-blue-900",
  };
};

export default function DetailCert() {
  const { id } = useLocalSearchParams();
  const certData = CertificatesCard.find(
    (item) => item.id.toLocaleString() === id
  );
  const badge = resultBadgeStyle(certData?.result);

  return (
    <ThemedView className="flex-1">
      <View className="flex-1 pt-16 px-4">
        <View className="flex-row items-center justify-between pb-6">
          <Pressable onPress={() => router.back()}>
            <ArrowLeft color="#0f0f0f" />
          </Pressable>

          <Text className="font-inter-semibold text-lg">
            Certificate Detail
          </Text>

          <View className="w-6" />
        </View>
        <View className="flex-row gap-4 items-center mt-2 mb-6">
          <Image
            source={{
              uri: "https://plus.unsplash.com/premium_photo-1682089892133-556bde898f2c?w=600&auto=format&fit=crop&q=60",
            }}
            style={{ width: 100, height: 100, borderRadius: 100 }}
          />

          <View className="flex-1 gap-2">
            <View className="flex-row px-1 items-center gap-1.5">
              <Text className="text-lg font-inter-semibold text-gray-900">
                {certData?.name}
              </Text>
              <View className="w-[1px] bg-gray-200 rounded-full p-1" />
              <Text className="text-gray-500 font-inter-semibold">
                {certData?.level}
              </Text>
            </View>

            <View className="flex-row items-center gap-2 mt-1">
              <View
                className={`self-start mt-1 px-3 py-0.5 rounded-full ${badge.bg}`}
              >
                <Text
                  className={`text-[11px] font-inter-semibold ${badge.text}`}
                >
                  {certData?.result}
                </Text>
              </View>
              {/* <View className="bg-yellow-100 px-3 py-1 rounded-full">
                <Text className="text-yellow-700 text-xs font-inter-semibold">
                  🥇 {certData?.result}
                </Text>
              </View> */}

              <View className="bg-custom-light-teal-1 px-3 py-1 rounded-full flex-row items-center gap-1">
                <Text className="text-xs font-inter-semibold text-gray-900">
                  3.97
                </Text>
                <Text className="text-xs text-gray-400">GPA</Text>
              </View>
              <View className=" bg-custom-light-red-1 rounded-full px-3 py-1 flex-row items-center gap-1">
                <Text className="text-xs font-inter-semibold text-gray-900">
                  2025
                </Text>
                <Text className="text-xs text-gray-400">Year</Text>
              </View>
            </View>
            <View className="bg-gray-50 rounded-xl px-4 py-2">
              <Text className="text-xs text-gray-500">
                Tingkat Kabupaten • Kategori Individual • Matematika
              </Text>
            </View>
          </View>
        </View>

        <View className="h-[1px] bg-gray-200 mb-6" />
        <View className="h-[1px] bg-gray-200 mb-6" />

        <View className="gap-4 mb-8">
          <Text className="font-inter-semibold text-base text-gray-900">
            Certificate Information
          </Text>

          <View className="bg-gray-50 rounded-2xl px-4 py-4 gap-3">
            <View className="flex-row justify-between">
              <Text className="text-gray-500">Certificate ID</Text>
              <Text className="font-inter-semibold text-gray-900">
                HC-OM-2025-0098
              </Text>
            </View>

            <View className="flex-row justify-between">
              <Text className="text-gray-500">Issued By</Text>
              <Text className="font-inter-semibold text-gray-900">
                HobiCon Committee
              </Text>
            </View>

            <View className="flex-row justify-between">
              <Text className="text-gray-500">Event Level</Text>
              <Text className="font-inter-semibold text-gray-900">
                Kabupaten
              </Text>
            </View>

            <View className="flex-row justify-between">
              <Text className="text-gray-500">Issued Date</Text>
              <Text className="font-inter-semibold text-gray-900">
                12 March 2025
              </Text>
            </View>

            <View className="flex-row justify-between">
              <Text className="text-gray-500">Verification</Text>
              <Text className="font-inter-semibold text-green-600">
                Verified ✓
              </Text>
            </View>
            <View className="bg-gray-100 rounded-xl px-4 py-3 mt-3">
              <Text className="text-xs text-gray-500">
                Scan QR code on certificate to verify authenticity
              </Text>
            </View>
          </View>
        </View>

        <Pressable className="bg-custom-light-green-2 rounded-2xl py-3 active:opacity-90">
          <Text className="text-center text-white font-inter-semibold text-sm">
            Download Certificate
          </Text>
        </Pressable>
      </View>
    </ThemedView>
  );
}
