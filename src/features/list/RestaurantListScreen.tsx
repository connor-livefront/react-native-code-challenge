import {
  ActivityIndicator, FlatList, Pressable, StyleSheet, Text, View,
} from 'react-native';
import { useEffect } from 'react';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { AppStackParams } from '@app/RootNavigator';
import { useRestaurants } from '@shared/hooks/useRestaurants';
import { useLocation } from '@shared/hooks/useLocation';
import { Restaurant } from '@shared/types/Restaurant';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Colors } from '@shared/theme/colors';

type Props = NativeStackScreenProps<AppStackParams, "RestaurantList">;

/**
 * Screen to display the list of restaurant results from the API.
 */
export function RestaurantListScreen({ navigation }: Props) {
  const { location, isLoading: locationLoading, error: locationError } = useLocation();
  const { data: restaurants, isLoading: restuarantsLoading, error, refetch } = useRestaurants(
    location?.latitude ?? null,
    location?.longitude ?? null,
  );
  const insets = useSafeAreaInsets();

  // Set the title of the screen to be the user's current location.
  useEffect(() => {
    navigation.setOptions({ title: location?.locationName ?? "Nearby Restaurants" });
  }, [location?.locationName, navigation]);

  if (restuarantsLoading || locationLoading) {
    return (
      <View style={styles.centered}>
        <ActivityIndicator testID="loading-indicator" size="large" />
      </View>
    );
  }

  if (locationError) {
    return (
      <View style={styles.centered}>
        <Text style={styles.errorText}>{locationError}</Text>
      </View>
    );
  }

  if (error || !restaurants) {
    const errorMessage = error?.message || "Failed to load posts."
    return (
      <View style={styles.centered}>
        <Text style={styles.errorText}>${errorMessage}</Text>
        <Pressable onPress={() => refetch()} style={styles.retryButton}>
          <Text style={styles.retryText}>Retry</Text>
        </Pressable>
      </View>
    );
  }

  return (
    <FlatList
      data={restaurants}
      keyExtractor={item => String(item.fsq_place_id)}
      contentContainerStyle={[
        styles.list,
        { paddingBottom: insets.bottom }
      ]}
      ItemSeparatorComponent={() => <View style={styles.separator} />}
      renderItem={({ item }) => (
        <RestaurantRow
          restaurant={item}
          onPress={() => navigation.navigate('RestaurantDetails', { restaurant: item })}
        />
      )}
    />
  )
}

function RestaurantRow({ restaurant, onPress }: { restaurant: Restaurant; onPress: () => void }) {
  return (
    <Pressable onPress={onPress} style={styles.row} testID={`post-row-${restaurant.fsq_place_id}`}>
      <Text style={styles.rowTitle} numberOfLines={1}>{restaurant.name}</Text>
      <Text style={styles.rowBody} numberOfLines={2}>{restaurant.categories.map((c) => c.name).join(", ")}</Text>
    </Pressable>
  );
}


const styles = StyleSheet.create({
  centered:    { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 12 },
  list:        { padding: 16, gap: 0, backgroundColor: Colors.background },
  separator:   { height: 1, backgroundColor: Colors.background },
  row:         { paddingVertical: 14, paddingHorizontal: 4, gap: 6 },
  rowTitle:    { fontSize: 16, fontWeight: '600', textTransform: 'capitalize', color: Colors.text, },
  rowBody:     { fontSize: 13, color: Colors.textMuted, lineHeight: 18 },
  errorText:   { fontSize: 16, color: Colors.error},
  retryButton: { paddingHorizontal: 24, paddingVertical: 10,
                backgroundColor: Colors.background, borderRadius: 8 },
  retryText:   { fontSize: 15, fontWeight: '600' },
});
