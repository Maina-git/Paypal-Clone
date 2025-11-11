import React, { useState } from "react";
import { Tabs } from "expo-router";
import Icon from "react-native-vector-icons/FontAwesome";
import { SignIn } from "../auth/SignIn";

export default function TabLayout() {
  const [auth, setAuth] = useState(false);

  function authSuccess() {
    setAuth(true);
  }
  if (auth) return <SignIn authSuccess={authSuccess} />;

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: "#003087",
        tabBarInactiveTintColor: "#111",
        tabBarStyle: {
          backgroundColor: "#fff",
          paddingBottom: 5,
          height: 100,
        },
      }}>
      <Tabs.Screen
        name="index"
        options={{
          title: "Home",
          tabBarIcon: ({ color, size }) => (
            <Icon name="home" size={size ?? 24} color={color} />
          ),
        }}/>
      <Tabs.Screen
        name="payments"
        options={{
          title: "Payments",
          tabBarIcon: ({ color, size }) => (
            <Icon name="dollar" size={size ?? 24} color={color} />
          ),
        }}/>
      <Tabs.Screen
        name="wallet"
        options={{
          title: "wallet",
          tabBarIcon: ({ color, size }) => (
            <Icon name="credit-card" size={size ?? 24} color={color} />
          ),
        }}/>
    </Tabs>
  );
}




