import React from 'react';
import { BoxSettings } from '../../model/editorTypes';

interface TypographySectionProps {
  settings: BoxSettings;
  onChangeColumns: (value: number) => void;
  onChangeFontSize: (value: number) => void;
  onChangeGap: (value: number) => void;
}

export const TypographySection: React.FC<TypographySectionProps> = ({
  settings,
  onChangeColumns,
  onChangeFontSize,
  onChangeGap,
}) => (
  <>
    <section className="grid grid-cols-2 gap-4">
      <div>
        <label className="block text-xs font-medium text-gray-600 dark:text-gray-400 mb-1">段組み</label>
        <select
          data-testid="column-select"
          value={settings.columns}
          onChange={(event) => onChangeColumns(Number.parseInt(event.target.value, 10))}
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
          onChange={(event) => onChangeFontSize(Number.parseInt(event.target.value, 10))}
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
        onChange={(event) => onChangeGap(Number.parseInt(event.target.value, 10))}
        className="w-full bg-gray-50 dark:bg-gray-900 border-gray-200 dark:border-gray-700 rounded-lg text-sm p-2 border focus:ring-2 focus:ring-indigo-500/20 dark:text-gray-100"
      />
    </div>
  </>
);
