import React from "react";
import { View, Text, TouchableOpacity, StyleSheet, Dimensions, ScrollView } from "react-native";
import Icon from "react-native-vector-icons/FontAwesome";

const { width } = Dimensions.get("window");

export default function HomeScreen() {
  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerIcons}>
          <Icon name="bell" size={22} color="#003087" />
          <Icon name="user-circle" size={22} color="#003087" />
        </View>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Balance Card */}
        <View style={styles.balanceCard}>
          <View style={styles.balanceRow}>
            <Icon name="paypal" size={30} color="#003087" />
            <View>
              <Text style={styles.balanceAmount}>US$300</Text>
              <Text style={styles.balanceLabel}>PayPal Balance</Text>
            </View>
          </View>
        </View>

        {/* Section Title */}
        <Text style={styles.sectionTitle}>Send Payments</Text>

        {/* Send Payment Card */}
        <View style={styles.paymentCard}>
          <View style={styles.paymentRow}>
            <Icon name="credit-card" size={40} color="#003087" />
            <View>
              <Text style={styles.paymentTitle}>Pay From Your Phone</Text>
              <Text style={styles.paymentSubtitle}>For the things you love</Text>
            </View>
          </View>

          <TouchableOpacity style={styles.sendNowButton}>
            <Text style={styles.sendNowText}>Send Now</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>

      {/* Bottom Buttons */}
      <View style={styles.bottomContainer}>
        <TouchableOpacity style={styles.bottomButton}>
          <Text style={styles.bottomButtonText}>Send </Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.bottomButton}>
          <Text style={styles.bottomButtonText}>Request</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f5f5",
    paddingHorizontal: 20,
    paddingTop: 20,
  },
  header: {
    width: "100%",
    flexDirection: "row",
    justifyContent: "flex-end",
    paddingVertical: 10,
  },
  headerIcons: {
    flexDirection: "row",
    gap: 15,
  },
  balanceCard: {
    backgroundColor: "#ffffff",
    borderRadius: 12,
    padding: 20,
    marginVertical: 10,
  },
  balanceRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 15,
  },
  balanceAmount: {
    fontWeight: "bold",
    color: "#003087",
    fontSize: 22,
  },
  balanceLabel: {
    color: "#6c6c6c",
    fontSize: 13,
  },
  sectionTitle: {
    marginTop: 30,
    marginBottom: 10,
    fontSize: 20,
    fontWeight: "900",
  },
  paymentCard: {
    backgroundColor: "#ffffff",
    borderRadius: 12,
    padding: 20,
    alignItems: "center",
  },
  paymentRow: {
    width: "100%",
    flexDirection: "row",
    alignItems: "center",
    gap: 20,
  },
  paymentTitle: {
    color: "#111",
    fontWeight: "900",
    fontSize: 18,
  },
  paymentSubtitle: {
    color: "#6c6c6c",
    fontSize: 13,
  },
  sendNowButton: {
    marginTop: 20,
    paddingVertical: 10,
    paddingHorizontal: 25,
    backgroundColor: "rgba(0,48,135,0.1)",
    borderRadius: 8,
  },
  sendNowText: {
    color: "#003087",
    fontWeight: "600",
    fontSize: 14,
  },
  bottomContainer: {
    flexDirection: "row",
    justifyContent: "space-around",
    alignItems: "center",
    paddingVertical: 15,
    position: "absolute",
    bottom: 20,
    width: width,
  },
  bottomButton: {
    backgroundColor: "#000",
    borderRadius: 50,
    paddingVertical: 12,
    paddingHorizontal: 45,
  },
  bottomButtonText: {
    color: "#fff",
    fontWeight: "900",
    fontSize: 16,
    textAlign: "center",
  },
});
