import type { SwipeTutorialTheme } from './types';

export const DEFAULT_THEME: SwipeTutorialTheme = {
  backdropColor: 'rgba(8, 10, 16, 0.78)',
  cardColor: '#FFFFFF',
  cardBorderColor: 'rgba(255, 255, 255, 0.9)',
  textColor: '#FFFFFF',
  accentColor: '#4F8CFF',
  buttonColor: '#FFFFFF',
  buttonTextColor: '#0B0D12',
};

/**
 * Merges overrides onto the default theme. Fields that are `undefined` keep
 * their default, so `theme={{ accentColor: props.color }}` with no color
 * passed still renders the default accent instead of no color at all.
 */
export function resolveTheme(
  overrides?: Partial<SwipeTutorialTheme>,
): SwipeTutorialTheme {
  const theme = { ...DEFAULT_THEME };
  if (overrides) {
    for (const name of Object.keys(DEFAULT_THEME) as Array<keyof SwipeTutorialTheme>) {
      const value = overrides[name];
      if (value !== undefined) {
        theme[name] = value;
      }
    }
  }
  return theme;
}
