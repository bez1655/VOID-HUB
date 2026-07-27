import { Tabs } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

export default function TabLayout() {
  return (
    <Tabs 
      screenOptions={{
        headerShown: false,
        tabBarStyle: { 
          backgroundColor: '#0A0A0A', 
          borderTopColor: '#ff1744',
          height: 60,
          paddingBottom: 10,
        },
        tabBarActiveTintColor: '#ff1744',
        tabBarInactiveTintColor: '#666',
      }}
    >
      <Tabs.Screen 
        name="index" 
        options={{ 
          title: 'Главная', 
          tabBarIcon: ({ color }) => <Ionicons name="flame" size={28} color={color} /> 
        }} 
      />
      <Tabs.Screen 
        name="search" 
        options={{ 
          title: 'Поиск', 
          tabBarIcon: ({ color }) => <Ionicons name="search" size={28} color={color} /> 
        }} 
      />
      <Tabs.Screen 
        name="favorites" 
        options={{ 
          title: 'Избранное', 
          tabBarIcon: ({ color }) => <Ionicons name="heart" size={28} color={color} /> 
        }} 
      />
    </Tabs>
  );
}
