import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  Button,
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
} from "react-native";
import StarRating from "../components/StarRating";
import { postReview } from "../api/api";

export default function WriteReview({ route, navigation }: any) {
  const { id: restaurantId } = route.params;
  const [author, setAuthor] = useState("");
  const [rating, setRating] = useState(5);
  const [text, setText] = useState("");
  const [loading, setLoading] = useState(false);

  const submit = async () => {
    if (!author) return Alert.alert("Preencha seu nome");
    setLoading(true);
    try {
      await postReview({ restaurantId, author, rating, text });
      Alert.alert("Review enviado!");
      navigation.goBack();
    } catch (err) {
      Alert.alert("Erro ao enviar review");
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <ScrollView contentContainerStyle={{ flexGrow: 1, padding: 16 }}>
        <Text style={{ marginBottom: 6 }}>Seu nome</Text>
        <TextInput
          value={author}
          onChangeText={setAuthor}
          style={{ borderWidth: 1, padding: 8, borderRadius: 6 }}
        />

        <Text style={{ marginTop: 16, marginBottom: 6 }}>Nota</Text>
        <StarRating rating={rating} onChange={setRating} />

        <Text style={{ marginTop: 16, marginBottom: 6 }}>
          Comentário (opcional)
        </Text>
        <TextInput
          value={text}
          onChangeText={setText}
          multiline
          style={{ borderWidth: 1, padding: 8, height: 120, borderRadius: 6 }}
        />

        <View style={{ marginTop: 20 }}>
          <Button
            title={loading ? "Enviando..." : "Enviar"}
            onPress={submit}
            disabled={loading}
          />
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
