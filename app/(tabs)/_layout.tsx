// app/(tabs)/_layout.tsx

import { Tabs } from 'expo-router';

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false, // Hides the top navigation bar
        tabBarStyle: {
          display: 'none', // Hides the bottom tab bar completely
        },
      }}
    >
      {/* The files inside this (tabs) folder (index.tsx, vault.tsx, etc.)
        will automatically be added as tabs.
      */}
      <Tabs.Screen name="index" />
      <Tabs.Screen name="vault" />
    </Tabs>
  );
}