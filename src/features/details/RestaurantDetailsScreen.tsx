import {
  Linking, Pressable, ScrollView, StyleSheet, Text, View
} from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { AppStackParams } from '@app/RootNavigator';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Colors } from '@shared/theme/colors';

type Props = NativeStackScreenProps<AppStackParams, "RestaurantDetails">;

/**
 * Display information about the selected restaurant.
 */
export function RestaurantDetailsScreen({ route }: Props) {
  const insets = useSafeAreaInsets();
  const { restaurant } = route.params;

  return (
    <ScrollView
      contentContainerStyle={[
        styles.container,
        { paddingBottom: insets.bottom }
        ]}
      >

      {/* Restaurant name with categories */}
      <View style={styles.header}>
        <Text style={styles.name}>{restaurant.name}</Text>
        <Text style={styles.categories}>
          {restaurant.categories.map(c => c.name).join(' · ')}
        </Text>
      </View>

      <View style={styles.divider} />

      {/* Address */}
      <DetailSection label="Address">
        <Text style={styles.infoText}>{restaurant.location.formatted_address}</Text>
      </DetailSection>

      {/* Phone */}
      {restaurant.tel && (
        <DetailSection label="Phone">
          <Pressable onPress={() => Linking.openURL(`tel:${restaurant.tel}`)}>
            <Text style={styles.link}>{restaurant.tel}</Text>
          </Pressable>
        </DetailSection>
      )}

      {/* Website */}
      {restaurant.website && (
        <DetailSection label="Website">
          <Pressable onPress={() => Linking.openURL(restaurant.website!)}>
            <Text style={styles.link} numberOfLines={1}>{restaurant.website}</Text>
          </Pressable>
        </DetailSection>
      )}

    </ScrollView>
  );
}

/**
 * Reusable component to display one detail.
 */
function DetailSection({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <View style={styles.section}>
      <Text style={styles.sectionLabel}>{label}</Text>
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  container:     { padding: 20, gap: 0, backgroundColor: Colors.background },
  header:        { gap: 6, marginBottom: 20 },
  name:          { fontSize: 26, fontWeight: '700', color: Colors.text },
  categories:    { fontSize: 14, color: Colors.textMuted },
  divider:       { height: 1, backgroundColor: Colors.border, marginBottom: 8 },
  section:       { paddingVertical: 14, gap: 4,
                   borderBottomWidth: 1, borderBottomColor: Colors.border },
  sectionLabel:  { fontSize: 11, fontWeight: '600', color: Colors.textMuted,
                   textTransform: 'uppercase', letterSpacing: 0.8 },
  infoText:      { fontSize: 15, color: Colors.text, lineHeight: 22 },
  link:          { fontSize: 15, color: Colors.accent },
});