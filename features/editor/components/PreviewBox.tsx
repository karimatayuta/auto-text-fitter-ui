import React from 'react';
import { BoxSettings } from '../model/editorTypes';
import { THEME_VISUALS } from '../model/themeConfig';
import { PreviewCanvas } from './preview/PreviewCanvas';
import { PreviewMetadata } from './preview/PreviewMetadata';

interface PreviewBoxProps {
  text: string;
  settings: BoxSettings;
  scale?: number;
}

export const PreviewBox: React.FC<PreviewBoxProps> = ({ text, settings, scale = 1 }) => {
  const theme = THEME_VISUALS[settings.theme] ?? THEME_VISUALS['dark-plus'];

  return (
    <div className="flex flex-col items-center">
      <PreviewCanvas text={text} settings={settings} scale={scale} theme={theme} />
      <PreviewMetadata settings={settings} />
    </div>
  );
};
