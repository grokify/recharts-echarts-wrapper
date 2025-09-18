import React from 'react';
import { createRoot } from 'react-dom/client';
import { ChartRenderer } from './components/ChartRenderer';
import { RenderOptions } from './types';

/**
 * Render a chart using ECharts JSON schema to a specific DOM element
 */
export function renderChart(options: RenderOptions): void {
  const { containerId, data, ...config } = options;
  
  const container = document.getElementById(containerId);
  if (!container) {
    throw new Error(`Container with ID "${containerId}" not found`);
  }

  // Clear existing content
  container.innerHTML = '';

  // Create React element
  const chartElement = React.createElement(ChartRenderer, {
    echartsOption: data,
    ...config
  });

  // Render to container
  const root = createRoot(container);
  root.render(chartElement);
}

/**
 * Create a chart renderer function that can be called multiple times
 */
export function createChartRenderer(containerId: string) {
  return (data: RenderOptions['data'], config?: Omit<RenderOptions, 'containerId' | 'data'>) => {
    renderChart({
      containerId,
      data,
      ...config
    });
  };
}

// Global function for browser usage
if (typeof window !== 'undefined') {
  (window as any).RechartsEChartsWrapper = {
    renderChart,
    createChartRenderer
  };
}