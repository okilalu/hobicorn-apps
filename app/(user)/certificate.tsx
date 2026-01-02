import CustomCard from "@/components/certificates/CustomCard";
import { Search } from "@/components/icons";
import Filters from "@/components/icons/Filters";
import { ThemedView } from "@/components/themed-view";
import { CertificatesCard } from "@/src/data/cardCert";
import React from "react";
import { FlatList, Pressable, Text, View } from "react-native";

export default function TabThreeeScreen() {
  return (
    <ThemedView className="flex-1">
      <View className="flex-1 pt-16 px-4">
        <View className="flex-row items-center gap-3">
          <Pressable className="flex-row items-center bg-gray-100 rounded-2xl px-4 py-3 flex-1 active:opacity-80">
            <Search color="#6b7280" size={18} />
            <Text className="text-gray-500 ml-3 text-sm">Search</Text>
          </Pressable>
          <Pressable className="bg-gray-100 rounded-2xl p-3 active:opacity-80">
            <Filters color="#111827" size={18} />
          </Pressable>
        </View>
        <FlatList
          data={CertificatesCard}
          keyExtractor={(item) => item.id.toString()}
          contentContainerStyle={{
            flexGrow: 1,
          }}
          ItemSeparatorComponent={() => (
            <View className="h-[1px] bg-gray-200" />
          )}
          renderItem={({ item }) => {
            return <CustomCard item={item} />;
          }}
        />
      </View>
    </ThemedView>
  );
}
