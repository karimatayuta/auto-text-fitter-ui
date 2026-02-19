const DEFAULT_FILE_PREFIX = 'autoslide-text-fitter';

const createTimestampedFilename = (prefix: string): string => {
  const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
  return `${prefix}-${timestamp}.jpg`;
};

/**
 * html2canvasを遅延ロードし、必要なタイミングでのみJPG変換する。
 * 初回表示を軽く保つため、静的importは避ける。
 */
export const downloadPreviewAsJpeg = async (
  target: HTMLElement,
  filePrefix = DEFAULT_FILE_PREFIX,
): Promise<void> => {
  const { default: html2canvas } = await import('html2canvas');

  const canvas = await html2canvas(target, {
    scale: 2,
    useCORS: true,
    backgroundColor: '#FFFFFF',
    logging: false,
  });

  const dataUrl = canvas.toDataURL('image/jpeg', 0.92);
  const link = document.createElement('a');
  link.href = dataUrl;
  link.download = createTimestampedFilename(filePrefix);

  document.body.appendChild(link);
  link.click();
  link.remove();
};
