import React from "react";
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from "react-native";
import Icon from "react-native-vector-icons/FontAwesome5";

export default function Payments() {
  return (
    <View style={{ flex: 1, marginHorizontal:20,}}>

      <View
        style={{
          width: "100%",
          marginTop: 60,
          flexDirection: "row",
          justifyContent: "space-between",
          alignItems: "center",
        }}>
        <Text style={{ fontSize: 32, fontWeight: "700", color: "#003087" }}>
          Payments
        </Text>
      </View>
      <View
        style={{
          flexDirection: "row",
          justifyContent: "space-around",
          marginVertical: 25,
        }}>
        {["Send", "Bills", "Requests"].map((label, index) => (
          <TouchableOpacity
            key={index}
            style={{
              alignItems: "center",
              paddingVertical: 8,
              borderBottomWidth: 2,
              borderBottomColor: index === 0 ? "#003087" : "transparent",
            }}>
            <Text
              style={{
                color: index === 0 ? "#003087" : "#666",
                fontWeight: index === 0 ? "700" : "600",
                fontSize: 16,
              }}>
              {label}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
      <Text
        style={{
          fontWeight: "800",
          fontSize: 20,
          marginBottom: 10,
          color: "#1a1a1a",
        }}>
        Send to someone new
      </Text>

      <View
        style={{
          flexDirection: "row",
          alignItems: "center",
          backgroundColor: "#fff",
          borderRadius: 30,
          paddingHorizontal:15,
          paddingVertical: 10,
        }}>
        <Icon name="search" size={18} color="#666" />
        <TextInput
          style={{
            flex: 1,
            marginLeft: 10,
            fontSize: 16,
            color: "#333",
          }}
          placeholder="Name, username, or email"
          placeholderTextColor="#999"/>
      </View>
      <View
        style={{
          marginVertical:25,
          backgroundColor: "#fff",
          borderRadius: 20,
          alignItems: "center",
          paddingVertical: 40,
        }}>
        <Icon name="dollar-sign" size={80} color="#003087" />
        <Text
          style={{
            fontWeight: "600",
            fontSize: 16,
            textAlign: "center",
            color: "#333",
            marginTop: 15,
            marginBottom: 25,
            paddingHorizontal: 20,
          }}>
          Find people to start sending money
        </Text>
        <TouchableOpacity
          style={{
            backgroundColor:"#003087",
            borderRadius: 25,
            paddingVertical: 14,
            paddingHorizontal: 40,
          }}>
          <Text
            style={{
              color: "white",
              fontWeight: "700",
              fontSize: 16,
              textAlign: "center",
            }}>
            Get Started
          </Text>
        </TouchableOpacity>
      </View>

      <TouchableOpacity
        style={{
          flexDirection: "row",
          alignItems: "center",
          backgroundColor: "#fff",
          borderRadius: 15,
          padding: 15,
        }}>
        <Icon name="user-friends" size={20} color="#003087" />
        <Text
          style={{
            marginLeft: 15,
            fontSize: 15,
            color: "#333",
            fontWeight: "600",
          }}>
          Sync your phone contacts
        </Text>
      </TouchableOpacity>
    </View>
  );
}
