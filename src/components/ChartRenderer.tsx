import React from 'react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  LineChart,
  Line,
  AreaChart,
  Area,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend
} from 'recharts';
import { EChartsOption, RechartsData, ChartConfig } from '../types';
import { EChartsToRechartsConverter } from '../converter';

interface ChartRendererProps extends ChartConfig {
  echartsOption: EChartsOption;
}

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-white p-4 border rounded-lg shadow-lg min-w-48 z-50">
        <p className="font-semibold text-gray-900 mb-3 text-sm">{label}</p>
        {payload.map((entry: any, index: number) => (
          <div key={index} className="flex items-center justify-between gap-4 text-xs mb-1">
            <div className="flex items-center gap-2">
              <div 
                className="w-3 h-3 rounded-sm"
                style={{ backgroundColor: entry.color }}
              />
              <span className="text-gray-600">{entry.dataKey}</span>
            </div>
            <span className="font-medium text-gray-900">{entry.value}</span>
          </div>
        ))}
      </div>
    );
  }
  return null;
};

export const ChartRenderer: React.FC<ChartRendererProps> = ({
  echartsOption,
  width = "100%",
  height = 400,
  colors,
  className = "",
  style = {}
}) => {
  const data = EChartsToRechartsConverter.convertData(echartsOption);
  const chartColors = colors ? 
    Object.fromEntries(EChartsToRechartsConverter.getLegendData(echartsOption).map((key, i) => [key, colors[i]])) :
    EChartsToRechartsConverter.extractColors(echartsOption);
  const chartType = EChartsToRechartsConverter.getChartType(echartsOption);
  const isStacked = EChartsToRechartsConverter.isStackedChart(echartsOption);
  const { title, subtitle } = EChartsToRechartsConverter.getTitleInfo(echartsOption);
  const legendData = EChartsToRechartsConverter.getLegendData(echartsOption);

  const renderChart = () => {
    const commonProps = {
      data,
      margin: { top: 20, right: 30, left: 20, bottom: 60 }
    };

    const commonElements = [
      <CartesianGrid key="grid" strokeDasharray="3 3" stroke="#e2e8f0" opacity={0.6} />,
      <XAxis 
        key="xaxis"
        dataKey="name" 
        angle={-45}
        textAnchor="end"
        height={60}
        fontSize={11}
        interval={0}
        stroke="#64748b"
      />,
      <YAxis key="yaxis" fontSize={11} stroke="#64748b" />,
      <Tooltip key="tooltip" content={<CustomTooltip />} />,
      <Legend key="legend" wrapperStyle={{ paddingTop: '20px' }} />
    ];

    switch (chartType) {
      case 'bar':
        return (
          <BarChart {...commonProps}>
            {commonElements}
            {legendData.map(key => (
              <Bar
                key={key}
                dataKey={key}
                stackId={isStacked ? "stack" : undefined}
                fill={chartColors[key]}
              />
            ))}
          </BarChart>
        );

      case 'line':
        return (
          <LineChart {...commonProps}>
            {commonElements}
            {legendData.map(key => (
              <Line
                key={key}
                type="monotone"
                dataKey={key}
                stroke={chartColors[key]}
                strokeWidth={2}
              />
            ))}
          </LineChart>
        );

      case 'area':
        return (
          <AreaChart {...commonProps}>
            {commonElements}
            {legendData.map(key => (
              <Area
                key={key}
                type="monotone"
                dataKey={key}
                stackId={isStacked ? "stack" : undefined}
                stroke={chartColors[key]}
                fill={chartColors[key]}
              />
            ))}
          </AreaChart>
        );

      case 'pie':
        const pieData = Object.entries(data[0] || {})
          .filter(([key]: [string, any]) => key !== 'name')
          .map(([key, value]: [string, any]) => ({ name: key, value: Number(value) }));
        
        return (
          <PieChart {...commonProps}>
            <Pie
              data={pieData}
              cx="50%"
              cy="50%"
              outerRadius={80}
              dataKey="value"
            >
              {pieData.map((entry: any, index: number) => (
                <Cell key={`cell-${index}`} fill={Object.values(chartColors)[index]} />
              ))}
            </Pie>
            <Tooltip />
            <Legend />
          </PieChart>
        );

      default:
        return <div>Unsupported chart type</div>;
    }
  };

  return (
    <div className={`w-full ${className}`} style={style}>
      {(title || subtitle) && (
        <div className="text-center mb-4">
          {title && <h2 className="text-2xl font-bold text-gray-900">{title}</h2>}
          {subtitle && <p className="text-gray-600 mt-1">{subtitle}</p>}
        </div>
      )}
      <ResponsiveContainer width={width} height={height}>
        {renderChart()}
      </ResponsiveContainer>
    </div>
  );
};