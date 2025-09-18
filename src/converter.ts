import { EChartsOption, RechartsData } from './types';

export class EChartsToRechartsConverter {
  /**
   * Convert ECharts option to Recharts-compatible data format
   */
  static convertData(echartsOption: EChartsOption): RechartsData[] {
    const { xAxis, series } = echartsOption;
    
    if (!xAxis?.data || !series) {
      throw new Error('Invalid ECharts data: missing xAxis.data or series');
    }

    const categories = xAxis.data;
    const result: RechartsData[] = [];

    // Create data objects for each category
    categories.forEach((category, index) => {
      const dataPoint: RechartsData = {
        name: String(category)
      };

      // Add series data
      series.forEach(seriesItem => {
        if (seriesItem.data && seriesItem.data[index] !== undefined) {
          const seriesName = seriesItem.name || `Series ${series.indexOf(seriesItem)}`;
          dataPoint[seriesName] = seriesItem.data[index];
        }
      });

      result.push(dataPoint);
    });

    return result;
  }

  /**
   * Extract colors from ECharts series or generate default colors
   */
  static extractColors(echartsOption: EChartsOption): { [key: string]: string } {
    const { series } = echartsOption;
    const colors: { [key: string]: string } = {};
    
    const defaultColors = [
      '#10b981', // emerald-500
      '#f59e0b', // amber-500  
      '#ef4444', // red-500
      '#8b5cf6', // violet-500
      '#3b82f6', // blue-500
      '#64748b', // slate-500
      '#06b6d4', // cyan-500
      '#84cc16', // lime-500
      '#f97316', // orange-500
      '#ec4899'  // pink-500
    ];

    if (!series) return colors;

    series.forEach((seriesItem, index) => {
      const seriesName = seriesItem.name || `Series ${index}`;
      colors[seriesName] = seriesItem.color || defaultColors[index % defaultColors.length];
    });

    return colors;
  }

  /**
   * Determine chart type from ECharts series
   */
  static getChartType(echartsOption: EChartsOption): 'bar' | 'line' | 'area' | 'pie' {
    const { series } = echartsOption;
    
    if (!series || series.length === 0) {
      return 'bar';
    }

    const firstSeriesType = series[0].type;
    
    switch (firstSeriesType) {
      case 'bar':
        return 'bar';
      case 'line':
        return 'line';
      case 'area':
        return 'area';
      case 'pie':
        return 'pie';
      default:
        return 'bar';
    }
  }

  /**
   * Check if chart should be stacked
   */
  static isStackedChart(echartsOption: EChartsOption): boolean {
    const { series } = echartsOption;
    
    if (!series) return false;
    
    return series.some(seriesItem => seriesItem.stack);
  }

  /**
   * Get chart title and subtitle
   */
  static getTitleInfo(echartsOption: EChartsOption): { title?: string; subtitle?: string } {
    const { title } = echartsOption;
    
    return {
      title: title?.text,
      subtitle: title?.subtext
    };
  }

  /**
   * Extract legend data
   */
  static getLegendData(echartsOption: EChartsOption): string[] {
    const { legend, series } = echartsOption;
    
    if (legend?.data) {
      return legend.data;
    }
    
    if (series) {
      return series.map((seriesItem, index) => 
        seriesItem.name || `Series ${index}`
      );
    }
    
    return [];
  }
}