import React from 'react';
import { THEME_OPTIONS } from '../../model/editorConstants';
import { ThemeType } from '../../model/editorTypes';

interface ThemeSelectorProps {
  theme: ThemeType;
  onChangeTheme: (theme: ThemeType) => void;
}

export const ThemeSelector: React.FC<ThemeSelectorProps> = ({ theme, onChangeTheme }) => (
  <section>
    <label className="block text-xs font-medium text-gray-600 dark:text-gray-400 mb-2">エディタテーマ</label>
    <select
      data-testid="theme-select"
      value={theme}
      onChange={(event) => onChangeTheme(event.target.value as ThemeType)}
      className="w-full bg-gray-50 dark:bg-gray-900 border-gray-200 dark:border-gray-700 rounded-lg text-sm p-2.5 border focus:ring-2 focus:ring-indigo-500/20 dark:text-gray-100 font-medium"
    >
      {THEME_OPTIONS.map((option) => (
        <option key={option.value} value={option.value}>
          {option.label}
        </option>
      ))}
    </select>
  </section>
);
