import CommentSection from './CommentSection';
import ChatScreen from './ChatScreen';
import React, { useState } from "react";
import { View, Text, TouchableOpacity, StyleSheet, Image, KeyboardAvoidingView, Platform } from "react-native";

const Dashboard = () => {
  const [activeTab, setActiveTab] = useState("chat");

  return (
    <KeyboardAvoidingView
      style={{ flex: 1, backgroundColor: "#f8f9fa" }}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      <View style={styles.container}>
        {/* Header */}
    
        <View style={styles.header}>
          <Image source={require("./assets/Paul.jpg")} style={styles.profileImage} />
          <Text style={styles.headerTitle}>User Dashboard</Text>
        </View>

        {/* Navigation Tabs */}
        <View style={styles.tabContainer}>
          <TouchableOpacity
            style={[styles.tabButton, activeTab === "chat" && styles.activeTab]}
            onPress={() => setActiveTab("chat")}
          >
            <Text style={[styles.tabText, activeTab === "chat" && styles.activeTabText]}>Chat</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.tabButton, activeTab === "comment" && styles.activeTab]}
            onPress={() => setActiveTab("comment")}
          >
            <Text style={[styles.tabText, activeTab === "comment" && styles.activeTabText]}>Comments</Text>
          </TouchableOpacity>
        </View>

        {/* Content */}
        <View style={{ flex: 1 }}>
          {activeTab === "chat" ? <ChatScreen /> : <CommentSection />}
        </View>
      </View>
    </KeyboardAvoidingView>
  );
};

export default Dashboard;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#007BFF",
    padding: 12,
  },
  profileImage: {
    width: 45,
    height: 45,
    borderRadius: 25,
    marginRight: 10,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: "white",
  },
  tabContainer: {
    flexDirection: "row",
    justifyContent: "space-around",
    backgroundColor: "#e9ecef",
    paddingVertical: 10,
  },
  tabButton: {
    paddingVertical: 6,
    paddingHorizontal: 16,
    borderRadius: 20,
  },
  activeTab: {
    backgroundColor: "#007BFF",
  },
  tabText: {
    color: "#333",
    fontSize: 16,
  },
  activeTabText: {
    color: "white",
    fontWeight: "bold",
  },
});