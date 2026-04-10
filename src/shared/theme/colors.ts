import { DarkTheme, DefaultTheme } from "@react-navigation/native";
import { Appearance, useColorScheme } from "react-native";

// Use current system color scheme
// TODO: This won't update if theme is changed while the app is running.
const colorScheme = Appearance.getColorScheme() ?? "light"; 

const ColorValues = {
  light: {
    ...DefaultTheme.colors,
    background:  '#ffffff',
    surface:     '#f5f5f5',
    text:        '#000000',
    textMuted:   '#888888',
    accent:      '#007AFF',
    error:       '#c00000',
    border:      '#e5e5e5',
  },
  dark: {
    ...DarkTheme.colors,
    background:  '#000000',
    surface:     '#1c1c1e',
    text:        '#ffffff',
    textMuted:   '#aaaaaa',
    accent:      '#0a84ff',
    error:       '#c00000',
    border:      '#2c2c2e',
  }
}

export const Colors = {
  ...ColorValues[colorScheme],
  background: ColorValues[colorScheme].background,
  surface:    ColorValues[colorScheme].surface,
  text:       ColorValues[colorScheme].text,
  textMuted:  ColorValues[colorScheme].textMuted,
  accent:     ColorValues[colorScheme].accent,
  error:      ColorValues[colorScheme].error,
  border:     ColorValues[colorScheme].border,
}
