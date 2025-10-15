import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { 
  TrendingUp, 
  TrendingDown, 
  BarChart3, 
  Brain, 
  Newspaper, 
  Target,
  AlertTriangle,
  CheckCircle,
  XCircle,
  Activity
} from 'lucide-react'
import SearchBar from './SearchBar.jsx'
import AdvancedChart from './AdvancedChart.jsx'
import TechnicalAnalysis from './TechnicalAnalysis.jsx'
import SentimentAnalysis from './SentimentAnalysis.jsx'
import MLPredictions from './MLPredictions.jsx'
import NewsPanel from './NewsPanel.jsx'
import RecommendationCard from './RecommendationCard.jsx'
import { fetchComprehensiveAnalysis } from '../lib/api.js'
import { formatCurrency, formatPercent } from '../lib/format.js'

export default function Dashboard() {
  const [symbol, setSymbol] = useState('AAPL')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [data, setData] = useState(null)
  const [activeTab, setActiveTab] = useState('overview')

  const loadAnalysis = async (ticker) => {
    setLoading(true)
    setError('')
    try {
      const response = await fetchComprehensiveAnalysis(ticker)
      setData(response)
      setSymbol(ticker.toUpperCase())
    } catch (e) {
      setError('Failed to load comprehensive analysis. Please check the symbol and try again.')
      console.error('Analysis error:', e)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadAnalysis(symbol)
  }, [])

  const tabs = [
    { id: 'overview', label: 'Overview', icon: BarChart3 },
    { id: 'technical', label: 'Technical', icon: Activity },
    { id: 'sentiment', label: 'Sentiment', icon: Brain },
    { id: 'predictions', label: 'Predictions', icon: Target },
    { id: 'news', label: 'News', icon: Newspaper }
  ]

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading comprehensive analysis...</p>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center max-w-md mx-auto p-6">
          <XCircle className="h-16 w-16 text-red-500 mx-auto mb-4" />
          <h2 className="text-xl font-semibold text-gray-900 mb-2">Analysis Failed</h2>
          <p className="text-gray-600 mb-4">{error}</p>
          <button
            onClick={() => loadAnalysis(symbol)}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            Try Again
          </button>
        </div>
      </div>
    )
  }

  if (!data) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-600">No data available</p>
        </div>
      </div>
    )
  }

  const basicData = data.basic_data || {}
  const technicalData = data.technical_analysis || {}
  const sentimentData = data.sentiment_analysis || {}
  const predictionData = data.ml_predictions || {}

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <TrendingUp className="h-8 w-8 text-blue-600" />
                <h1 className="text-xl font-bold text-gray-900">AI Stock Analyst</h1>
              </div>
            </div>
            <div className="flex-1 max-w-md mx-8">
              <SearchBar onSearch={loadAnalysis} defaultValue={symbol} loading={loading} />
            </div>
            <div className="flex items-center space-x-2">
              <span className="text-sm text-gray-500">Last updated:</span>
              <span className="text-sm font-medium text-gray-900">
                {new Date(data.timestamp).toLocaleTimeString()}
              </span>
            </div>
          </div>
        </div>
      </header>

      {/* Tab Navigation */}
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="flex space-x-8">
            {tabs.map((tab) => {
              const Icon = tab.icon
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center space-x-2 py-4 px-1 border-b-2 font-medium text-sm transition-colors ${
                    activeTab === tab.id
                      ? 'border-blue-500 text-blue-600'
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  <span>{tab.label}</span>
                </button>
              )
            })}
          </nav>
        </div>
      </div>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {activeTab === 'overview' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="space-y-6"
          >
            {/* Key Metrics */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="bg-white rounded-lg shadow p-6">
                <div className="flex items-center">
                  <div className="flex-shrink-0">
                    <TrendingUp className="h-8 w-8 text-green-500" />
                  </div>
                  <div className="ml-4">
                    <p className="text-sm font-medium text-gray-500">Current Price</p>
                    <p className="text-2xl font-semibold text-gray-900">
                      {formatCurrency(basicData.latest?.close)}
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-lg shadow p-6">
                <div className="flex items-center">
                  <div className="flex-shrink-0">
                    <Activity className="h-8 w-8 text-blue-500" />
                  </div>
                  <div className="ml-4">
                    <p className="text-sm font-medium text-gray-500">Volume</p>
                    <p className="text-2xl font-semibold text-gray-900">
                      {basicData.latest?.volume?.toLocaleString() || '—'}
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-lg shadow p-6">
                <div className="flex items-center">
                  <div className="flex-shrink-0">
                    <Target className="h-8 w-8 text-purple-500" />
                  </div>
                  <div className="ml-4">
                    <p className="text-sm font-medium text-gray-500">AI Recommendation</p>
                    <p className="text-2xl font-semibold text-gray-900">
                      {data.recommendation?.recommendation || 'HOLD'}
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-lg shadow p-6">
                <div className="flex items-center">
                  <div className="flex-shrink-0">
                    <Brain className="h-8 w-8 text-orange-500" />
                  </div>
                  <div className="ml-4">
                    <p className="text-sm font-medium text-gray-500">Sentiment</p>
                    <p className="text-2xl font-semibold text-gray-900">
                      {sentimentData.overall?.sentiment || 'neutral'}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Chart and Recommendation */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2">
                <div className="bg-white rounded-lg shadow">
                  <div className="p-6 border-b">
                    <h3 className="text-lg font-semibold text-gray-900">Price Chart & Technical Analysis</h3>
                  </div>
                  <div className="p-6">
                    <AdvancedChart 
                      data={basicData.prices || []} 
                      indicators={technicalData.indicators || {}}
                    />
                  </div>
                </div>
              </div>

              <div className="space-y-6">
                <RecommendationCard recommendation={data.recommendation} />
                
                <div className="bg-white rounded-lg shadow p-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Stats</h3>
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-500">P/E Ratio</span>
                      <span className="text-sm font-medium">{basicData.fundamentals?.pe_ratio || '—'}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-500">EPS</span>
                      <span className="text-sm font-medium">{basicData.fundamentals?.eps || '—'}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-500">Market Cap</span>
                      <span className="text-sm font-medium">{basicData.fundamentals?.market_cap || '—'}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-500">RSI</span>
                      <span className="text-sm font-medium">{technicalData.indicators?.rsi?.toFixed(2) || '—'}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {activeTab === 'technical' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <TechnicalAnalysis data={technicalData} />
          </motion.div>
        )}

        {activeTab === 'sentiment' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <SentimentAnalysis data={sentimentData} />
          </motion.div>
        )}

        {activeTab === 'predictions' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <MLPredictions data={predictionData} />
          </motion.div>
        )}

        {activeTab === 'news' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <NewsPanel data={sentimentData.news} />
          </motion.div>
        )}
      </main>
    </div>
  )
}
