import { Platform } from 'react-native';

const tintColorLight = '#FF8A65'; // soft coral
const tintColorDark = '#FFE0B2';  // warm peach

export const Colors = {
  light: {
    text: '#4E342E',            // warm brown
    background: '#FFF8F0',      // soft cream
    tint: tintColorLight,
    icon: '#8D6E63',            // muted cocoa
    tabIconDefault: '#BCAAA4',
    tabIconSelected: tintColorLight,
    accent: '#FFD54F',          // sunny yellow
    border: '#F3E5AB',
    card: '#FFFFFF',
    error: '#E57373',           // soft red
    success: '#81C784',         // gentle green
  },
  dark: {
    text: '#FFE0B2',
    background: '#3E2723',      // deep brown
    tint: tintColorDark,
    icon: '#BCAAA4',
    tabIconDefault: '#BCAAA4',
    tabIconSelected: tintColorDark,
    border: '#5D4037',
    card: '#4E342E',
    error: '#EF9A9A',
    success: '#A5D6A7',
  },
};

export const Fonts = Platform.select({
  ios: {
    sans: 'system-ui',
    serif: 'ui-serif',
    rounded: 'ui-rounded',
    mono: 'ui-monospace',
  },
  android: {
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
  default: {
    sans: 'normal',
    serif: 'serif',
    rounded: 'normal',
    mono: 'monospace',
  },
});

export const Spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 40,
};

export const Radius = {
  sm: 6,
  md: 12,
  lg: 20,
  xl: 30,
  pill: 999,
};

export const Shadows = {
  light: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.06,
    shadowRadius: 2,
    elevation: 2,
  },
  medium: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 4,
  },
  heavy: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 6,
    elevation: 6,
  },
};

export const fontSizes = {
  xs: 12,
  sm: 14,
  md: 16,
  lg: 20,
  xl: 24,
  xxl: 32,
  title: 36,
  hero: 48,
};

export const Theme = {
  Colors,
  Fonts,
  Spacing,
  Radius,
  Shadows,
  fontSizes,
};