import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { RestaurantListScreen } from '@features/list/RestaurantListScreen';
import { Restaurant } from '@shared/types/Restaurant';
import { RestaurantDetailsScreen } from '@features/details/RestaurantDetailsScreen';
import { Colors } from '@shared/theme/colors';

export type RootStackParams = {
  App: undefined;
};

export type AppStackParams = {
  RestaurantList: undefined;
  RestaurantDetails: { restaurant: Restaurant };
};

const Root = createNativeStackNavigator<RootStackParams>();
const AppStack = createNativeStackNavigator<AppStackParams>();

function AppNavigator() {
  return (
    <AppStack.Navigator>
      <AppStack.Screen name="RestaurantList" component={RestaurantListScreen} />
      <AppStack.Screen name="RestaurantDetails" component={RestaurantDetailsScreen} options={{ headerTitle: "" }} />
    </AppStack.Navigator>
  );
}

export function RootNavigator() {
  return (
    <Root.Navigator 
      screenOptions={{
        headerShown: false,
        contentStyle: {
          backgroundColor: Colors.background
        }
      }}
    >
      <Root.Screen name="App" component={AppNavigator} />
    </Root.Navigator>
  );
}
