// Template aspect ratios and viewport fitting use CSS pixels.
export interface Layout {
  width: number;
  height: number;
  orientation: "portrait" | "landscape" | "square";
  label?: string;
  gutterBackground?: string;
  minRatio?: number;
  maxRatio?: number;
}

export const aspectRatioPresets = Object.freeze({
  landscape: Object.freeze({
    width: 16,
    height: 9,
    label: "16:10 to 20:9",
    minRatio: 16 / 10,
    maxRatio: 20 / 9,
  }),
  portrait: Object.freeze({
    width: 9,
    height: 16,
    label: "9:20 to 10:16",
    minRatio: 9 / 20,
    maxRatio: 10 / 16,
  }),
});

export const defaultLayout = Object.freeze({
  orientation: "portrait" as const,
  ...aspectRatioPresets.portrait,
});

export function validateLayout(layout: Layout) {
  const { width, height, orientation } = layout;
  if (
    ![width, height].every((value) => Number.isFinite(value) && value > 0)
  ) {
    throw new Error(
      "Viewport dimensions must be positive finite numbers.",
    );
  }
  const matches = {
    portrait: width < height,
    landscape: width > height,
    square: width === height,
  };
  if (!Object.hasOwn(matches, orientation) || !matches[orientation]) {
    throw new Error(
      "Viewport orientation must match its width and height.",
    );
  }
  if (!Number.isFinite(width / height) || width / height <= 0) {
    throw new Error(
      "Viewport ratio is outside the supported numeric range.",
    );
  }
  if (
    (layout.minRatio === undefined) !== (layout.maxRatio === undefined) ||
    (layout.minRatio !== undefined &&
      layout.maxRatio !== undefined &&
      (!Number.isFinite(layout.minRatio) ||
        !Number.isFinite(layout.maxRatio) ||
        layout.minRatio <= 0 ||
        layout.minRatio > layout.maxRatio ||
        width / height < layout.minRatio ||
        width / height > layout.maxRatio ||
        (orientation === "landscape" && layout.minRatio <= 1) ||
        (orientation === "portrait" && layout.maxRatio >= 1) ||
        orientation === "square"))
  ) {
    throw new Error(
      "Viewport ratio range must match its orientation and preferred ratio.",
    );
  }
  return layout;
}

export function fitViewport(
  surfaceWidth: number,
  surfaceHeight: number,
  layout: Layout,
) {
  validateLayout(layout);
  if (
    ![surfaceWidth, surfaceHeight].every(
      (value) => Number.isFinite(value) && value >= 0,
    )
  ) {
    throw new Error(
      "Browser surface dimensions must be finite and nonnegative.",
    );
  }
  const preferred = layout.width / layout.height;
  const available =
    surfaceHeight > 0 ? surfaceWidth / surfaceHeight : preferred;
  const ratio =
    layout.minRatio !== undefined && layout.maxRatio !== undefined
      ? Math.max(layout.minRatio, Math.min(layout.maxRatio, available))
      : preferred;
  const width = Math.min(surfaceWidth, surfaceHeight * ratio);
  const height = width / ratio;
  return {
    width,
    height,
    x: (surfaceWidth - width) / 2,
    y: (surfaceHeight - height) / 2,
  };
}
