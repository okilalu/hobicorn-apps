import { ArrowLeft, Medal, Search } from "@/components/icons";
import Filters from "@/components/icons/Filters";
import { ThemedView } from "@/components/themed-view";
import { LeaderBoard } from "@/src/data/leaderboard";
import { Image } from "expo-image";
import { router } from "expo-router";
import React from "react";
import { FlatList, Pressable, Text, View } from "react-native";

export default function Leaderboard() {
  return (
    <ThemedView className="flex-1">
      <View className="flex-1 pt-16 px-4">
        <View className="flex-row items-center justify-between pb-6">
          <Pressable onPress={() => router.back()} className="">
            <ArrowLeft color="#0f0f0f" />
          </Pressable>
          <Text className="font-inter-semibold text-lg">Leaderboard</Text>
          <View className="w-6" />
        </View>
        <View className="flex-row items-center gap-3">
          <Pressable className="flex-row  items-center border border-gray-300 rounded-lg px-3 py-2 w-[85%]">
            <Search color="#6b7280" size={20} />
            <Text className="text-gray-500 ml-3">Search</Text>
          </Pressable>
          <Pressable className="border border-gray-300 rounded-lg px-3 py-2">
            <Filters color="#0f0f0f" size={20} />
          </Pressable>
        </View>

        <FlatList
          data={LeaderBoard}
          numColumns={3}
          columnWrapperStyle={{ justifyContent: "space-between" }}
          contentContainerStyle={{ gap: 10, marginTop: 30 }}
          keyExtractor={(item) => item.id.toString()}
          renderItem={({ item, index }) => (
            <View className="bg-slate-100 rounded-2xl p-3 w-[31%] gap-3">
              <View className="self-center rounded-full bg-gray-600 p-0.5">
                <Image
                  source={{
                    uri: item.image,
                  }}
                  style={{ width: 70, height: 70, borderRadius: 50 }}
                />
                {index < 3 && (
                  <View className="absolute -right-1 -top-1 bg-yellow-400 rounded-full p-0.5">
                    <Medal size={20} color="#fff" variant="bulk" />
                  </View>
                )}
              </View>
              <View className="items-center justify-center">
                <Text className="font-inter-semibold text-sm text-gray-900">
                  {item.name}
                </Text>
                <Text className="font-inter text-xs text-gray-900">
                  {item.elementary}
                </Text>
                <View className="mt-1 bg-gray-100 px-2 py-0.5 rounded-full">
                  <Text className="text-[10px] text-gray-500">
                    Rank #{index + 1}
                  </Text>
                </View>
              </View>
              <Pressable
                onPress={() => router.push({ pathname: "/screens/detailCert" })}
                className="bg-custom-light-green-2 rounded-2xl py-1"
              >
                <Text className="text-center text-xs text-white font-inter-semibold">
                  View Details
                </Text>
              </Pressable>
            </View>
          )}
        />
      </View>
    </ThemedView>
  );
}
