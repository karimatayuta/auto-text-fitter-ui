import React from 'react';
import { ControlPanel } from './ControlPanel';
import { BoxSettings } from '../model/editorTypes';

interface SidebarPanelProps {
  text: string;
  setText: React.Dispatch<React.SetStateAction<string>>;
  settings: BoxSettings;
  setSettings: React.Dispatch<React.SetStateAction<BoxSettings>>;
}

export const SidebarPanel: React.FC<SidebarPanelProps> = ({
  text,
  setText,
  settings,
  setSettings,
}) => (
  <aside className="w-[400px] bg-white dark:bg-gray-900 border-r border-gray-200 dark:border-gray-800 flex flex-col shrink-0 z-10 shadow-xl overflow-y-auto">
    <div className="p-6 space-y-8">
      <section>
        <div className="flex items-center justify-between mb-3">
          <label className="text-xs font-bold text-gray-400 dark:text-gray-500 uppercase tracking-widest">入力文章 (Markdown対応)</label>
          <span className="text-[10px] font-mono text-gray-400">{text.length} 文字</span>
        </div>
        <textarea
          data-testid="editor-textarea"
          className="w-full h-56 p-4 border border-gray-200 dark:border-gray-700 rounded-2xl focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 outline-none transition-all resize-none text-sm leading-relaxed font-mono bg-gray-50/50 dark:bg-gray-800/50 dark:text-gray-100"
          value={text}
          onChange={(event) => setText(event.target.value)}
          placeholder="Markdown形式で入力してください..."
        />
      </section>

      <section>
        <ControlPanel settings={settings} setSettings={setSettings} />
      </section>
    </div>
  </aside>
);
