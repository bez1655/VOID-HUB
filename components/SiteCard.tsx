import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useHubStore } from '../stores/useHubStore';

type Site = {
  id: number;
  name: string;
  url: string;
  desc: string;
};

type Props = {
  site: Site;
  onPress?: () => void;
};

export default function SiteCard({ site, onPress }: Props) {
  const { favorites, addFavorite, removeFavorite } = useHubStore();
  const isFavorite = favorites?.includes(site.id);

  const handleToggleFavorite = () => {
    if (isFavorite) {
      removeFavorite(site.id);
    } else {
      addFavorite(site.id);
    }
  };

  return (
    <TouchableOpacity
      onPress={onPress}
      className="bg-[#1A1A1A] rounded-3xl p-5 border border-[#ff1744]/30"
      activeOpacity={0.8}
    >
      <View className="flex-row items-start justify-between">
        <View className="flex-1 mr-4">
          <Text className="text-white text-3xl font-black">{site.name}</Text>
          <Text className="text-white/40 text-sm mt-1">{site.url}</Text>
        </View>

        <TouchableOpacity
          onPress={handleToggleFavorite}
          hitSlop={{ top: 15, bottom: 15, left: 15, right: 15 }}
          className="rounded-2xl border border-white/10 p-2 bg-black/20"
        >
          <Ionicons 
            name={isFavorite ? "heart" : "heart-outline"} 
            size={28} 
            color={isFavorite ? "#ff1744" : "#666"} 
          />
        </TouchableOpacity>
      </View>

      <Text className="text-white/80 text-lg mt-3 leading-6">
        {site.desc}
      </Text>

      <View className="flex-row items-center justify-between mt-5 pt-4 border-t border-white/10">
        <View className="flex-row items-center bg-black/40 px-3 py-1.5 rounded-lg border border-[#f59e0b]/30">
          <Ionicons name="warning" size={14} color="#f59e0b" />
          <Text className="ml-2 text-[12px] uppercase tracking-widest text-[#f59e0b] font-bold">
            ТОЛЬКО 18+
          </Text>
        </View>
        
        <Text className="text-[#ff1744] text-lg font-black uppercase tracking-wider">
          → ВЕЗДЕ ЕБЛЯ
        </Text>
      </View>
    </TouchableOpacity>
  );
}
