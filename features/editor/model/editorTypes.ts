export type ThemeType =
  | 'dark-plus'
  | 'light-plus'
  | 'monokai'
  | 'solarized-dark'
  | 'github-light'
  | 'night-owl'
  | 'dracula'
  | 'one-dark'
  | 'material-dark'
  | 'tomorrow'
  | 'coy'
  | 'solarized-light'
  | 'material-light'
  | 'prism';

export interface BoxSettings {
  width: number;
  height: number;
  columns: number;
  fontSize: number;
  gap: number;
  lineHeight: number;
  theme: ThemeType;
}

export interface ThemeOption {
  value: ThemeType;
  label: string;
}

export interface SizePreset {
  label: string;
  width: number;
  height: number;
}
