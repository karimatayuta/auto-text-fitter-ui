import React from 'react';
import { BoxSettings } from '../../model/editorTypes';

interface PreviewMetadataProps {
  settings: BoxSettings;
}

export const PreviewMetadata: React.FC<PreviewMetadataProps> = ({ settings }) => (
  <div
    data-testid="preview-metadata"
    className="mt-10 flex gap-5 text-[10px] text-gray-400 dark:text-gray-500 font-bold uppercase tracking-[0.15em] bg-white/60 dark:bg-gray-800/40 backdrop-blur shadow-sm px-5 py-2 rounded-2xl border border-gray-200 dark:border-gray-700"
  >
    <div className="flex items-center gap-2">
      <span className="w-1.5 h-1.5 rounded-full bg-indigo-500"></span>
      <span>{settings.width} x {settings.height} px</span>
    </div>
    <div className="flex items-center gap-2 border-l border-gray-200 dark:border-gray-700 pl-5">
      <span className="w-1.5 h-1.5 rounded-full bg-violet-500"></span>
      <span>{settings.columns} Columns</span>
    </div>
    <div className="flex items-center gap-2 border-l border-gray-200 dark:border-gray-700 pl-5">
      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
      <span data-testid="preview-theme-label">Theme: {settings.theme}</span>
    </div>
  </div>
);
