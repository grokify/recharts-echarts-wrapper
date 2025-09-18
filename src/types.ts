export interface EChartsOption {
  title?: {
    text?: string;
    subtext?: string;
  };
  tooltip?: {
    trigger?: string;
    [key: string]: any;
  };
  legend?: {
    data?: string[];
    [key: string]: any;
  };
  xAxis?: {
    type?: string;
    data?: string[];
    [key: string]: any;
  };
  yAxis?: {
    type?: string;
    [key: string]: any;
  };
  series?: Array<{
    name?: string;
    type?: string;
    data?: number[];
    stack?: string;
    [key: string]: any;
  }>;
  [key: string]: any;
}

export interface RechartsData {
  [key: string]: string | number;
}

export interface ChartConfig {
  width?: number | string;
  height?: number | string;
  colors?: string[];
  className?: string;
  style?: React.CSSProperties;
}

export interface RenderOptions extends ChartConfig {
  containerId: string;
  data: EChartsOption;
}