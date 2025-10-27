import React, { useState } from "react";
import {
  View, Text, TextInput, TouchableOpacity, FlatList,
  StyleSheet, Keyboard, KeyboardAvoidingView, Platform, Image,
} from "react-native";

const CommentSection = () => {
  const [comments, setComments] = useState([
    { id: "1", user: "John Paul", text: "Gwapo ko boi?", avatar: require("./assets/Paul.jpg") },
    { id: "2", user: "Rhynn", text: "Ohh boi:)", avatar: require("./assets/reign.jpg") },
        { id: "3", user: "Raro", text: "Pogi kayka so much boi:)", avatar: require("./assets/raro.jpg") },
  ]);
  const [newComment, setNewComment] = useState("");

  const handleAddComment = () => {
    if (newComment.trim() === "") return;

    // For simplicity, alternate avatars for demonstration
    const comment = {
      id: Date.now().toString(),
      user: "John Paul",
      text: newComment.trim(),
      avatar: require("./assets/Paul.jpg"),
    };
    setComments([comment, ...comments]);
    setNewComment("");
    Keyboard.dismiss();
  };

  const renderComment = ({ item }) => (
    <View style={styles.commentContainer}>
      <Image source={item.avatar} style={styles.avatar} />
      <View style={styles.commentContent}>
        <Text style={styles.username}>{item.user}</Text>
        <Text style={styles.commentText}>{item.text}</Text>
      </View>
    </View>
  );

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      <View style={styles.container}>
        <FlatList
          data={comments}
          renderItem={renderComment}
          keyExtractor={(item) => item.id}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ paddingBottom: 60 }}
        />

        <View style={styles.inputContainer}>
          <Image source={require("./assets/Paul.jpg")} style={styles.inputAvatar} />
          <TextInput
            style={styles.input}
            placeholder="Write a comment..."
            value={newComment}
            onChangeText={setNewComment}
          />
          <TouchableOpacity style={styles.button} onPress={handleAddComment}>
            <Text style={styles.buttonText}>Send</Text>
          </TouchableOpacity>
        </View>
      </View>
    </KeyboardAvoidingView>
  );
};

export default CommentSection;

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: "#f8f9fa" },
  commentContainer: {
    flexDirection: "row", backgroundColor: "#fff", borderRadius: 12,
    padding: 10, marginBottom: 10, elevation: 1,
  },
  avatar: { width: 40, height: 40, borderRadius: 20, marginRight: 10 },
  commentContent: { flex: 1, backgroundColor: "#f1f3f4", borderRadius: 10, padding: 8 },
  username: { fontWeight: "600", fontSize: 14, color: "#222", marginBottom: 3 },
  commentText: { fontSize: 14, color: "#444" },
  inputContainer: {
    flexDirection: "row", alignItems: "center",
    borderTopWidth: 1, borderTopColor: "#ddd", paddingTop: 10,
  },
  inputAvatar: { width: 35, height: 35, borderRadius: 18, marginRight: 8 },
  input: {
    flex: 1, backgroundColor: "#fff", borderRadius: 20,
    paddingHorizontal: 15, paddingVertical: 8, borderWidth: 1, borderColor: "#ccc",
  },
  button: { backgroundColor: "#007BFF", paddingHorizontal: 16, paddingVertical: 8, borderRadius: 20, marginLeft: 6 },
  buttonText: { color: "#fff", fontWeight: "bold" },
});