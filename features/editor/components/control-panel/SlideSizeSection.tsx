import React from 'react';
import { DIMENSION_BOUNDS, SIZE_PRESETS } from '../../model/editorConstants';
import { BoxSettings } from '../../model/editorTypes';
import { DimensionKey } from '../../utils/layoutMath';
import { DimensionControl } from './DimensionControl';

interface SlideSizeSectionProps {
  settings: BoxSettings;
  isAspectLocked: boolean;
  onToggleAspectLock: (checked: boolean) => void;
  onDimensionChange: (key: DimensionKey, value: number) => void;
  onApplyPreset: (width: number, height: number) => void;
  parseNumberInput: (value: string, fallback: number) => number;
}

export const SlideSizeSection: React.FC<SlideSizeSectionProps> = ({
  settings,
  isAspectLocked,
  onToggleAspectLock,
  onDimensionChange,
  onApplyPreset,
  parseNumberInput,
}) => (
  <section>
    <div className="mb-3 flex items-center justify-between">
      <div className="text-xs font-medium text-gray-600 dark:text-gray-400">スライドサイズ</div>
      <label className="flex items-center gap-2 text-[11px] text-gray-500 dark:text-gray-400">
        <input
          data-testid="aspect-lock"
          type="checkbox"
          checked={isAspectLocked}
          onChange={(event) => onToggleAspectLock(event.target.checked)}
        />
        <span>アスペクト比を固定</span>
      </label>
    </div>

    <div className="space-y-3">
      <DimensionControl
        label="幅"
        value={settings.width}
        rangeTestId="width-range"
        numberTestId="width-number"
        valueTestId="width-value"
        min={DIMENSION_BOUNDS.minWidth}
        max={DIMENSION_BOUNDS.maxWidth}
        onRangeChange={(value) => onDimensionChange('width', value)}
        onNumberChange={(rawValue) => onDimensionChange('width', parseNumberInput(rawValue, settings.width))}
      />
      <DimensionControl
        label="高さ"
        value={settings.height}
        rangeTestId="height-range"
        numberTestId="height-number"
        valueTestId="height-value"
        min={DIMENSION_BOUNDS.minHeight}
        max={DIMENSION_BOUNDS.maxHeight}
        onRangeChange={(value) => onDimensionChange('height', value)}
        onNumberChange={(rawValue) => onDimensionChange('height', parseNumberInput(rawValue, settings.height))}
      />
    </div>

    <div className="mt-4">
      <div className="text-[11px] font-medium text-gray-500 dark:text-gray-400 mb-2">サイズプリセット</div>
      <div className="grid grid-cols-2 gap-2">
        {SIZE_PRESETS.map((preset) => (
          <button
            key={preset.label}
            type="button"
            onClick={() => onApplyPreset(preset.width, preset.height)}
            className="border border-gray-200 dark:border-gray-700 rounded-lg px-2 py-1.5 text-xs text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700/40"
          >
            {preset.label} ({preset.width}×{preset.height})
          </button>
        ))}
      </div>
    </div>
  </section>
);
