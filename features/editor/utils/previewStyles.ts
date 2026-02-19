import { CSSProperties } from 'react';
import { BoxSettings } from '../model/editorTypes';

export const buildPreviewContentStyle = (
  settings: BoxSettings,
  textColor: string,
): CSSProperties => ({
  width: '100%',
  height: '100%',
  columnCount: settings.columns,
  columnGap: `${settings.gap}px`,
  fontSize: `${settings.fontSize}px`,
  lineHeight: settings.lineHeight,
  columnFill: 'auto',
  wordBreak: 'break-all',
  overflowWrap: 'break-word',
  color: textColor,
});

export const buildPreviewWrapperStyle = (
  settings: BoxSettings,
  scale: number,
  backgroundColor: string,
): CSSProperties => ({
  width: `${settings.width}px`,
  height: `${settings.height}px`,
  transform: `scale(${scale})`,
  transformOrigin: 'center center',
  transition: 'transform 0.3s cubic-bezier(0.2, 0.8, 0.2, 1)',
  display: 'flex',
  flexDirection: 'column',
  boxSizing: 'border-box',
  backgroundColor,
  position: 'relative',
});
