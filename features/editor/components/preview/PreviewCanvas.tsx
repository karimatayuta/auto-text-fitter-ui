import React, { useRef } from 'react';
import ReactMarkdown from 'react-markdown';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import remarkGfm from 'remark-gfm';
import { ThemeVisualConfig } from '../../model/themeConfig';
import { BoxSettings } from '../../model/editorTypes';
import { useOverflowDetector } from '../../hooks/useOverflowDetector';
import { buildPreviewContentStyle, buildPreviewWrapperStyle } from '../../utils/previewStyles';

interface PreviewCanvasProps {
  text: string;
  settings: BoxSettings;
  scale: number;
  theme: ThemeVisualConfig;
}

export const PreviewCanvas: React.FC<PreviewCanvasProps> = ({ text, settings, scale, theme }) => {
  const contentRef = useRef<HTMLDivElement>(null);
  const isOverflowing = useOverflowDetector(contentRef, [text, settings]);
  const contentStyle = buildPreviewContentStyle(settings, theme.textColor);
  const wrapperStyle = buildPreviewWrapperStyle(settings, scale, theme.backgroundColor);

  return (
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
  );
};
