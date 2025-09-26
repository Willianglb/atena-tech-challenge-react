import React from "react";
import { View, Text } from "react-native";
import { Review } from "../types/types";

export default function ReviewSummary({ reviews }: { reviews: Review[] }) {
  if (!reviews.length) return null;

  const avg = reviews.reduce((acc, r) => acc + r.rating, 0) / reviews.length;
  const total = reviews.length;
  const positives = reviews.filter((r) => r.rating >= 4).length;
  const negatives = reviews.filter((r) => r.rating <= 2).length;

  return (
    <View style={{ paddingVertical: 10 }}>
      <Text style={{ fontWeight: "600" }}>Resumo das avaliações</Text>
      <Text>
        Média: {avg.toFixed(1)} ⭐ ({total} avaliações)
      </Text>
      <Text>
        {positives} positivas • {negatives} negativas
      </Text>
    </View>
  );
}
