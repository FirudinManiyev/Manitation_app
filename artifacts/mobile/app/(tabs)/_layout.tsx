import React from 'react';
import { Tabs } from 'expo-router';

// Single-tab layout — tab bar is hidden. All navigation goes through the root Stack.
export default function TabLayout() {
  return (
    <Tabs screenOptions={{ headerShown: false, tabBarStyle: { display: 'none' } }}>
      <Tabs.Screen name="index" options={{ title: 'Home' }} />
    </Tabs>
  );
}
