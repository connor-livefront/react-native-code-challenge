import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { RestaurantListScreen } from '@features/list/RestaurantListScreen';

export type RootStackParams = {
  App: undefined;
};

export type AppStackParams = {
  RestaurantList: undefined;
};

const Root = createNativeStackNavigator<RootStackParams>();
const AppStack = createNativeStackNavigator<AppStackParams>();

function AppNavigator() {
  return (
    <AppStack.Navigator>
      <AppStack.Screen name="RestaurantList" component={RestaurantListScreen} />
    </AppStack.Navigator>
  );
}

export function RootNavigator() {
  return (
    <Root.Navigator screenOptions={{ headerShown: false }}>
      <Root.Screen name="App" component={AppNavigator} />
    </Root.Navigator>
  );
}
