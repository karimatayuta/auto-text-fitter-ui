import { BoxSettings, SizePreset, ThemeOption } from './editorTypes';

/**
 * 初期表示時に挙動確認しやすいよう、見出し・リスト・コードを含むテキストを与える。
 * Markdownレンダリング、段組み、シンタックスハイライトの回帰確認を同時に行える。
 */
export const INITIAL_TEXT = `# Markdown プレビューのテスト

このツールは **Markdown** に対応しています。
VS Codeのようなテーマを選択して、スライドの見た目を一瞬で切り替えられます。

## 特徴
1. **シンタックスハイライト**: コードも美しく表示
2. **自動レイアウト**: 指定サイズに自動調整
3. **画像保存**: プレビューをJPGで出力

\`\`\`javascript
// コードブロックの例
function helloWorld() {
  console.log("AutoSlide Text Fitterへようこそ！");
  return true;
}
\`\`\`

> 文章を調整して、プレビューをそのまま画像として保存できます。

---
*箇条書きの例*
- デザインの自動化
- コンテンツへの集中
- 効率的な資料作成`;

export const DEFAULT_SETTINGS: BoxSettings = {
  width: 800,
  height: 450,
  columns: 2,
  fontSize: 16,
  gap: 30,
  lineHeight: 1.6,
  theme: 'dark-plus',
};

export const THEME_OPTIONS: ThemeOption[] = [
  { value: 'dark-plus', label: 'Dark+ (Default)' },
  { value: 'light-plus', label: 'Light+ (Default)' },
  { value: 'monokai', label: 'Monokai' },
  { value: 'solarized-dark', label: 'Solarized Dark' },
  { value: 'github-light', label: 'GitHub Light' },
  { value: 'night-owl', label: 'Night Owl' },
  { value: 'dracula', label: 'Dracula' },
  { value: 'one-dark', label: 'One Dark' },
  { value: 'material-dark', label: 'Material Dark' },
  { value: 'tomorrow', label: 'Tomorrow' },
  { value: 'coy', label: 'Coy (Soft)' },
  { value: 'solarized-light', label: 'Solarized Light' },
  { value: 'material-light', label: 'Material Light' },
  { value: 'prism', label: 'Prism (Soft Light)' },
];

export const SIZE_PRESETS: SizePreset[] = [
  { label: '16:9', width: 1280, height: 720 },
  { label: '4:3', width: 1280, height: 960 },
  { label: '1:1', width: 900, height: 900 },
  { label: '3:4', width: 810, height: 1080 },
];

export const DIMENSION_BOUNDS = {
  minWidth: 320,
  maxWidth: 2560,
  minHeight: 200,
  maxHeight: 1800,
} as const;
