import {
  Button,
} from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { AppStackParams } from '@app/RootNavigator';

type Props = NativeStackScreenProps<AppStackParams, "RestaurantList">;

export function RestaurantListScreen({ route }: Props) {
  return (
    <Button
      title="List Screen"
    />
  );
}
