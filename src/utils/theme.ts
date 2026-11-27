export type ThemeMode = 'light' | 'dark';

export const THEME_STORAGE_KEY = 'sakhi_saheli_theme_v1';

export function resolveInitialTheme(
  stored: string | null | undefined,
  systemPrefersDark: boolean
): ThemeMode {
  if (stored === 'dark') return 'dark';
  if (stored === 'light') return 'light';
  return systemPrefersDark ? 'dark' : 'light';
}

export function toggleThemeMode(current: ThemeMode): ThemeMode {
  return current === 'dark' ? 'light' : 'dark';
}
