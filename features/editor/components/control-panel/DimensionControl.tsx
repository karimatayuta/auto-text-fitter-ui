import React from 'react';

interface DimensionControlProps {
  label: string;
  value: number;
  rangeTestId: string;
  numberTestId: string;
  valueTestId: string;
  min: number;
  max: number;
  onRangeChange: (value: number) => void;
  onNumberChange: (rawValue: string) => void;
}

export const DimensionControl: React.FC<DimensionControlProps> = ({
  label,
  value,
  rangeTestId,
  numberTestId,
  valueTestId,
  min,
  max,
  onRangeChange,
  onNumberChange,
}) => (
  <div>
    <label className="block text-[11px] text-gray-500 dark:text-gray-400 mb-2">
      {label} (px): <span data-testid={valueTestId}>{value}</span>
    </label>
    <input
      data-testid={rangeTestId}
      type="range"
      min={min}
      max={max}
      step={1}
      value={value}
      onChange={(event) => onRangeChange(Number(event.target.value))}
      className="w-full h-1.5 bg-gray-200 dark:bg-gray-700 rounded-lg appearance-none cursor-pointer accent-indigo-600"
    />
    <input
      data-testid={numberTestId}
      type="number"
      min={min}
      max={max}
      value={value}
      onChange={(event) => onNumberChange(event.target.value)}
      className="mt-2 w-full bg-gray-50 dark:bg-gray-900 border-gray-200 dark:border-gray-700 rounded-lg text-sm p-2 border focus:ring-2 focus:ring-indigo-500/20 dark:text-gray-100"
    />
  </div>
);
