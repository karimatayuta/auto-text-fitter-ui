import React from 'react';
import { DIMENSION_BOUNDS, SIZE_PRESETS, THEME_OPTIONS } from '../model/editorConstants';
import { BoxSettings, ThemeType } from '../model/editorTypes';
import { DimensionKey, getSyncedDimensions } from '../utils/layoutMath';

interface ControlPanelProps {
  settings: BoxSettings;
  setSettings: React.Dispatch<React.SetStateAction<BoxSettings>>;
}

const parseNumberInput = (value: string, fallback: number): number => {
  const parsed = Number.parseInt(value, 10);
  return Number.isFinite(parsed) ? parsed : fallback;
};

export const ControlPanel: React.FC<ControlPanelProps> = ({
  settings,
  setSettings,
}) => {
  const [isAspectLocked, setIsAspectLocked] = React.useState(true);

  const updateSettings = <K extends keyof BoxSettings>(key: K, value: BoxSettings[K]) => {
    setSettings((previous) => ({ ...previous, [key]: value }));
  };

  const handleDimensionChange = (key: DimensionKey, value: number) => {
    setSettings((previous) => ({
      ...previous,
      ...getSyncedDimensions(previous, key, value, isAspectLocked, DIMENSION_BOUNDS),
    }));
  };

  const applyPreset = (width: number, height: number) => {
    setSettings((previous) => ({ ...previous, width, height }));
  };

  return (
    <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 flex flex-col gap-6 transition-colors duration-300">
      <h2 className="text-sm font-bold text-gray-400 dark:text-gray-500 uppercase tracking-widest">レイアウト & テーマ設定</h2>

      <div className="space-y-4">
        <section>
          <label className="block text-xs font-medium text-gray-600 dark:text-gray-400 mb-2">エディタテーマ</label>
          <select
            data-testid="theme-select"
            value={settings.theme}
            onChange={(event) => updateSettings('theme', event.target.value as ThemeType)}
            className="w-full bg-gray-50 dark:bg-gray-900 border-gray-200 dark:border-gray-700 rounded-lg text-sm p-2.5 border focus:ring-2 focus:ring-indigo-500/20 dark:text-gray-100 font-medium"
          >
            {THEME_OPTIONS.map((theme) => (
              <option key={theme.value} value={theme.value}>
                {theme.label}
              </option>
            ))}
          </select>
        </section>

        <section>
          <div className="mb-3 flex items-center justify-between">
            <div className="text-xs font-medium text-gray-600 dark:text-gray-400">スライドサイズ</div>
            <label className="flex items-center gap-2 text-[11px] text-gray-500 dark:text-gray-400">
              <input
                data-testid="aspect-lock"
                type="checkbox"
                checked={isAspectLocked}
                onChange={(event) => setIsAspectLocked(event.target.checked)}
              />
              <span>アスペクト比を固定</span>
            </label>
          </div>

          <div className="space-y-3">
            <div>
              <label className="block text-[11px] text-gray-500 dark:text-gray-400 mb-2">
                幅 (px): <span data-testid="width-value">{settings.width}</span>
              </label>
              <input
                data-testid="width-range"
                type="range"
                min={DIMENSION_BOUNDS.minWidth}
                max={DIMENSION_BOUNDS.maxWidth}
                step={1}
                value={settings.width}
                onChange={(event) => handleDimensionChange('width', Number(event.target.value))}
                className="w-full h-1.5 bg-gray-200 dark:bg-gray-700 rounded-lg appearance-none cursor-pointer accent-indigo-600"
              />
              <input
                data-testid="width-number"
                type="number"
                min={DIMENSION_BOUNDS.minWidth}
                max={DIMENSION_BOUNDS.maxWidth}
                value={settings.width}
                onChange={(event) => handleDimensionChange('width', parseNumberInput(event.target.value, settings.width))}
                className="mt-2 w-full bg-gray-50 dark:bg-gray-900 border-gray-200 dark:border-gray-700 rounded-lg text-sm p-2 border focus:ring-2 focus:ring-indigo-500/20 dark:text-gray-100"
              />
            </div>

            <div>
              <label className="block text-[11px] text-gray-500 dark:text-gray-400 mb-2">
                高さ (px): <span data-testid="height-value">{settings.height}</span>
              </label>
              <input
                data-testid="height-range"
                type="range"
                min={DIMENSION_BOUNDS.minHeight}
                max={DIMENSION_BOUNDS.maxHeight}
                step={1}
                value={settings.height}
                onChange={(event) => handleDimensionChange('height', Number(event.target.value))}
                className="w-full h-1.5 bg-gray-200 dark:bg-gray-700 rounded-lg appearance-none cursor-pointer accent-indigo-600"
              />
              <input
                data-testid="height-number"
                type="number"
                min={DIMENSION_BOUNDS.minHeight}
                max={DIMENSION_BOUNDS.maxHeight}
                value={settings.height}
                onChange={(event) => handleDimensionChange('height', parseNumberInput(event.target.value, settings.height))}
                className="mt-2 w-full bg-gray-50 dark:bg-gray-900 border-gray-200 dark:border-gray-700 rounded-lg text-sm p-2 border focus:ring-2 focus:ring-indigo-500/20 dark:text-gray-100"
              />
            </div>
          </div>

          <div className="mt-4">
            <div className="text-[11px] font-medium text-gray-500 dark:text-gray-400 mb-2">サイズプリセット</div>
            <div className="grid grid-cols-2 gap-2">
              {SIZE_PRESETS.map((preset) => (
                <button
                  key={preset.label}
                  type="button"
                  onClick={() => applyPreset(preset.width, preset.height)}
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
              data-testid="column-select"
              value={settings.columns}
              onChange={(event) => updateSettings('columns', Number.parseInt(event.target.value, 10))}
              className="w-full bg-gray-50 dark:bg-gray-900 border-gray-200 dark:border-gray-700 rounded-lg text-sm p-2 border focus:ring-2 focus:ring-indigo-500/20 dark:text-gray-100"
            >
              {[1, 2, 3, 4].map((count) => (
                <option key={count} value={count}>
                  {count}段
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-600 dark:text-gray-400 mb-1">フォント</label>
            <input
              data-testid="font-size-input"
              type="number"
              min="8"
              max="72"
              value={settings.fontSize}
              onChange={(event) => updateSettings('fontSize', Number.parseInt(event.target.value, 10))}
              className="w-full bg-gray-50 dark:bg-gray-900 border-gray-200 dark:border-gray-700 rounded-lg text-sm p-2 border focus:ring-2 focus:ring-indigo-500/20 dark:text-gray-100"
            />
          </div>
        </section>

        <div>
          <label className="block text-xs font-medium text-gray-600 dark:text-gray-400 mb-1">段間の隙間 (px)</label>
          <input
            data-testid="column-gap-input"
            type="number"
            min="0"
            max="100"
            value={settings.gap}
            onChange={(event) => updateSettings('gap', Number.parseInt(event.target.value, 10))}
            className="w-full bg-gray-50 dark:bg-gray-900 border-gray-200 dark:border-gray-700 rounded-lg text-sm p-2 border focus:ring-2 focus:ring-indigo-500/20 dark:text-gray-100"
          />
        </div>
      </div>

    </div>
  );
};
