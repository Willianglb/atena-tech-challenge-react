import React, { useState } from "react";
import { View, Text, TextInput, Button, StyleSheet, Alert } from "react-native";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { RootStackParamList } from "../navigation";
import api from "../api/api";

type Props = NativeStackScreenProps<RootStackParamList, "WriteReview">;

export default function WriteReview({ route, navigation }: Props) {
  const { restaurantId } = route.params;
  const [author, setAuthor] = useState("");
  const [rating, setRating] = useState("");
  const [comment, setComment] = useState("");

  const submitReview = async () => {
    const ratingValue = Number(rating);
    if (!author || !ratingValue || !comment) {
      Alert.alert("Please fill all fields");
      return;
    }

    try {
      await api.post(`/restaurants/${restaurantId}/reviews`, {
        author,
        rating: ratingValue,
        comment,
      });
      Alert.alert("Success", "Review submitted!");
      navigation.goBack();
    } catch (err) {
      console.error(err);
      Alert.alert("Error", "Could not submit review");
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Write a Review</Text>

      <TextInput
        style={styles.input}
        placeholder="Your name"
        value={author}
        onChangeText={setAuthor}
      />

      <TextInput
        style={styles.input}
        placeholder="Rating (1-5)"
        value={rating}
        onChangeText={setRating}
        keyboardType="numeric"
      />

      <TextInput
        style={[styles.input, styles.multiline]}
        placeholder="Your comment"
        value={comment}
        onChangeText={setComment}
        multiline
      />

      <Button title="Submit" onPress={submitReview} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  title: { fontSize: 20, fontWeight: "bold", marginBottom: 16 },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 6,
    padding: 10,
    marginBottom: 12,
  },
  multiline: {
    height: 100,
    textAlignVertical: "top",
  },
});
