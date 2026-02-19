import React from 'react';
import { BoxSettings } from '../model/editorTypes';
import { DimensionKey, getSyncedDimensions } from '../utils/layoutMath';
import { ThemeSelector } from './control-panel/ThemeSelector';
import { SlideSizeSection } from './control-panel/SlideSizeSection';
import { TypographySection } from './control-panel/TypographySection';
import { DIMENSION_BOUNDS } from '../model/editorConstants';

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
        <ThemeSelector theme={settings.theme} onChangeTheme={(value) => updateSettings('theme', value)} />
        <SlideSizeSection
          settings={settings}
          isAspectLocked={isAspectLocked}
          onToggleAspectLock={setIsAspectLocked}
          onDimensionChange={handleDimensionChange}
          onApplyPreset={applyPreset}
          parseNumberInput={parseNumberInput}
        />
        <TypographySection
          settings={settings}
          onChangeColumns={(value) => updateSettings('columns', value)}
          onChangeFontSize={(value) => updateSettings('fontSize', value)}
          onChangeGap={(value) => updateSettings('gap', value)}
        />
      </div>

    </div>
  );
};
