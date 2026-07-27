import React, { useEffect, useState } from 'react';
import { View, Text, TouchableOpacity, ActivityIndicator } from 'react-native';
import { WebView } from 'react-native-webview';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

// Вставь сюда свой ключ от Google Gemini
const GEMINI_API_KEY = process.env.EXPO_PUBLIC_GEMINI_API_KEY || '';


export default function WebviewScreen() {
  const { url } = useLocalSearchParams<{ url?: string }>();
  const router = useRouter();
  
  const [aiText, setAiText] = useState('ИИ анализирует эту дыру...');
  const [isLoading, setIsLoading] = useState(true);

  const domainMatch = url?.match(/https?:\/\/(?:www\.)?([^/]+)/);
  const siteName = domainMatch ? domainMatch[1].split('.')[0].toUpperCase() : 'ЭТОТ САЙТ';

  useEffect(() => {
    if (!url) return;

    const fetchAiAnalysis = async () => {
      setIsLoading(true);
      try {
        const prompt = `Ты ИИ-аналитик тёмного агрегатора для взрослых VOID X. Дай дерзкий, смешной и грязный анализ для сайта ${siteName}. Используй черный юмор и мат. Максимум 2 коротких предложения.`;
        
        const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${GEMINI_API_KEY}`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            contents: [{ parts: [{ text: prompt }] }],
            generationConfig: { maxOutputTokens: 100, temperature: 0.9 }
          })
        });

        const data = await response.json();
        
        if (data.candidates && data.candidates.length > 0) {
          setAiText(data.candidates[0].content.parts[0].text.trim());
        } else {
          throw new Error('Нет ответа');
        }
      } catch (e) {
        setAiText('Сбой ИИ, бля. Нейросети тоже устают смотреть на это.');
      } finally {
        setIsLoading(false);
      }
    };

    fetchAiAnalysis();
  }, [url, siteName]);

  if (!url) {
    return (
      <View className="flex-1 items-center justify-center bg-[#0A0A0A] px-6">
        <Ionicons name="warning" color="#ff1744" size={48} />
        <Text className="mt-4 text-2xl font-bold text-white">Ссылка не найдена, бля</Text>
        <TouchableOpacity 
          onPress={() => router.back()} 
          className="mt-6 bg-[#1A1A1A] px-6 py-3 rounded-xl border border-[#ff1744]/30"
        >
          <Text className="text-[#ff1744] text-lg font-bold">Вернуться назад</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View className="flex-1 bg-[#0A0A0A]">
      <View className="border-b border-[#ff1744]/30 bg-[#1A1A1A] px-5 py-4 pt-12 flex-row items-center">
        <TouchableOpacity onPress={() => router.back()} className="mr-4 p-2">
          <Ionicons name="arrow-back" size={28} color="#ff1744" />
        </TouchableOpacity>
        <View className="flex-1">
          <View className="flex-row items-center">
            <Text className="text-sm font-bold uppercase tracking-widest text-[#ff1744] mr-2">
              AI АНАЛИЗ
            </Text>
            {isLoading && <ActivityIndicator size="small" color="#ff1744" />}
          </View>
          <Text className="mt-1 text-xs leading-5 text-white/70">
            {aiText}
          </Text>
        </View>
      </View>

      <WebView
        source={{ uri: url }}
        style={{ flex: 1, backgroundColor: '#0A0A0A' }}
        startInLoadingState={true}
        javaScriptEnabled={true}
        domStorageEnabled={true}
        allowsBackForwardNavigationGestures={true}
      />
    </View>
  );
}
