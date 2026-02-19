
import React, { useState, useCallback, useRef } from 'react';
import { BoxSettings, OptimizationResult } from './types';
import ControlPanel from './components/ControlPanel';
import PreviewBox from './components/PreviewBox';
import { optimizeTextForLayout } from './services/geminiService';

const INITIAL_TEXT = `# Markdown プレビューのテスト

このツールは **Markdown** に対応しています。
VS Codeのようなテーマを選択して、スライドの見た目を一瞬で切り替えられます。

## 特徴
1. **シンタックスハイライト**: コードも美しく表示
2. **自動レイアウト**: 指定サイズに自動調整
3. **AI最適化**: Geminiが文章をスライド用に構成

\`\`\`javascript
// コードブロックの例
function helloWorld() {
  console.log("AutoSlide Text Fitterへようこそ！");
  return true;
}
\`\`\`

> AIを使って、あなたの文章を最適なスライド構成に変換します。

---
*箇条書きの例*
- デザインの自動化
- コンテンツへの集中
- 効率的な資料作成`;

const App: React.FC = () => {
  const [text, setText] = useState(INITIAL_TEXT);
  const [isOptimizing, setIsOptimizing] = useState(false);
  const [aiFeedback, setAiFeedback] = useState<OptimizationResult | null>(null);
  const [previewScale, setPreviewScale] = useState(0.75);
  const previewCaptureRef = useRef<HTMLDivElement>(null);
  const [isDarkMode, setIsDarkMode] = useState(() => {
    if (typeof window !== 'undefined') {
      return window.matchMedia('(prefers-color-scheme: dark)').matches;
    }
    return false;
  });
  
  const [settings, setSettings] = useState<BoxSettings>({
    width: 800,
    height: 450,
    columns: 2,
    fontSize: 16,
    gap: 30,
    lineHeight: 1.6,
    theme: 'dark-plus'
  });

  const handleOptimize = useCallback(async () => {
    setIsOptimizing(true);
    try {
      const result = await optimizeTextForLayout(text, settings.columns, settings.fontSize);
      setAiFeedback(result);
      setText(result.optimizedText);
    } catch (error) {
      console.error("Optimization failed:", error);
      alert("AIによる最適化中にエラーが発生しました。");
    } finally {
      setIsOptimizing(false);
    }
  }, [text, settings]);

  const handleCopy = () => {
    navigator.clipboard.writeText(text);
    alert("テキストをコピーしました！");
  };

  const handleDownloadJpg = useCallback(async () => {
    const captureTarget = previewCaptureRef.current?.querySelector<HTMLElement>('[data-preview-capture="markdown-slide"]');
    if (!captureTarget) {
      alert('プレビュー領域が見つかりません。');
      return;
    }

    try {
      const html2canvasModule = await import('html2canvas');
      const html2canvas = html2canvasModule.default || html2canvasModule;
      const canvas = await html2canvas(captureTarget, {
        scale: 2,
        useCORS: true,
        backgroundColor: '#ffffff',
        logging: false,
      });
      const dataUrl = canvas.toDataURL('image/jpeg', 0.92);
      const fileName = `autoslide-text-fitter-${new Date().toISOString().replace(/[:.]/g, '-')}.jpg`;
      const link = document.createElement('a');
      link.href = dataUrl;
      link.download = fileName;
      link.click();
    } catch (error) {
      console.error('Failed to download JPG:', error);
      alert('JPGのダウンロードに失敗しました。');
    }
  }, []);

  const toggleDarkMode = () => setIsDarkMode(!isDarkMode);

  return (
    <div className={`${isDarkMode ? 'dark' : ''} h-screen flex flex-col overflow-hidden transition-colors duration-300`}>
      <div className="flex flex-col h-full bg-gray-50 dark:bg-gray-950">
        {/* Header */}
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
                type="range" min="0.1" max="1.5" step="0.05"
                value={previewScale}
                onChange={(e) => setPreviewScale(parseFloat(e.target.value))}
                className="w-24 h-1.5 bg-gray-300 dark:bg-gray-700 rounded-lg appearance-none cursor-pointer accent-indigo-600"
              />
              <span className="text-xs font-mono font-bold text-gray-500 dark:text-gray-400 w-10 text-right">{Math.round(previewScale * 100)}%</span>
            </div>

            <button 
              onClick={toggleDarkMode}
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
              onClick={handleCopy}
              className="bg-indigo-600 dark:bg-indigo-500 text-white text-sm font-bold px-5 py-2 rounded-xl hover:bg-indigo-700 dark:hover:bg-indigo-400 transition-all shadow-lg shadow-indigo-500/20 active:scale-95"
            >
              コピー
            </button>
            <button
              onClick={handleDownloadJpg}
              className="bg-emerald-600 dark:bg-emerald-500 text-white text-sm font-bold px-5 py-2 rounded-xl hover:bg-emerald-700 dark:hover:bg-emerald-400 transition-all shadow-lg shadow-emerald-500/20 active:scale-95"
            >
              JPGでダウンロード
            </button>
          </div>
        </header>

        {/* Main Content Area */}
        <div className="flex flex-1 overflow-hidden">
          
          {/* Sidebar */}
          <aside className="w-[400px] bg-white dark:bg-gray-900 border-r border-gray-200 dark:border-gray-800 flex flex-col shrink-0 z-10 shadow-xl overflow-y-auto">
            <div className="p-6 space-y-8">
              <section>
                <div className="flex items-center justify-between mb-3">
                  <label className="text-xs font-bold text-gray-400 dark:text-gray-500 uppercase tracking-widest">入力文章 (Markdown対応)</label>
                  <span className="text-[10px] font-mono text-gray-400">{text.length} 文字</span>
                </div>
                <textarea
                  className="w-full h-56 p-4 border border-gray-200 dark:border-gray-700 rounded-2xl focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 outline-none transition-all resize-none text-sm leading-relaxed font-mono bg-gray-50/50 dark:bg-gray-800/50 dark:text-gray-100"
                  value={text}
                  onChange={(e) => setText(e.target.value)}
                  placeholder="Markdown形式で入力してください..."
                />
              </section>

              <section>
                <ControlPanel 
                  settings={settings} 
                  setSettings={setSettings} 
                  onOptimize={handleOptimize}
                  isOptimizing={isOptimizing}
                />
              </section>

              {aiFeedback && (
                <section className="bg-gradient-to-br from-indigo-50/50 to-violet-50/50 dark:from-indigo-950/20 dark:to-violet-950/20 p-5 rounded-2xl border border-indigo-100 dark:border-indigo-900 shadow-sm animate-in fade-in slide-in-from-bottom-4 duration-500">
                  <h3 className="text-indigo-900 dark:text-indigo-300 text-sm font-bold mb-3 flex items-center gap-2">
                    <div className="bg-indigo-600 text-white p-1 rounded-md">
                      <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M10 2a8 8 0 100 16 8 8 0 000-16zm1 11H9v-2h2v2zm0-4H9V5h2v4z" />
                      </svg>
                    </div>
                    AIの分析結果
                  </h3>
                  <p className="text-indigo-800 dark:text-indigo-200 text-sm mb-4 leading-relaxed font-medium">
                    {aiFeedback.suggestion}
                  </p>
                  <div className="p-3 bg-white/60 dark:bg-black/20 rounded-xl border border-indigo-200/50 dark:border-indigo-800/50">
                    <div className="text-[9px] text-indigo-400 dark:text-indigo-500 uppercase font-black mb-1 tracking-wider">Optimization Logic</div>
                    <div className="text-xs text-indigo-700 dark:text-indigo-400 italic leading-snug">
                      {aiFeedback.reason}
                    </div>
                  </div>
                </section>
              )}
            </div>
          </aside>

          {/* Workspace (The Preview Area) */}
          <main className="flex-1 bg-gray-100 dark:bg-gray-950 relative overflow-auto transition-colors duration-300">
            {/* Background Grid Pattern */}
            <div className="absolute inset-0 opacity-[0.03] dark:opacity-[0.05] pointer-events-none" 
                 style={{ backgroundImage: 'radial-gradient(#4f46e5 1.5px, transparent 0)', backgroundSize: '48px 48px' }}></div>
            
            {/* Container for Centering */}
            <div className="min-w-full min-h-full flex items-center justify-center p-20 lg:p-32">
              <div
                ref={previewCaptureRef}
                className="relative z-10 transition-transform duration-300 ease-in-out bg-transparent"
              >
                <PreviewBox text={text} settings={settings} scale={previewScale} />
              </div>
            </div>

            {/* Workplace Label */}
            <div className="absolute top-8 left-1/2 -translate-x-1/2 z-0">
              <span className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-md px-5 py-2 rounded-full text-[10px] font-black text-gray-400 dark:text-gray-500 border border-gray-200 dark:border-gray-700 shadow-sm uppercase tracking-[0.2em]">
                Markdown Layout Workspace
              </span>
            </div>

            {/* Floating Hint Panel */}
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
        </div>
      </div>
    </div>
  );
};

export default App;
