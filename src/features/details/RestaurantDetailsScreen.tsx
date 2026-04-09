import {
  Text, View
} from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { AppStackParams } from '@app/RootNavigator';
import { Restaurant } from '@shared/types/Restaurant';

type Props = NativeStackScreenProps<AppStackParams, "RestaurantDetails">;

export function RestaurantDetailsScreen({ route, navigation }: Props) {
  const { restaurant } = route.params;

  return (
  <View>
    <Text>
      Placeholder details screen.
    </Text>
  </View>
  );
}
