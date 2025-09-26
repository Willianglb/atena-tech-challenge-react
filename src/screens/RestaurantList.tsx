import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  RefreshControl,
} from "react-native";
import { fetchRestaurants } from "../api/api";
import { Restaurant } from "../types/types";
import SearchBar from "../components/SearchBar";

export default function RestaurantList({ navigation }: any) {
  const [query, setQuery] = useState("");
  const [data, setData] = useState<Restaurant[]>([]);
  const [loading, setLoading] = useState(false);
  const [refreshing, setRefreshing] = useState(false);

  const load = async (q = "") => {
    setLoading(true);
    try {
      const resp = await fetchRestaurants(q);
      setData(resp);
    } catch (err) {
      console.warn(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const onRefresh = async () => {
    setRefreshing(true);
    await load(query);
    setRefreshing(false);
  };

  const filtered = data.filter(
    (r) =>
      r.name.toLowerCase().includes(query.toLowerCase()) ||
      r.cuisine.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <View style={{ flex: 1 }}>
      <SearchBar
        value={query}
        onChange={(t) => {
          setQuery(t);
          load(t);
        }}
      />
      <FlatList
        data={filtered}
        keyExtractor={(i) => i.id}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
        renderItem={({ item }) => (
          <TouchableOpacity
            onPress={() => navigation.navigate("Details", { id: item.id })}
            style={{ padding: 12, borderBottomWidth: 1, borderColor: "#eee" }}
          >
            <Text style={{ fontSize: 16, fontWeight: "600" }}>{item.name}</Text>
            <Text>
              {item.cuisine} • {item.averageRating?.toFixed?.(1) ?? "—"}
            </Text>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}
