import React, { useMemo } from 'react';
import { View, Text, FlatList, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useHubStore } from '../../stores/useHubStore';
import SiteCard from '../../components/SiteCard';
import { ADULT_SITES } from '../../constants/adultSites';

export default function Favorites() {
  const router = useRouter();
  const { favorites, removeFavorite } = useHubStore();

  const favoriteSites = useMemo(() => {
    if (!favorites || favorites.length === 0) return [];
    return ADULT_SITES.filter(site => favorites.includes(site.id));
  }, [favorites]);

  const renderHeader = () => (
    <View className="bg-[#1A1A1A] px-6 pt-12 pb-6 border-b border-[#ff1744] mb-6">
      <Text className="text-[#ff1744] text-6xl font-black tracking-[-4px]">ИЗБРАННОЕ</Text>
      <Text className="text-white/70 text-xl mt-1">Твои любимые пизды и хуи</Text>
    </View>
  );

  const renderEmptyState = () => (
    <View className="flex-1 items-center justify-center px-8 py-24 mt-12">
      <Ionicons name="heart-outline" size={120} color="#ff1744" />
      <Text className="text-white text-4xl font-bold text-center mt-12">Пока пусто, бля</Text>
      <Text className="text-white/50 text-center text-2xl mt-6 leading-8">
        Добавляй самые сочные сайты на главной и они появятся здесь
      </Text>
    </View>
  );

  return (
    <View className="flex-1 bg-[#0A0A0A]">
      <FlatList
        data={favoriteSites}
        keyExtractor={(item) => item.id.toString()}
        ListHeaderComponent={renderHeader}
        ListEmptyComponent={renderEmptyState}
        renderItem={({ item }) => (
          <View className="px-4 relative mb-4">
            <SiteCard
              site={item}
              onPress={() => router.push(`/webview?url=${encodeURIComponent(item.url)}`)}
            />
            <TouchableOpacity
              onPress={() => removeFavorite(item.id)}
              className="absolute top-6 right-10 bg-[#ff1744] w-12 h-12 rounded-2xl items-center justify-center border-2 border-white/30 z-10 shadow-lg shadow-black/50"
            >
              <Ionicons name="trash" size={26} color="#000" />
            </TouchableOpacity>
          </View>
        )}
        contentContainerStyle={{ paddingBottom: 40 }}
      />
    </View>
  );
}
