import React from "react";
import { View, TouchableOpacity, Text } from "react-native";

type Props = {
  rating: number;
  onChange?: (r: number) => void;
  readonly?: boolean;
};

const Star = ({ filled }: { filled: boolean }) => (
  <Text style={{ fontSize: 22 }}>{filled ? "★" : "☆"}</Text>
);

export default function StarRating({ rating, onChange, readonly }: Props) {
  return (
    <View style={{ flexDirection: "row" }}>
      {[1, 2, 3, 4, 5].map((n) => (
        <TouchableOpacity
          key={n}
          onPress={() => !readonly && onChange && onChange(n)}
          disabled={!!readonly}
        >
          <Star filled={n <= rating} />
        </TouchableOpacity>
      ))}
    </View>
  );
}
