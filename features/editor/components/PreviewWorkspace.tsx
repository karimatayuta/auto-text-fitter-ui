import React from 'react';
import { BoxSettings } from '../model/editorTypes';
import { PreviewBox } from './PreviewBox';

interface PreviewWorkspaceProps {
  text: string;
  settings: BoxSettings;
  previewScale: number;
  previewCaptureRef: React.RefObject<HTMLDivElement | null>;
}

export const PreviewWorkspace: React.FC<PreviewWorkspaceProps> = ({
  text,
  settings,
  previewScale,
  previewCaptureRef,
}) => (
  <main className="flex-1 bg-gray-100 dark:bg-gray-950 relative overflow-auto transition-colors duration-300">
    <div
      className="absolute inset-0 opacity-[0.03] dark:opacity-[0.05] pointer-events-none"
      style={{ backgroundImage: 'radial-gradient(#4f46e5 1.5px, transparent 0)', backgroundSize: '48px 48px' }}
    ></div>

    <div className="min-w-full min-h-full flex items-center justify-center p-20 lg:p-32">
      <div ref={previewCaptureRef} className="relative z-10 transition-transform duration-300 ease-in-out bg-transparent">
        <PreviewBox text={text} settings={settings} scale={previewScale} />
      </div>
    </div>

    <div className="absolute top-8 left-1/2 -translate-x-1/2 z-0">
      <span className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-md px-5 py-2 rounded-full text-[10px] font-black text-gray-400 dark:text-gray-500 border border-gray-200 dark:border-gray-700 shadow-sm uppercase tracking-[0.2em]">
        Markdown Layout Workspace
      </span>
    </div>

    <div className="absolute bottom-8 right-8 z-20">
      <div className="bg-white/95 dark:bg-gray-900/95 backdrop-blur shadow-2xl border border-gray-200 dark:border-gray-800 p-5 rounded-2xl max-w-xs transform hover:-translate-y-1 transition-all duration-300">
        <h4 className="text-gray-800 dark:text-gray-100 text-xs font-black mb-2 flex items-center gap-2">
          <span className="text-indigo-500">●</span> TIPS
        </h4>
        <p className="text-gray-500 dark:text-gray-400 text-[11px] leading-relaxed font-medium">
          Markdown記法が使えます。テーマを切り替えると、文字色やコードのハイライト色も自動で変わります。
        </p>
      </div>
    </div>
  </main>
);
