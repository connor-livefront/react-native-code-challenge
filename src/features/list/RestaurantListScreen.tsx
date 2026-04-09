import {
  ActivityIndicator, Button, Pressable, StyleSheet, Text, View
} from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { AppStackParams } from '@app/RootNavigator';
import { useRestaurants } from '@shared/hooks/useRestaurants';

type Props = NativeStackScreenProps<AppStackParams, "RestaurantList">;

export function RestaurantListScreen({ route }: Props) {
  const { data: restaurants, isLoading, isError, refetch } = useRestaurants();

  if (isLoading) {
    return (
      <View style={styles.centered}>
        <ActivityIndicator testID="loading-indicator" size="large" />
      </View>
    );
  }

  if (isError || !restaurants) {
    return (
      <View style={styles.centered}>
        <Text style={styles.errorText}>Failed to load posts.</Text>
        <Pressable onPress={() => refetch()} style={styles.retryButton}>
          <Text style={styles.retryText}>Retry</Text>
        </Pressable>
      </View>
    );
  }

  return (
    <Button
      title="Loaded placeholder" // todo
    />
  );
}

const styles = StyleSheet.create({
  centered:    { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 12 },
  list:        { padding: 16, gap: 0 },
  separator:   { height: 1, backgroundColor: '#e5e5e5' },
  row:         { paddingVertical: 14, paddingHorizontal: 4, gap: 6 },
  rowTitle:    { fontSize: 16, fontWeight: '600', textTransform: 'capitalize' },
  rowBody:     { fontSize: 13, color: '#666', lineHeight: 18 },
  errorText:   { fontSize: 16, color: '#c00' },
  retryButton: { paddingHorizontal: 24, paddingVertical: 10,
                 backgroundColor: '#eee', borderRadius: 8 },
  retryText:   { fontSize: 15, fontWeight: '600' },
});
