import React, { useState, useMemo } from 'react';
import { View, Text, FlatList, TextInput, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import SiteCard from '../../components/SiteCard';
import { ADULT_SITES } from '../../constants/adultSites';

export default function Search() {
  const router = useRouter();
  const [searchText, setSearchText] = useState('');

  const filteredSites = useMemo(() => {
    if (!searchText.trim()) return ADULT_SITES;
    const query = searchText.toLowerCase();
    return ADULT_SITES.filter(site =>
      site.name.toLowerCase().includes(query) || site.desc.toLowerCase().includes(query)
    );
  }, [searchText]);

  const renderHeader = () => (
    <View>
      <View className="bg-[#1A1A1A] px-6 pt-12 pb-6 border-b border-[#ff1744]">
        <Text className="text-[#ff1744] text-6xl font-black tracking-[-4px]">ПОИСК</Text>
        <Text className="text-white/70 text-xl mt-1">Найди любую пизду в сети</Text>
      </View>

      <View className="px-4 pt-6">
        <View className="flex-row items-center bg-[#1A1A1A] border border-[#ff1744]/30 rounded-3xl px-5 py-4">
          <Ionicons name="search" size={28} color="#ff1744" />
          <TextInput
            className="flex-1 ml-4 text-white text-xl"
            placeholder="Введи название или описание..."
            placeholderTextColor="#666"
            value={searchText}
            onChangeText={setSearchText}
            autoCapitalize="none"
          />
          {searchText.length > 0 && (
            <TouchableOpacity onPress={() => setSearchText('')}>
              <Ionicons name="close-circle" size={28} color="#ff1744" />
            </TouchableOpacity>
          )}
        </View>
      </View>
      
      <View className="px-4 pt-6 pb-2">
        <Text className="text-white text-2xl">
          Найдено: <Text className="text-[#ff1744]">{filteredSites.length}</Text> дырок
        </Text>
      </View>
    </View>
  );

  return (
    <View className="flex-1 bg-[#0A0A0A]">
      <FlatList
        data={filteredSites}
        keyExtractor={(item) => item.id.toString()}
        ListHeaderComponent={renderHeader}
        renderItem={({ item }) => (
          <SiteCard
            site={item}
            onPress={() => router.push(`/webview?url=${encodeURIComponent(item.url)}`)}
          />
        )}
        ItemSeparatorComponent={() => <View className="h-4" />}
        contentContainerStyle={{ paddingBottom: 40 }}
        style={{ paddingHorizontal: 16 }}
        ListEmptyComponent={
          <View className="items-center py-20">
            <Text className="text-white/40 text-3xl text-center">Ничего не нашёл, сука...</Text>
            <Text className="text-white/30 text-xl mt-4">Попробуй другое слово, извращенец</Text>
          </View>
        }
      />
    </View>
  );
}
