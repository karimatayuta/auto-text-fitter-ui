import { Dispatch, RefObject, SetStateAction, useCallback } from 'react';
import { downloadPreviewAsJpeg } from '../utils/downloadPreviewAsJpeg';

interface UseEditorActionsParams {
  text: string;
  previewCaptureRef: RefObject<HTMLDivElement | null>;
  setIsDarkMode: Dispatch<SetStateAction<boolean>>;
}

const resolveCaptureTarget = (container: HTMLDivElement | null): HTMLElement | null => (
  container?.querySelector<HTMLElement>('[data-preview-capture="markdown-slide"]') ?? null
);

export const useEditorActions = ({
  text,
  previewCaptureRef,
  setIsDarkMode,
}: UseEditorActionsParams) => {
  const handleCopy = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(text);
      alert('テキストをコピーしました！');
    } catch (error) {
      console.error('Failed to copy text:', error);
      alert('クリップボードへのコピーに失敗しました。');
    }
  }, [text]);

  const handleDownloadJpg = useCallback(async () => {
    const captureTarget = resolveCaptureTarget(previewCaptureRef.current);
    if (!captureTarget) {
      alert('プレビュー領域が見つかりません。');
      return;
    }

    try {
      await downloadPreviewAsJpeg(captureTarget);
    } catch (error) {
      console.error('Failed to download JPG:', error);
      alert('JPGのダウンロードに失敗しました。');
    }
  }, [previewCaptureRef]);

  const toggleDarkMode = useCallback(() => {
    setIsDarkMode((previous) => !previous);
  }, [setIsDarkMode]);

  return {
    handleCopy,
    handleDownloadJpg,
    toggleDarkMode,
  };
};
