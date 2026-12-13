export interface IconNode {
  tag: string;
  attrs: Record<string, string>;
  text?: string;
}

export interface IconOptions {
  size?: number;
  width?: number;
  height?: number;
  color?: string;
  class?: string;
  viewBox?: string;
  strokeWidth?: number;
  [key: string]: string | number | boolean | undefined;
}

export interface IconConfig {
  name: string;
  category: string;
  variant: "outline" | "filled";
  viewBox?: string;
  /** Raw inner SVG markup. The structured nodes are parsed from this lazily. */
  svgContent?: string;
  /** Structured child nodes. Use this to skip parsing. Takes precedence. */
  nodes?: readonly IconNode[];
}

export interface IconFunction {
  (options?: IconOptions): string;
  iconName: string;
  category: string;
  variant: "outline" | "filled";
  viewBox: string;
  /** Structured child nodes. Safe to render without innerHTML. */
  nodes: readonly IconNode[];
  svg: string;
}
