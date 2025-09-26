import React, { useEffect, useState } from "react";
import { View, Text, FlatList, Button } from "react-native";
import { fetchRestaurant, fetchReviews } from "../api/api";
import StarRating from "../components/StarRating";

export default function RestaurantDetails({ route, navigation }: any) {
  const { id } = route.params;
  const [restaurant, setRestaurant] = useState<any>(null);
  const [reviews, setReviews] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const load = async () => {
    setLoading(true);
    try {
      const r = await fetchRestaurant(id);
      const rev = await fetchReviews(id);
      setRestaurant(r);
      setReviews(rev);
    } catch (err) {
      console.warn(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  return (
    <View style={{ flex: 1, padding: 12 }}>
      {restaurant && (
        <>
          <Text style={{ fontSize: 22, fontWeight: "700" }}>
            {restaurant.name}
          </Text>
          <Text>
            {restaurant.cuisine} • Avg {restaurant.averageRating?.toFixed(1)}
          </Text>
          <Button
            title="Escrever review"
            onPress={() => navigation.navigate("WriteReview", { id })}
          />
        </>
      )}

      <Text style={{ marginTop: 12, fontWeight: "600" }}>Reviews</Text>
      <FlatList
        data={reviews}
        keyExtractor={(i) => i.id}
        renderItem={({ item }) => (
          <View
            style={{
              paddingVertical: 8,
              borderBottomWidth: 1,
              borderColor: "#eee",
            }}
          >
            <Text style={{ fontWeight: "600" }}>{item.author}</Text>
            <StarRating rating={item.rating} readonly />
            {item.text ? <Text>{item.text}</Text> : null}
            <Text style={{ fontSize: 12, color: "#666" }}>
              {new Date(item.createdAt).toLocaleString()}
            </Text>
          </View>
        )}
      />
    </View>
  );
}
