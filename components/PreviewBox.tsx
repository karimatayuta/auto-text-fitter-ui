
import React, { useRef, useEffect, useState } from 'react';
import { BoxSettings, ThemeType } from '../types';
import ReactMarkdown from 'react-markdown';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import remarkGfm from 'remark-gfm';
import {
  vscDarkPlus,
  vs,
  xonokai,
  dracula,
  materialDark,
  oneDark,
  tomorrow,
  solarizedDarkAtom,
  ghcolors,
  nightOwl,
  coy,
  solarizedlight,
  materialLight,
  prism
} from 'react-syntax-highlighter/dist/esm/styles/prism';

interface PreviewBoxProps {
  text: string;
  settings: BoxSettings;
  scale?: number;
}

const THEME_CONFIG: Record<ThemeType, { bg: string; text: string; codeStyle: any }> = {
  'dark-plus': { bg: '#1E1E1E', text: '#D4D4D4', codeStyle: vscDarkPlus },
  'light-plus': { bg: '#FFFFFF', text: '#000000', codeStyle: vs },
  'monokai': { bg: '#272822', text: '#F8F8F2', codeStyle: xonokai },
  'solarized-dark': { bg: '#002B36', text: '#839496', codeStyle: solarizedDarkAtom },
  'github-light': { bg: '#F6F8FA', text: '#24292E', codeStyle: ghcolors },
  'night-owl': { bg: '#011627', text: '#d6deeb', codeStyle: nightOwl },
  'dracula': { bg: '#282A36', text: '#F8F8F2', codeStyle: dracula },
  'one-dark': { bg: '#282C34', text: '#ABB2BF', codeStyle: oneDark },
  'material-dark': { bg: '#263238', text: '#EEFFFF', codeStyle: materialDark },
  'tomorrow': { bg: '#1D1F21', text: '#C5C8C6', codeStyle: tomorrow },
  'coy': { bg: '#F8F8F8', text: '#93A1A1', codeStyle: coy },
  'solarized-light': { bg: '#FDF6E3', text: '#657B83', codeStyle: solarizedlight },
  'material-light': { bg: '#FAFAFA', text: '#263238', codeStyle: materialLight },
  'prism': { bg: '#F8F8F8', text: '#000000', codeStyle: prism },
};

const PreviewBox: React.FC<PreviewBoxProps> = ({ text, settings, scale = 1 }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isOverflowing, setIsOverflowing] = useState(false);
  const currentTheme = THEME_CONFIG[settings.theme] || THEME_CONFIG['dark-plus'];

  useEffect(() => {
    // コンテンツ更新後にオーバーフローをチェック
    const timer = setTimeout(() => {
      if (containerRef.current) {
        const { scrollHeight, clientHeight } = containerRef.current;
        setIsOverflowing(scrollHeight > clientHeight);
      }
    }, 150);
    return () => clearTimeout(timer);
  }, [text, settings]);

  const contentStyle: React.CSSProperties = {
    width: '100%',
    height: '100%',
    columnCount: settings.columns,
    columnGap: `${settings.gap}px`,
    fontSize: `${settings.fontSize}px`,
    lineHeight: settings.lineHeight,
    columnFill: 'auto',
    wordBreak: 'break-all',
    overflowWrap: 'break-word',
    color: currentTheme.text,
  };

  const wrapperStyle: React.CSSProperties = {
    width: `${settings.width}px`,
    height: `${settings.height}px`,
    transform: `scale(${scale})`,
    transformOrigin: 'center center',
    transition: 'transform 0.3s cubic-bezier(0.2, 0.8, 0.2, 1)',
    display: 'flex',
    flexDirection: 'column',
    boxSizing: 'border-box',
    backgroundColor: currentTheme.bg,
    position: 'relative' as const,
  };

  return (
    <div className="flex flex-col items-center">
      <div 
        className="flex items-center justify-center relative"
        data-preview-capture="markdown-slide"
        style={{ 
          width: `${settings.width * scale}px`, 
          height: `${settings.height * scale}px`,
        }}
      >
        <div 
          className="shadow-[0_32px_64px_-12px_rgba(0,0,0,0.3)] border border-gray-200 dark:border-gray-800 overflow-hidden p-10 shrink-0"
          style={wrapperStyle}
        >
          <div 
            ref={containerRef}
            style={contentStyle}
            className="markdown-body whitespace-pre-wrap text-justify antialiased overflow-hidden h-full"
          >
            <ReactMarkdown
              remarkPlugins={[remarkGfm]}
              components={{
                code({ node, inline, className, children, ...props }: any) {
                  const match = /language-(\w+)/.exec(className || '');
                  return !inline && match ? (
                    <SyntaxHighlighter
                      style={currentTheme.codeStyle}
                      language={match[1]}
                      PreTag="div"
                      {...props}
                    >
                      {String(children).replace(/\n$/, '')}
                    </SyntaxHighlighter>
                  ) : (
                    <code className={className} {...props}>
                      {children}
                    </code>
                  );
                },
              }}
            >
              {text}
            </ReactMarkdown>
          </div>

          {isOverflowing && (
            <div className="absolute bottom-0 left-0 right-0 bg-rose-600 text-white text-[10px] text-center py-1.5 font-bold animate-pulse z-10 uppercase tracking-[0.2em] shadow-lg">
              ⚠️ Content Overflow
            </div>
          )}
        </div>
      </div>
      
      <div className="mt-10 flex gap-5 text-[10px] text-gray-400 dark:text-gray-500 font-bold uppercase tracking-[0.15em] bg-white/60 dark:bg-gray-800/40 backdrop-blur shadow-sm px-5 py-2 rounded-2xl border border-gray-200 dark:border-gray-700">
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
          <span>Theme: {settings.theme}</span>
        </div>
      </div>
    </div>
  );
};

export default PreviewBox;
