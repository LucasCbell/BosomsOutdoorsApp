/**
 * Below are the colors that are used in the app. The colors are defined in the light and dark mode.
 * There are many other ways to style your app. For example, [Nativewind](https://www.nativewind.dev/), [Tamagui](https://tamagui.dev/), [unistyles](https://reactnativeunistyles.vercel.app), etc.
 */

import { Platform } from 'react-native';

// Structured Colors object required by useThemeColor / ThemedView / ThemedText
export const Colors = {
  light: {
    text: '#302319ff',
    background: '#f5f0eb',
    tint: '#6B7C3D',
    icon: '#61432dff',
    tabIconDefault: '#61432dff',
    tabIconSelected: '#6B7C3D',
  },
  dark: {
    text: '#ddddddff',
    background: '#302319ff',
    tint: '#9AAF5F',
    icon: '#9AAF5F',
    tabIconDefault: '#9AAF5F',
    tabIconSelected: '#6B7C3D',
  },
};

export const COLORS = {
  // Background colors
  background: {
    dark: '#302319ff',
    lighter: '#61432dff',
  },
  // Text colors
  text: {
    primary: '#6B7C3D',
    secondary: '#9AAF5F',
    light: '#ddddddff',
  },
  // UI elements
  border: '#61432dff',
  tabBar: '#f8f8f8',
};

export const SPACING = {
  xs: 8,
  sm: 12,
  md: 16,
  lg: 20,
  xl: 24,
};

export const BORDER_RADIUS = {
  small: 8,
  medium: 12,
  large: 28,
};

export const Fonts = Platform.select({
  ios: {
    /** iOS `UIFontDescriptorSystemDesignDefault` */
    sans: 'system-ui',
    /** iOS `UIFontDescriptorSystemDesignSerif` */
    serif: 'ui-serif',
    /** iOS `UIFontDescriptorSystemDesignRounded` */
    rounded: 'ui-rounded',
    /** iOS `UIFontDescriptorSystemDesignMonospaced` */
    mono: 'ui-monospace',
  },
  default: {
    sans: 'normal',
    serif: 'serif',
    rounded: 'normal',
    mono: 'monospace',
  },
  web: {
    sans: "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif",
    serif: "Georgia, 'Times New Roman', serif",
    rounded: "'SF Pro Rounded', 'Hiragino Maru Gothic ProN', Meiryo, 'MS PGothic', sans-serif",
    mono: "SFMono-Regular, Menlo, Monaco, Consolas, 'Liberation Mono', 'Courier New', monospace",
  },
});
