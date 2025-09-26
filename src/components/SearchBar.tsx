import React from "react";
import { View, TextInput } from "react-native";

export default function SearchBar({
  value,
  onChange,
}: {
  value: string;
  onChange: (s: string) => void;
}) {
  return (
    <View style={{ padding: 8 }}>
      <TextInput
        value={value}
        onChangeText={onChange}
        placeholder="Buscar por nome ou cozinha"
        style={{ backgroundColor: "#eee", padding: 10, borderRadius: 8 }}
      />
    </View>
  );
}
