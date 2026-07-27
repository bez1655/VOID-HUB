import React from 'react';
import { View, Text, FlatList, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import SiteCard from '../../components/SiteCard';
import { ADULT_SITES } from '../../constants/adultSites';

export default function Home() {
  const router = useRouter();

  const renderHeader = () => (
    <View>
      <View className="bg-[#1A1A1A] px-6 pt-12 pb-6 border-b border-[#ff1744]">
        <View className="flex-row items-center justify-between">
          <Text className="text-[#ff1744] text-6xl font-black tracking-[-4px]">VOID X</Text>
          <Text className="text-white text-4xl font-bold">3.0</Text>
        </View>
        <Text className="text-white/70 text-xl mt-1">Тёмный агрегатор для настоящих извращенцев</Text>
      </View>

      <View className="px-4 pt-6">
        <TouchableOpacity 
          onPress={() => router.push('/search')}
          className="bg-[#1A1A1A] flex-row items-center px-5 py-4 rounded-3xl border border-[#ff1744]/30"
          activeOpacity={0.8}
        >
          <Ionicons name="search" size={24} color="#ff1744" />
          <Text className="text-white/60 text-lg ml-3">Ищи любую дырку...</Text>
        </TouchableOpacity>
      </View>

      <Text className="text-white text-3xl font-bold mt-8 mb-4 px-4">Выбирай и еби глаза, бля</Text>
    </View>
  );

  return (
    <View className="flex-1 bg-[#0A0A0A]">
      <FlatList
        data={ADULT_SITES}
        keyExtractor={(item) => item.id.toString()}
        ListHeaderComponent={renderHeader}
        renderItem={({ item }) => (
          <View className="px-4">
            <SiteCard 
              site={item} 
              onPress={() => router.push(`/webview?url=${encodeURIComponent(item.url)}`)}
            />
          </View>
        )}
        ItemSeparatorComponent={() => <View className="h-4" />}
        contentContainerStyle={{ paddingBottom: 40 }}
      />
    </View>
  );
}
