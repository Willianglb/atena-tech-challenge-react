import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import RestaurantList from "../screens/RestaurantList";
import RestaurantDetails from "../screens/RestaurantDetails";
import WriteReview from "../screens/WriteReview";

export type RootStackParamList = {
  RestaurantList: undefined;
  RestaurantDetails: { id: number };
  WriteReview: { restaurantId: number };
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function RootNavigator() {
  return (
    <Stack.Navigator>
      <Stack.Screen name="RestaurantList" component={RestaurantList} />
      <Stack.Screen name="RestaurantDetails" component={RestaurantDetails} />
      <Stack.Screen name="WriteReview" component={WriteReview} />
    </Stack.Navigator>
  );
}
