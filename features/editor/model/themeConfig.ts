import { CSSProperties } from 'react';
import {
  coy,
  dracula,
  ghcolors,
  materialDark,
  materialLight,
  nightOwl,
  oneDark,
  prism,
  solarizedDarkAtom,
  solarizedlight,
  tomorrow,
  vs,
  vscDarkPlus,
  xonokai,
} from 'react-syntax-highlighter/dist/esm/styles/prism';
import { ThemeType } from './editorTypes';

type CodeThemeStyle = Record<string, CSSProperties>;

export interface ThemeVisualConfig {
  backgroundColor: string;
  textColor: string;
  codeStyle: CodeThemeStyle;
}

export const THEME_VISUALS: Record<ThemeType, ThemeVisualConfig> = {
  'dark-plus': { backgroundColor: '#1E1E1E', textColor: '#D4D4D4', codeStyle: vscDarkPlus },
  'light-plus': { backgroundColor: '#FFFFFF', textColor: '#000000', codeStyle: vs },
  'monokai': { backgroundColor: '#272822', textColor: '#F8F8F2', codeStyle: xonokai },
  'solarized-dark': { backgroundColor: '#002B36', textColor: '#839496', codeStyle: solarizedDarkAtom },
  'github-light': { backgroundColor: '#F6F8FA', textColor: '#24292E', codeStyle: ghcolors },
  'night-owl': { backgroundColor: '#011627', textColor: '#D6DEEB', codeStyle: nightOwl },
  dracula: { backgroundColor: '#282A36', textColor: '#F8F8F2', codeStyle: dracula },
  'one-dark': { backgroundColor: '#282C34', textColor: '#ABB2BF', codeStyle: oneDark },
  'material-dark': { backgroundColor: '#263238', textColor: '#EEFFFF', codeStyle: materialDark },
  tomorrow: { backgroundColor: '#1D1F21', textColor: '#C5C8C6', codeStyle: tomorrow },
  coy: { backgroundColor: '#F8F8F8', textColor: '#93A1A1', codeStyle: coy },
  'solarized-light': { backgroundColor: '#FDF6E3', textColor: '#657B83', codeStyle: solarizedlight },
  'material-light': { backgroundColor: '#FAFAFA', textColor: '#263238', codeStyle: materialLight },
  prism: { backgroundColor: '#F8F8F8', textColor: '#000000', codeStyle: prism },
};
