import { useState } from 'react'
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  ReferenceLine,
  Area,
  AreaChart,
  ComposedChart,
  Bar
} from 'recharts'
import { format } from 'date-fns'
import { TrendingUp, TrendingDown, BarChart3, Activity } from 'lucide-react'

export default function AdvancedChart({ data, indicators = {} }) {
  const [chartType, setChartType] = useState('candlestick')
  const [showIndicators, setShowIndicators] = useState(true)

  if (!data || data.length === 0) {
    return (
      <div className="h-96 flex items-center justify-center text-gray-500">
        No chart data available
      </div>
    )
  }

  // Prepare chart data
  const chartData = data.map(item => ({
    ...item,
    date: new Date(item.date).toISOString().split('T')[0],
    timestamp: item.date
  }))

  // Calculate price change
  const firstPrice = chartData[0]?.close || 0
  const lastPrice = chartData[chartData.length - 1]?.close || 0
  const priceChange = lastPrice - firstPrice
  const priceChangePercent = firstPrice > 0 ? (priceChange / firstPrice) * 100 : 0

  const formatTooltipValue = (value, name) => {
    if (name === 'close' || name === 'open' || name === 'high' || name === 'low') {
      return `$${value?.toFixed(2) || '0.00'}`
    }
    if (name === 'volume') {
      return value?.toLocaleString() || '0'
    }
    return value?.toFixed(2) || '0.00'
  }

  const formatXAxisLabel = (tickItem) => {
    return format(new Date(tickItem), 'MMM dd')
  }

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white p-4 border border-gray-200 rounded-lg shadow-lg">
          <p className="font-semibold text-gray-900 mb-2">
            {format(new Date(label), 'MMM dd, yyyy')}
          </p>
          {payload.map((entry, index) => (
            <p key={index} className="text-sm" style={{ color: entry.color }}>
              {entry.name}: {formatTooltipValue(entry.value, entry.name)}
            </p>
          ))}
        </div>
      )
    }
    return null
  }

  return (
    <div className="space-y-4">
      {/* Chart Controls */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-2">
            <span className="text-sm font-medium text-gray-700">Chart Type:</span>
            <select
              value={chartType}
              onChange={(e) => setChartType(e.target.value)}
              className="text-sm border border-gray-300 rounded-md px-3 py-1 focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="candlestick">Candlestick</option>
              <option value="line">Line</option>
              <option value="area">Area</option>
              <option value="volume">Volume</option>
            </select>
          </div>
          
          <label className="flex items-center space-x-2">
            <input
              type="checkbox"
              checked={showIndicators}
              onChange={(e) => setShowIndicators(e.target.checked)}
              className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
            />
            <span className="text-sm text-gray-700">Show Indicators</span>
          </label>
        </div>

        {/* Price Change Indicator */}
        <div className="flex items-center space-x-2">
          {priceChange >= 0 ? (
            <TrendingUp className="h-4 w-4 text-green-500" />
          ) : (
            <TrendingDown className="h-4 w-4 text-red-500" />
          )}
          <span className={`text-sm font-medium ${priceChange >= 0 ? 'text-green-600' : 'text-red-600'}`}>
            {priceChange >= 0 ? '+' : ''}${priceChange.toFixed(2)} ({priceChangePercent.toFixed(2)}%)
          </span>
        </div>
      </div>

      {/* Chart */}
      <div className="h-96">
        <ResponsiveContainer width="100%" height="100%">
          {chartType === 'line' ? (
            <LineChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis 
                dataKey="date" 
                tickFormatter={formatXAxisLabel}
                stroke="#666"
                fontSize={12}
              />
              <YAxis 
                domain={['dataMin - 5', 'dataMax + 5']}
                stroke="#666"
                fontSize={12}
                tickFormatter={(value) => `$${value.toFixed(0)}`}
              />
              <Tooltip content={<CustomTooltip />} />
              
              <Line
                type="monotone"
                dataKey="close"
                stroke="#2563eb"
                strokeWidth={2}
                dot={false}
                name="Close Price"
              />
              
              {showIndicators && indicators.sma_20 && (
                <Line
                  type="monotone"
                  dataKey="sma_20"
                  stroke="#f59e0b"
                  strokeWidth={1}
                  dot={false}
                  name="SMA 20"
                />
              )}
              
              {showIndicators && indicators.sma_50 && (
                <Line
                  type="monotone"
                  dataKey="sma_50"
                  stroke="#ef4444"
                  strokeWidth={1}
                  dot={false}
                  name="SMA 50"
                />
              )}
            </LineChart>
          ) : chartType === 'area' ? (
            <AreaChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis 
                dataKey="date" 
                tickFormatter={formatXAxisLabel}
                stroke="#666"
                fontSize={12}
              />
              <YAxis 
                domain={['dataMin - 5', 'dataMax + 5']}
                stroke="#666"
                fontSize={12}
                tickFormatter={(value) => `$${value.toFixed(0)}`}
              />
              <Tooltip content={<CustomTooltip />} />
              
              <Area
                type="monotone"
                dataKey="close"
                stroke="#2563eb"
                fill="#2563eb"
                fillOpacity={0.1}
                strokeWidth={2}
                name="Close Price"
              />
            </AreaChart>
          ) : chartType === 'volume' ? (
            <ComposedChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis 
                dataKey="date" 
                tickFormatter={formatXAxisLabel}
                stroke="#666"
                fontSize={12}
              />
              <YAxis 
                yAxisId="price"
                orientation="left"
                domain={['dataMin - 5', 'dataMax + 5']}
                stroke="#666"
                fontSize={12}
                tickFormatter={(value) => `$${value.toFixed(0)}`}
              />
              <YAxis 
                yAxisId="volume"
                orientation="right"
                stroke="#666"
                fontSize={12}
                tickFormatter={(value) => `${(value / 1000000).toFixed(1)}M`}
              />
              <Tooltip content={<CustomTooltip />} />
              
              <Bar
                yAxisId="volume"
                dataKey="volume"
                fill="#94a3b8"
                opacity={0.7}
                name="Volume"
              />
              
              <Line
                yAxisId="price"
                type="monotone"
                dataKey="close"
                stroke="#2563eb"
                strokeWidth={2}
                dot={false}
                name="Close Price"
              />
            </ComposedChart>
          ) : (
            // Candlestick simulation using ComposedChart
            <ComposedChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis 
                dataKey="date" 
                tickFormatter={formatXAxisLabel}
                stroke="#666"
                fontSize={12}
              />
              <YAxis 
                domain={['dataMin - 5', 'dataMax + 5']}
                stroke="#666"
                fontSize={12}
                tickFormatter={(value) => `$${value.toFixed(0)}`}
              />
              <Tooltip content={<CustomTooltip />} />
              
              <Line
                type="monotone"
                dataKey="close"
                stroke="#2563eb"
                strokeWidth={2}
                dot={false}
                name="Close Price"
              />
              
              {showIndicators && indicators.sma_20 && (
                <Line
                  type="monotone"
                  dataKey="sma_20"
                  stroke="#f59e0b"
                  strokeWidth={1}
                  dot={false}
                  name="SMA 20"
                />
              )}
              
              {showIndicators && indicators.sma_50 && (
                <Line
                  type="monotone"
                  dataKey="sma_50"
                  stroke="#ef4444"
                  strokeWidth={1}
                  dot={false}
                  name="SMA 50"
                />
              )}
              
              {showIndicators && indicators.bb_upper && (
                <Line
                  type="monotone"
                  dataKey="bb_upper"
                  stroke="#10b981"
                  strokeWidth={1}
                  dot={false}
                  strokeDasharray="5 5"
                  name="BB Upper"
                />
              )}
              
              {showIndicators && indicators.bb_lower && (
                <Line
                  type="monotone"
                  dataKey="bb_lower"
                  stroke="#10b981"
                  strokeWidth={1}
                  dot={false}
                  strokeDasharray="5 5"
                  name="BB Lower"
                />
              )}
            </ComposedChart>
          )}
        </ResponsiveContainer>
      </div>

      {/* Technical Indicators Summary */}
      {showIndicators && (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-4">
          <div className="bg-gray-50 rounded-lg p-3">
            <div className="text-xs text-gray-500 mb-1">RSI</div>
            <div className="text-lg font-semibold">
              {indicators.rsi ? indicators.rsi.toFixed(2) : '—'}
            </div>
          </div>
          
          <div className="bg-gray-50 rounded-lg p-3">
            <div className="text-xs text-gray-500 mb-1">MACD</div>
            <div className="text-lg font-semibold">
              {indicators.macd ? indicators.macd.toFixed(3) : '—'}
            </div>
          </div>
          
          <div className="bg-gray-50 rounded-lg p-3">
            <div className="text-xs text-gray-500 mb-1">SMA 20</div>
            <div className="text-lg font-semibold">
              {indicators.sma_20 ? `$${indicators.sma_20.toFixed(2)}` : '—'}
            </div>
          </div>
          
          <div className="bg-gray-50 rounded-lg p-3">
            <div className="text-xs text-gray-500 mb-1">SMA 50</div>
            <div className="text-lg font-semibold">
              {indicators.sma_50 ? `$${indicators.sma_50.toFixed(2)}` : '—'}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
