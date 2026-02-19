import React from 'react';
import { BoxSettings, ThemeType } from '../types';

interface ControlPanelProps {
  settings: BoxSettings;
  setSettings: React.Dispatch<React.SetStateAction<BoxSettings>>;
  onOptimize: () => void;
  isOptimizing: boolean;
}

type DimensionInputKey = 'width' | 'height';

interface Preset {
  label: string;
  width: number;
  height: number;
}

const PRESETS: Preset[] = [
  { label: '16:9', width: 1280, height: 720 },
  { label: '4:3', width: 1280, height: 960 },
  { label: '1:1', width: 900, height: 900 },
  { label: '3:4', width: 810, height: 1080 },
];

const THEMES: { value: ThemeType; label: string }[] = [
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

const ControlPanel: React.FC<ControlPanelProps> = ({
  settings,
  setSettings,
  onOptimize,
  isOptimizing,
}) => {
  const [isAspectLocked, setIsAspectLocked] = React.useState(true);

  const clamp = (value: number, min: number, max: number, fallback: number) => {
    if (!Number.isFinite(value)) {
      return fallback;
    }
    return Math.max(min, Math.min(max, value));
  };

  const handleSizeChange = (key: DimensionInputKey, value: number) => {
    setSettings((prev) => {
      if (key === 'width') {
        const width = clamp(value, 320, 2560, prev.width);
        if (!isAspectLocked) {
          return { ...prev, width };
        }
        const ratio = prev.width / prev.height;
        const height = clamp(Math.round(width / ratio), 200, 1800, prev.height);
        return { ...prev, width, height };
      }

      const height = clamp(value, 200, 1800, prev.height);
      if (!isAspectLocked) {
        return { ...prev, height };
      }
      const ratio = prev.width / prev.height;
      const width = clamp(Math.round(height * ratio), 320, 2560, prev.width);
      return { ...prev, width, height };
    });
  };

  const handleChange = (key: keyof BoxSettings, value: any) => {
    setSettings((prev) => ({ ...prev, [key]: value }));
  };

  const applyPreset = (preset: Preset) => {
    setSettings((prev) => ({
      ...prev,
      width: preset.width,
      height: preset.height,
    }));
  };

  return (
    <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 flex flex-col gap-6 transition-colors duration-300">
      <h2 className="text-sm font-bold text-gray-400 dark:text-gray-500 uppercase tracking-widest">レイアウト & テーマ設定</h2>

      <div className="space-y-4">
        <section>
          <label className="block text-xs font-medium text-gray-600 dark:text-gray-400 mb-2">エディタテーマ</label>
          <select
            value={settings.theme}
            onChange={(e) => handleChange('theme', e.target.value as ThemeType)}
            className="w-full bg-gray-50 dark:bg-gray-900 border-gray-200 dark:border-gray-700 rounded-lg text-sm p-2.5 border focus:ring-2 focus:ring-indigo-500/20 dark:text-gray-100 font-medium"
          >
            {THEMES.map((t) => (
              <option key={t.value} value={t.value}>
                {t.label}
              </option>
            ))}
          </select>
        </section>

        <section>
          <div className="mb-3 flex items-center justify-between">
            <div className="text-xs font-medium text-gray-600 dark:text-gray-400">スライドサイズ</div>
            <label className="flex items-center gap-2 text-[11px] text-gray-500 dark:text-gray-400">
              <input
                type="checkbox"
                checked={isAspectLocked}
                onChange={(e) => setIsAspectLocked(e.target.checked)}
              />
              <span>アスペクト比を固定</span>
            </label>
          </div>

          <div className="space-y-3">
            <div>
              <label className="block text-[11px] text-gray-500 dark:text-gray-400 mb-2">幅 (px): {settings.width}</label>
              <input
                type="range"
                min={320}
                max={2560}
                step={1}
                value={settings.width}
                onChange={(e) => handleSizeChange('width', Number(e.target.value))}
                className="w-full h-1.5 bg-gray-200 dark:bg-gray-700 rounded-lg appearance-none cursor-pointer accent-indigo-600"
              />
              <input
                type="number"
                min={320}
                max={2560}
                value={settings.width}
                onChange={(e) => handleSizeChange('width', parseInt(e.target.value, 10))}
                className="mt-2 w-full bg-gray-50 dark:bg-gray-900 border-gray-200 dark:border-gray-700 rounded-lg text-sm p-2 border focus:ring-2 focus:ring-indigo-500/20 dark:text-gray-100"
              />
            </div>
            <div>
              <label className="block text-[11px] text-gray-500 dark:text-gray-400 mb-2">高さ (px): {settings.height}</label>
              <input
                type="range"
                min={200}
                max={1800}
                step={1}
                value={settings.height}
                onChange={(e) => handleSizeChange('height', Number(e.target.value))}
                className="w-full h-1.5 bg-gray-200 dark:bg-gray-700 rounded-lg appearance-none cursor-pointer accent-indigo-600"
              />
              <input
                type="number"
                min={200}
                max={1800}
                value={settings.height}
                onChange={(e) => handleSizeChange('height', parseInt(e.target.value, 10))}
                className="mt-2 w-full bg-gray-50 dark:bg-gray-900 border-gray-200 dark:border-gray-700 rounded-lg text-sm p-2 border focus:ring-2 focus:ring-indigo-500/20 dark:text-gray-100"
              />
            </div>
          </div>

          <div className="mt-4">
            <div className="text-[11px] font-medium text-gray-500 dark:text-gray-400 mb-2">サイズプリセット</div>
            <div className="grid grid-cols-2 gap-2">
              {PRESETS.map((preset) => (
                <button
                  key={preset.label}
                  type="button"
                  onClick={() => applyPreset(preset)}
                  className="border border-gray-200 dark:border-gray-700 rounded-lg px-2 py-1.5 text-xs text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700/40"
                >
                  {preset.label} ({preset.width}×{preset.height})
                </button>
              ))}
            </div>
          </div>
        </section>

        <section className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-medium text-gray-600 dark:text-gray-400 mb-1">段組み</label>
            <select
              value={settings.columns}
              onChange={(e) => handleChange('columns', parseInt(e.target.value))}
              className="w-full bg-gray-50 dark:bg-gray-900 border-gray-200 dark:border-gray-700 rounded-lg text-sm p-2 border focus:ring-2 focus:ring-indigo-500/20 dark:text-gray-100"
            >
              {[1, 2, 3, 4].map((n) => (
                <option key={n} value={n}>
                  {n}段
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-600 dark:text-gray-400 mb-1">フォント</label>
            <input
              type="number"
              min="8"
              max="72"
              value={settings.fontSize}
              onChange={(e) => handleChange('fontSize', parseInt(e.target.value))}
              className="w-full bg-gray-50 dark:bg-gray-900 border-gray-200 dark:border-gray-700 rounded-lg text-sm p-2 border focus:ring-2 focus:ring-indigo-500/20 dark:text-gray-100"
            />
          </div>
        </section>

        <div>
          <label className="block text-xs font-medium text-gray-600 dark:text-gray-400 mb-1">段間の隙間 (px)</label>
          <input
            type="number"
            min="0"
            max="100"
            value={settings.gap}
            onChange={(e) => handleChange('gap', parseInt(e.target.value))}
            className="w-full bg-gray-50 dark:bg-gray-900 border-gray-200 dark:border-gray-700 rounded-lg text-sm p-2 border focus:ring-2 focus:ring-indigo-500/20 dark:text-gray-100"
          />
        </div>
      </div>

      <button
        onClick={onOptimize}
        disabled={isOptimizing}
        className={`w-full py-3 px-4 rounded-xl font-bold text-sm text-white transition-all transform active:scale-[0.98] ${
          isOptimizing
            ? 'bg-indigo-400 cursor-not-allowed opacity-50'
            : 'bg-indigo-600 hover:bg-indigo-700 shadow-lg shadow-indigo-500/20'
        }`}
      >
        {isOptimizing ? (
          <span className="flex items-center justify-center gap-2">
            <svg className="animate-spin h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            最適化中...
          </span>
        ) : (
          'AIで文章を最適化'
        )}
      </button>
    </div>
  );
};

export default ControlPanel;
