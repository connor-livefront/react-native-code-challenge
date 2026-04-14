const TEST_SAFE_AREA_INSETS = {
  top: 44,
  bottom: 34,
  left: 0,
  right: 0,
};

// Mock react-native-safe-area-context
jest.mock("react-native-safe-area-context", () => ({
  useSafeAreaInsets: () => TEST_SAFE_AREA_INSETS,
}));

// Mock Appearance API
jest.mock("react-native/Libraries/Utilities/Appearance", () => ({
  getColorScheme: jest.fn(() => "light"),
  addChangeListener: jest.fn(() => ({ remove: jest.fn() })),
}));

// Mock expo-status-bar
jest.mock("expo-status-bar", () => ({
  StatusBar: ({ style }: any) => {
    const { View } = jest.requireActual("react-native");
    const React = jest.requireActual("react");
    return React.createElement(View, {
      testID: "mock-status-bar",
      style: { statusBarStyle: style },
    });
  },
}));

// Mock AsyncStorage
jest.mock("@react-native-async-storage/async-storage", () => ({
  getItem: jest.fn(() => Promise.resolve(null)),
  setItem: jest.fn(() => Promise.resolve()),
  removeItem: jest.fn(() => Promise.resolve()),
  clear: jest.fn(() => Promise.resolve()),
}));
