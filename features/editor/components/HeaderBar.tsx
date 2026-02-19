import React from 'react';

interface HeaderBarProps {
  previewScale: number;
  setPreviewScale: React.Dispatch<React.SetStateAction<number>>;
  isDarkMode: boolean;
  onToggleDarkMode: () => void;
  onCopy: () => void;
  onDownloadJpg: () => void;
}

export const HeaderBar: React.FC<HeaderBarProps> = ({
  previewScale,
  setPreviewScale,
  isDarkMode,
  onToggleDarkMode,
  onCopy,
  onDownloadJpg,
}) => (
  <header className="h-16 bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800 px-6 flex items-center justify-between z-20 shrink-0 shadow-sm">
    <div className="flex items-center gap-3">
      <div className="bg-indigo-600 p-1.5 rounded-lg shadow-md">
        <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 5a1 1 0 011-1h14a1 1 0 011 1v2a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM4 13a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H5a1 1 0 01-1-1v-6zM16 13a1 1 0 011-1h2a1 1 0 011 1v6a1 1 0 01-1 1h-2a1 1 0 01-1-1v-6z" />
        </svg>
      </div>
      <h1 className="text-lg font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-violet-600 dark:from-indigo-400 dark:to-violet-400">
        AutoSlide Text Fitter
      </h1>
    </div>

    <div className="flex items-center gap-6">
      <div className="flex items-center gap-3 bg-gray-100 dark:bg-gray-800 px-4 py-1.5 rounded-full border border-gray-200 dark:border-gray-700">
        <span className="text-[10px] font-black text-gray-400 dark:text-gray-500 uppercase tracking-widest">Zoom</span>
        <input
          data-testid="zoom-range"
          type="range"
          min="0.1"
          max="1.5"
          step="0.05"
          value={previewScale}
          onChange={(event) => setPreviewScale(Number.parseFloat(event.target.value))}
          className="w-24 h-1.5 bg-gray-300 dark:bg-gray-700 rounded-lg appearance-none cursor-pointer accent-indigo-600"
        />
        <span className="text-xs font-mono font-bold text-gray-500 dark:text-gray-400 w-10 text-right">{Math.round(previewScale * 100)}%</span>
      </div>

      <button
        data-testid="theme-toggle-button"
        onClick={onToggleDarkMode}
        className="p-2 rounded-xl text-gray-500 hover:text-indigo-600 dark:text-gray-400 dark:hover:text-indigo-400 hover:bg-gray-100 dark:hover:bg-gray-800 transition-all border border-transparent hover:border-gray-200 dark:hover:border-gray-700"
        title={isDarkMode ? 'ライトモード' : 'ダークモード'}
      >
        {isDarkMode ? (
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 3v1m0 16v1m9-9h1M4 12H3m15.364-6.364l-.707.707M6.343 17.657l-.707.707m12.728 0l-.707-.707M6.343 6.343l-.707-.707M12 8a4 4 0 100 8 4 4 0 000-8z" /></svg>
        ) : (
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" /></svg>
        )}
      </button>

      <button
        data-testid="copy-button"
        onClick={onCopy}
        className="bg-indigo-600 dark:bg-indigo-500 text-white text-sm font-bold px-5 py-2 rounded-xl hover:bg-indigo-700 dark:hover:bg-indigo-400 transition-all shadow-lg shadow-indigo-500/20 active:scale-95"
      >
        コピー
      </button>

      <button
        data-testid="download-jpg-button"
        onClick={onDownloadJpg}
        className="bg-emerald-600 dark:bg-emerald-500 text-white text-sm font-bold px-5 py-2 rounded-xl hover:bg-emerald-700 dark:hover:bg-emerald-400 transition-all shadow-lg shadow-emerald-500/20 active:scale-95"
      >
        JPGでダウンロード
      </button>
    </div>
  </header>
);
