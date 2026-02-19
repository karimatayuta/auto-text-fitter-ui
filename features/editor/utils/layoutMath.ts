import { BoxSettings } from '../model/editorTypes';

export type DimensionKey = 'width' | 'height';

export interface DimensionBounds {
  minWidth: number;
  maxWidth: number;
  minHeight: number;
  maxHeight: number;
}

export const clampNumber = (
  value: number,
  min: number,
  max: number,
  fallback: number,
): number => {
  if (!Number.isFinite(value)) {
    return fallback;
  }
  return Math.max(min, Math.min(max, value));
};

/**
 * 幅・高さの同期更新ルールを一箇所に集約する。
 * UIから同じ計算式を何度も書くとメンテナンスしづらくなるため。
 */
export const getSyncedDimensions = (
  current: Pick<BoxSettings, 'width' | 'height'>,
  targetKey: DimensionKey,
  targetValue: number,
  keepAspectRatio: boolean,
  bounds: DimensionBounds,
): Pick<BoxSettings, 'width' | 'height'> => {
  if (targetKey === 'width') {
    const width = clampNumber(targetValue, bounds.minWidth, bounds.maxWidth, current.width);
    if (!keepAspectRatio) {
      return { width, height: current.height };
    }

    const ratio = current.width / current.height;
    const height = clampNumber(Math.round(width / ratio), bounds.minHeight, bounds.maxHeight, current.height);
    return { width, height };
  }

  const height = clampNumber(targetValue, bounds.minHeight, bounds.maxHeight, current.height);
  if (!keepAspectRatio) {
    return { width: current.width, height };
  }

  const ratio = current.width / current.height;
  const width = clampNumber(Math.round(height * ratio), bounds.minWidth, bounds.maxWidth, current.width);
  return { width, height };
};
