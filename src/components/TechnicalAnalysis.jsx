import { useState } from 'react'
import { 
  TrendingUp, 
  TrendingDown, 
  Activity, 
  BarChart3, 
  Target,
  AlertTriangle,
  CheckCircle,
  XCircle,
  Info
} from 'lucide-react'
import { formatCurrency, formatPercent } from '../lib/format.js'

export default function TechnicalAnalysis({ data }) {
  const [activeSection, setActiveSection] = useState('overview')

  if (!data) {
    return (
      <div className="bg-white rounded-lg shadow p-6">
        <div className="text-center text-gray-500">
          No technical analysis data available
        </div>
      </div>
    )
  }

  const { indicators = {}, signals = {} } = data

  const sections = [
    { id: 'overview', label: 'Overview', icon: BarChart3 },
    { id: 'trend', label: 'Trend', icon: TrendingUp },
    { id: 'momentum', label: 'Momentum', icon: Activity },
    { id: 'volatility', label: 'Volatility', icon: Target },
    { id: 'volume', label: 'Volume', icon: BarChart3 }
  ]

  const getSignalColor = (signal) => {
    switch (signal) {
      case 'BUY': return 'text-green-600 bg-green-100'
      case 'SELL': return 'text-red-600 bg-red-100'
      case 'STRONG_BUY': return 'text-green-700 bg-green-200'
      case 'STRONG_SELL': return 'text-red-700 bg-red-200'
      default: return 'text-gray-600 bg-gray-100'
    }
  }

  const getSignalIcon = (signal) => {
    switch (signal) {
      case 'BUY':
      case 'STRONG_BUY':
        return <CheckCircle className="h-4 w-4" />
      case 'SELL':
      case 'STRONG_SELL':
        return <XCircle className="h-4 w-4" />
      default:
        return <Info className="h-4 w-4" />
    }
  }

  const getRSIStatus = (rsi) => {
    if (rsi > 70) return { status: 'Overbought', color: 'text-red-600' }
    if (rsi < 30) return { status: 'Oversold', color: 'text-green-600' }
    return { status: 'Neutral', color: 'text-gray-600' }
  }

  const rsiStatus = getRSIStatus(indicators.rsi)

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white rounded-lg shadow p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-2xl font-bold text-gray-900">Technical Analysis</h2>
          <div className={`px-3 py-1 rounded-full flex items-center space-x-2 ${getSignalColor(signals.recommendation)}`}>
            {getSignalIcon(signals.recommendation)}
            <span className="font-medium">{signals.recommendation || 'HOLD'}</span>
          </div>
        </div>

        {/* Signal Summary */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          <div className="bg-gray-50 rounded-lg p-4">
            <div className="text-sm text-gray-500 mb-1">Buy Signals</div>
            <div className="text-2xl font-bold text-green-600">{signals.buy_signals || 0}</div>
          </div>
          <div className="bg-gray-50 rounded-lg p-4">
            <div className="text-sm text-gray-500 mb-1">Sell Signals</div>
            <div className="text-2xl font-bold text-red-600">{signals.sell_signals || 0}</div>
          </div>
          <div className="bg-gray-50 rounded-lg p-4">
            <div className="text-sm text-gray-500 mb-1">Signal Strength</div>
            <div className="text-2xl font-bold text-gray-900">
              {signals.signal_strength ? (signals.signal_strength * 100).toFixed(1) + '%' : '0%'}
            </div>
          </div>
        </div>

        {/* Section Navigation */}
        <div className="flex space-x-1 bg-gray-100 rounded-lg p-1">
          {sections.map((section) => {
            const Icon = section.icon
            return (
              <button
                key={section.id}
                onClick={() => setActiveSection(section.id)}
                className={`flex items-center space-x-2 px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                  activeSection === section.id
                    ? 'bg-white text-blue-600 shadow-sm'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                <Icon className="h-4 w-4" />
                <span>{section.label}</span>
              </button>
            )
          })}
        </div>
      </div>

      {/* Overview Section */}
      {activeSection === 'overview' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Key Indicators */}
          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Key Indicators</h3>
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">RSI (14)</span>
                <div className="flex items-center space-x-2">
                  <span className="font-medium">{indicators.rsi?.toFixed(2) || '—'}</span>
                  <span className={`text-xs px-2 py-1 rounded ${rsiStatus.color} bg-opacity-20`}>
                    {rsiStatus.status}
                  </span>
                </div>
              </div>
              
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">MACD</span>
                <span className="font-medium">{indicators.macd?.toFixed(3) || '—'}</span>
              </div>
              
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">MACD Signal</span>
                <span className="font-medium">{indicators.macd_signal?.toFixed(3) || '—'}</span>
              </div>
              
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">ADX</span>
                <span className="font-medium">{indicators.adx?.toFixed(2) || '—'}</span>
              </div>
            </div>
          </div>

          {/* Moving Averages */}
          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Moving Averages</h3>
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">SMA 20</span>
                <span className="font-medium">{formatCurrency(indicators.sma_20)}</span>
              </div>
              
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">SMA 50</span>
                <span className="font-medium">{formatCurrency(indicators.sma_50)}</span>
              </div>
              
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">SMA 200</span>
                <span className="font-medium">{formatCurrency(indicators.sma_200)}</span>
              </div>
              
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">EMA 12</span>
                <span className="font-medium">{formatCurrency(indicators.ema_12)}</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Trend Section */}
      {activeSection === 'trend' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Trend Indicators</h3>
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">MACD Line</span>
                <span className="font-medium">{indicators.macd?.toFixed(3) || '—'}</span>
              </div>
              
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">MACD Signal</span>
                <span className="font-medium">{indicators.macd_signal?.toFixed(3) || '—'}</span>
              </div>
              
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">MACD Histogram</span>
                <span className="font-medium">{indicators.macd_histogram?.toFixed(3) || '—'}</span>
              </div>
              
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">ADX</span>
                <span className="font-medium">{indicators.adx?.toFixed(2) || '—'}</span>
              </div>
              
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">ADX+</span>
                <span className="font-medium">{indicators.adx_pos?.toFixed(2) || '—'}</span>
              </div>
              
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">ADX-</span>
                <span className="font-medium">{indicators.adx_neg?.toFixed(2) || '—'}</span>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Pattern Recognition</h3>
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">Uptrend</span>
                <span className={`font-medium ${indicators.uptrend ? 'text-green-600' : 'text-gray-400'}`}>
                  {indicators.uptrend ? 'Yes' : 'No'}
                </span>
              </div>
              
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">Downtrend</span>
                <span className={`font-medium ${indicators.downtrend ? 'text-red-600' : 'text-gray-400'}`}>
                  {indicators.downtrend ? 'Yes' : 'No'}
                </span>
              </div>
              
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">Doji Pattern</span>
                <span className={`font-medium ${indicators.doji ? 'text-yellow-600' : 'text-gray-400'}`}>
                  {indicators.doji ? 'Yes' : 'No'}
                </span>
              </div>
              
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">Hammer Pattern</span>
                <span className={`font-medium ${indicators.hammer ? 'text-green-600' : 'text-gray-400'}`}>
                  {indicators.hammer ? 'Yes' : 'No'}
                </span>
              </div>
              
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">Shooting Star</span>
                <span className={`font-medium ${indicators.shooting_star ? 'text-red-600' : 'text-gray-400'}`}>
                  {indicators.shooting_star ? 'Yes' : 'No'}
                </span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Momentum Section */}
      {activeSection === 'momentum' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Momentum Oscillators</h3>
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">RSI (14)</span>
                <div className="flex items-center space-x-2">
                  <span className="font-medium">{indicators.rsi?.toFixed(2) || '—'}</span>
                  <span className={`text-xs px-2 py-1 rounded ${rsiStatus.color} bg-opacity-20`}>
                    {rsiStatus.status}
                  </span>
                </div>
              </div>
              
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">Stochastic %K</span>
                <span className="font-medium">{indicators.stoch_k?.toFixed(2) || '—'}</span>
              </div>
              
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">Stochastic %D</span>
                <span className="font-medium">{indicators.stoch_d?.toFixed(2) || '—'}</span>
              </div>
              
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">Williams %R</span>
                <span className="font-medium">{indicators.williams_r?.toFixed(2) || '—'}</span>
              </div>
              
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">Rate of Change</span>
                <span className="font-medium">{indicators.roc?.toFixed(2) || '—'}</span>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Additional Momentum</h3>
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">CCI</span>
                <span className="font-medium">{indicators.cci?.toFixed(2) || '—'}</span>
              </div>
              
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">Money Flow Index</span>
                <span className="font-medium">{indicators.mfi?.toFixed(2) || '—'}</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Volatility Section */}
      {activeSection === 'volatility' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Bollinger Bands</h3>
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">Upper Band</span>
                <span className="font-medium">{formatCurrency(indicators.bb_upper)}</span>
              </div>
              
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">Middle Band</span>
                <span className="font-medium">{formatCurrency(indicators.bb_middle)}</span>
              </div>
              
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">Lower Band</span>
                <span className="font-medium">{formatCurrency(indicators.bb_lower)}</span>
              </div>
              
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">Band Width</span>
                <span className="font-medium">{indicators.bb_width?.toFixed(3) || '—'}</span>
              </div>
              
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">Band Position</span>
                <span className="font-medium">{indicators.bb_percent?.toFixed(1) || '—'}%</span>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Other Volatility</h3>
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">ATR</span>
                <span className="font-medium">{formatCurrency(indicators.atr)}</span>
              </div>
              
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">Keltner Upper</span>
                <span className="font-medium">{formatCurrency(indicators.kc_upper)}</span>
              </div>
              
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">Keltner Middle</span>
                <span className="font-medium">{formatCurrency(indicators.kc_middle)}</span>
              </div>
              
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">Keltner Lower</span>
                <span className="font-medium">{formatCurrency(indicators.kc_lower)}</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Volume Section */}
      {activeSection === 'volume' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Volume Indicators</h3>
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">OBV</span>
                <span className="font-medium">{indicators.obv?.toLocaleString() || '—'}</span>
              </div>
              
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">VPT</span>
                <span className="font-medium">{indicators.vpt?.toLocaleString() || '—'}</span>
              </div>
              
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">A/D Line</span>
                <span className="font-medium">{indicators.ad?.toLocaleString() || '—'}</span>
              </div>
              
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">Chaikin MF</span>
                <span className="font-medium">{indicators.cmf?.toFixed(3) || '—'}</span>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Volume Analysis</h3>
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">Volume SMA (20)</span>
                <span className="font-medium">{indicators.volume_sma_20?.toLocaleString() || '—'}</span>
              </div>
              
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">Volume Ratio</span>
                <span className="font-medium">{indicators.volume_ratio?.toFixed(2) || '—'}</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
