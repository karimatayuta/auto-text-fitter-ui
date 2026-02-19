import { RefObject, useEffect, useState } from 'react';

/**
 * プレビュー領域の縦オーバーフローを監視する。
 * 画面更新直後はレイアウト計算が遅れるため、短い遅延を入れて測定する。
 */
export const useOverflowDetector = (
  targetRef: RefObject<HTMLElement | null>,
  dependencies: readonly unknown[],
): boolean => {
  const [isOverflowing, setIsOverflowing] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      const target = targetRef.current;
      if (!target) {
        return;
      }
      setIsOverflowing(target.scrollHeight > target.clientHeight);
    }, 150);

    return () => window.clearTimeout(timer);
  }, [targetRef, ...dependencies]);

  return isOverflowing;
};
