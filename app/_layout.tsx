// app/_layout.tsx

import { Stack } from 'expo-router';
import React from 'react';

export default function AppLayout() {
  return (
    <Stack screenOptions={{ headerShown: false }}>
      {/* The routes (like the tabs group) are automatically discovered by Expo Router.
        For example, the (tabs) folder becomes a single route here.
      */}
    </Stack>
  );
}