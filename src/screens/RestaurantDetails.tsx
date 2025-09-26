import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  FlatList,
  Button,
  ActivityIndicator,
  StyleSheet,
} from "react-native";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { RootStackParamList } from "../navigation";
import api from "../api/api";

type Review = {
  id: number;
  author: string;
  rating: number;
  comment: string;
};

type Restaurant = {
  id: number;
  name: string;
  cuisine: string;
  averageRating: number;
  reviews: Review[];
};

type Props = NativeStackScreenProps<RootStackParamList, "RestaurantDetails">;

export default function RestaurantDetails({ route, navigation }: Props) {
  const { id } = route.params;
  const [restaurant, setRestaurant] = useState<Restaurant | null>(null);
  const [loading, setLoading] = useState(true);

  const fetchDetails = async () => {
    try {
      const res = await api.get<Restaurant>(`/restaurants/${id}`);
      setRestaurant(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDetails();
  }, []);

  if (loading) return <ActivityIndicator style={{ flex: 1 }} />;

  if (!restaurant) return <Text>Restaurant not found</Text>;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{restaurant.name}</Text>
      <Text style={styles.subtitle}>{restaurant.cuisine}</Text>
      <Text style={styles.rating}>
        ⭐ {restaurant.averageRating.toFixed(1)}
      </Text>

      <Button
        title="Write a Review"
        onPress={() => navigation.navigate("WriteReview", { restaurantId: id })}
      />

      <Text style={styles.section}>Reviews:</Text>
      <FlatList
        data={restaurant.reviews}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <View style={styles.review}>
            <Text style={styles.reviewAuthor}>{item.author}</Text>
            <Text>⭐ {item.rating}</Text>
            <Text>{item.comment}</Text>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  title: { fontSize: 22, fontWeight: "bold" },
  subtitle: { fontSize: 18, marginVertical: 4 },
  rating: { fontSize: 16, marginBottom: 10 },
  section: { fontSize: 18, fontWeight: "600", marginVertical: 10 },
  review: {
    padding: 8,
    borderBottomWidth: 1,
    borderBottomColor: "#eee",
  },
  reviewAuthor: { fontWeight: "bold" },
});
