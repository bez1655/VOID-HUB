import React, { useEffect, useState } from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useHubStore } from '../../stores/useHubStore';

export default function PinScreen() {
  const { unlockWithPin, unlockWithBiometrics, pinLength } = useHubStore();
  const [pin, setPin] = useState('');
  const [error, setError] = useState('');

  // Автоматически предлагаем биометрию при открытии экрана
  useEffect(() => {
    const tryBio = async () => {
      await unlockWithBiometrics();
    };
    tryBio();
  }, [unlockWithBiometrics]);

  const handleKeyPress = async (digit: string) => {
    if (pin.length >= pinLength) return;

    const next = `${pin}${digit}`;
    setPin(next);
    setError('');

    // Когда ввели все 4 цифры, проверяем ПИН
    if (next.length === pinLength) {
      const ok = await unlockWithPin(next);
      if (!ok) {
        setError('Неверный ПИН-код, попробуй ещё раз.');
        setPin('');
      }
    }
  };

  const handleDelete = () => {
    setPin((prev) => prev.slice(0, -1));
  };

  // Классическая раскладка цифровой клавиатуры (3x4)
  const dialPad = ['1', '2', '3', '4', '5', '6', '7', '8', '9', 'bio', '0', 'del'];

  return (
    <View className="flex-1 bg-[#0A0A0A] items-center justify-center px-6">
      
      {/* Логотип и заголовок */}
      <View className="mb-8 items-center">
        <Ionicons name="lock-closed" size={48} color="#ff1744" />
        <Text className="text-[#ff1744] text-5xl font-black tracking-[-2px] mt-4">VOID X</Text>
        <Text className="text-white/70 text-lg mt-2 text-center">
          Введи {pinLength}-значный код для доступа
        </Text>
      </View>

      {/* Индикаторы ввода (точки) */}
      <View className="mb-6 flex-row gap-4">
        {Array.from({ length: pinLength }).map((_, index) => {
          const isFilled = index < pin.length;
          return (
            <View 
              key={index} 
              className={`h-5 w-5 rounded-full border-2 ${
                isFilled 
                  ? 'bg-[#ff1744] border-[#ff1744]' 
                  : 'bg-transparent border-white/20'
              }`} 
            />
          );
        })}
      </View>

      {/* Сообщение об ошибке */}
      <View className="h-6 mb-4">
        {!!error && <Text className="text-[#ff1744] text-lg font-bold">{error}</Text>}
      </View>

      {/* Цифровая клавиатура */}
      <View className="w-full max-w-[320px] flex-row flex-wrap justify-between gap-y-4">
        {dialPad.map((item) => {
          if (item === 'bio') {
            return (
              <TouchableOpacity
                key={item}
                onPress={unlockWithBiometrics}
                className="h-20 w-[30%] items-center justify-center rounded-3xl bg-[#1A1A1A] border border-[#ff1744]/20"
              >
                <Ionicons name="finger-print" size={32} color="#ff1744" />
              </TouchableOpacity>
            );
          }

          if (item === 'del') {
            return (
              <TouchableOpacity
                key={item}
                onPress={handleDelete}
                className="h-20 w-[30%] items-center justify-center rounded-3xl bg-[#1A1A1A] border border-[#ff1744]/20"
              >
                <Ionicons name="backspace" size={28} color="rgba(255, 255, 255, 0.7)" />
              </TouchableOpacity>
            );
          }

          return (
            <TouchableOpacity
              key={item}
              onPress={() => handleKeyPress(item)}
              className="h-20 w-[30%] items-center justify-center rounded-3xl bg-[#1A1A1A] border border-white/10"
              activeOpacity={0.7}
            >
              <Text className="text-4xl font-bold text-white">{item}</Text>
            </TouchableOpacity>
          );
        })}
      </View>

      {/* Подсказка */}
      <Text className="mt-12 text-sm text-white/40">
        ПИН-код по умолчанию: 1234
      </Text>
    </View>
  );
}
