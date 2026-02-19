import React, { useEffect, useRef, useState } from 'react';
import ReactMarkdown from 'react-markdown';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import remarkGfm from 'remark-gfm';
import { BoxSettings } from '../model/editorTypes';
import { THEME_VISUALS } from '../model/themeConfig';

interface PreviewBoxProps {
  text: string;
  settings: BoxSettings;
  scale?: number;
}

export const PreviewBox: React.FC<PreviewBoxProps> = ({ text, settings, scale = 1 }) => {
  const contentRef = useRef<HTMLDivElement>(null);
  const [isOverflowing, setIsOverflowing] = useState(false);
  const theme = THEME_VISUALS[settings.theme] ?? THEME_VISUALS['dark-plus'];

  useEffect(() => {
    const timer = window.setTimeout(() => {
      if (!contentRef.current) {
        return;
      }
      const { scrollHeight, clientHeight } = contentRef.current;
      setIsOverflowing(scrollHeight > clientHeight);
    }, 150);

    return () => window.clearTimeout(timer);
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
    color: theme.textColor,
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
    backgroundColor: theme.backgroundColor,
    position: 'relative',
  };

  return (
    <div className="flex flex-col items-center">
      <div
        data-preview-capture="markdown-slide"
        className="flex items-center justify-center relative"
        style={{ width: `${settings.width * scale}px`, height: `${settings.height * scale}px` }}
      >
        <div
          style={wrapperStyle}
          className="shadow-[0_32px_64px_-12px_rgba(0,0,0,0.3)] border border-gray-200 dark:border-gray-800 overflow-hidden p-10 shrink-0"
        >
          <div
            ref={contentRef}
            data-testid="preview-markdown"
            style={contentStyle}
            className="markdown-body whitespace-pre-wrap text-justify antialiased overflow-hidden h-full"
          >
            <ReactMarkdown
              remarkPlugins={[remarkGfm]}
              components={{
                // react-markdownのcodeレンダラーは複雑な型のため、propsをまとめて受ける。
                code({ inline, className, children, ...props }: any) {
                  const match = /language-(\w+)/.exec(className ?? '');
                  if (!inline && match) {
                    return (
                      <SyntaxHighlighter style={theme.codeStyle} language={match[1]} PreTag="div" {...props}>
                        {String(children).replace(/\n$/, '')}
                      </SyntaxHighlighter>
                    );
                  }

                  return (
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
              Content Overflow
            </div>
          )}
        </div>
      </div>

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
    </div>
  );
};
