import { 
  TrendingUp, 
  TrendingDown, 
  AlertTriangle,
  CheckCircle,
  XCircle,
  Info,
  Target,
  Shield,
  Clock
} from 'lucide-react'
import { formatCurrency } from '../lib/format.js'

export default function RecommendationCard({ recommendation }) {
  if (!recommendation) {
    return (
      <div className="bg-white rounded-lg shadow p-6">
        <div className="text-center text-gray-500">
          No recommendation available
        </div>
      </div>
    )
  }

  const getRecommendationColor = (rec) => {
    switch (rec) {
      case 'STRONG_BUY': return 'text-green-700 bg-green-100 border-green-200'
      case 'BUY': return 'text-green-600 bg-green-50 border-green-100'
      case 'HOLD': return 'text-gray-600 bg-gray-50 border-gray-100'
      case 'SELL': return 'text-red-600 bg-red-50 border-red-100'
      case 'STRONG_SELL': return 'text-red-700 bg-red-100 border-red-200'
      default: return 'text-gray-600 bg-gray-50 border-gray-100'
    }
  }

  const getRecommendationIcon = (rec) => {
    switch (rec) {
      case 'STRONG_BUY':
      case 'BUY':
        return <CheckCircle className="h-5 w-5" />
      case 'STRONG_SELL':
      case 'SELL':
        return <XCircle className="h-5 w-5" />
      default:
        return <Info className="h-5 w-5" />
    }
  }

  const getRiskColor = (risk) => {
    switch (risk) {
      case 'HIGH': return 'text-red-600 bg-red-100'
      case 'MEDIUM': return 'text-yellow-600 bg-yellow-100'
      case 'LOW': return 'text-green-600 bg-green-100'
      default: return 'text-gray-600 bg-gray-100'
    }
  }

  const getTimeHorizonColor = (horizon) => {
    switch (horizon) {
      case 'SHORT_TERM': return 'text-blue-600 bg-blue-100'
      case 'MEDIUM_TERM': return 'text-purple-600 bg-purple-100'
      case 'LONG_TERM': return 'text-indigo-600 bg-indigo-100'
      default: return 'text-gray-600 bg-gray-100'
    }
  }

  const confidencePercentage = Math.round((recommendation.confidence || 0) * 100)

  return (
    <div className="bg-white rounded-lg shadow p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-gray-900">AI Recommendation</h3>
        <div className={`px-3 py-1 rounded-full flex items-center space-x-2 border ${getRecommendationColor(recommendation.recommendation)}`}>
          {getRecommendationIcon(recommendation.recommendation)}
          <span className="font-medium">{recommendation.recommendation}</span>
        </div>
      </div>

      {/* Confidence Level */}
      <div className="mb-4">
        <div className="flex justify-between items-center mb-2">
          <span className="text-sm text-gray-600">Confidence Level</span>
          <span className="text-sm font-medium">{confidencePercentage}%</span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div 
            className={`h-2 rounded-full ${
              confidencePercentage > 70 ? 'bg-green-500' : 
              confidencePercentage > 40 ? 'bg-yellow-500' : 'bg-red-500'
            }`}
            style={{ width: `${confidencePercentage}%` }}
          ></div>
        </div>
      </div>

      {/* Price Target */}
      {recommendation.price_target && (
        <div className="mb-4 p-3 bg-blue-50 rounded-lg">
          <div className="flex items-center space-x-2 mb-1">
            <Target className="h-4 w-4 text-blue-600" />
            <span className="text-sm font-medium text-blue-900">Price Target</span>
          </div>
          <div className="text-xl font-bold text-blue-900">
            {formatCurrency(recommendation.price_target)}
          </div>
        </div>
      )}

      {/* Risk and Time Horizon */}
      <div className="grid grid-cols-2 gap-4 mb-4">
        <div className="text-center">
          <div className="flex items-center justify-center space-x-1 mb-1">
            <Shield className="h-4 w-4 text-gray-500" />
            <span className="text-sm text-gray-600">Risk Level</span>
          </div>
          <span className={`text-sm font-medium px-2 py-1 rounded ${getRiskColor(recommendation.risk_level)}`}>
            {recommendation.risk_level || 'MEDIUM'}
          </span>
        </div>
        
        <div className="text-center">
          <div className="flex items-center justify-center space-x-1 mb-1">
            <Clock className="h-4 w-4 text-gray-500" />
            <span className="text-sm text-gray-600">Time Horizon</span>
          </div>
          <span className={`text-sm font-medium px-2 py-1 rounded ${getTimeHorizonColor(recommendation.time_horizon)}`}>
            {recommendation.time_horizon || 'SHORT_TERM'}
          </span>
        </div>
      </div>

      {/* Reasoning */}
      {recommendation.reasoning && recommendation.reasoning.length > 0 && (
        <div className="mb-4">
          <h4 className="text-sm font-medium text-gray-900 mb-2">Key Factors</h4>
          <ul className="space-y-1">
            {recommendation.reasoning.map((reason, index) => (
              <li key={index} className="text-sm text-gray-600 flex items-start space-x-2">
                <span className="text-blue-500 mt-0.5">•</span>
                <span>{reason}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Factor Breakdown */}
      {recommendation.factors && (
        <div>
          <h4 className="text-sm font-medium text-gray-900 mb-2">Factor Analysis</h4>
          <div className="space-y-2">
            <div className="flex justify-between items-center">
              <span className="text-xs text-gray-600">Technical</span>
              <span className={`text-xs px-2 py-1 rounded ${
                recommendation.factors.technical === 'BUY' ? 'text-green-600 bg-green-100' :
                recommendation.factors.technical === 'SELL' ? 'text-red-600 bg-red-100' :
                'text-gray-600 bg-gray-100'
              }`}>
                {recommendation.factors.technical || 'NEUTRAL'}
              </span>
            </div>
            
            <div className="flex justify-between items-center">
              <span className="text-xs text-gray-600">Sentiment</span>
              <span className={`text-xs px-2 py-1 rounded ${
                recommendation.factors.sentiment === 'positive' ? 'text-green-600 bg-green-100' :
                recommendation.factors.sentiment === 'negative' ? 'text-red-600 bg-red-100' :
                'text-gray-600 bg-gray-100'
              }`}>
                {recommendation.factors.sentiment || 'neutral'}
              </span>
            </div>
            
            <div className="flex justify-between items-center">
              <span className="text-xs text-gray-600">ML Prediction</span>
              <span className={`text-xs px-2 py-1 rounded ${
                recommendation.factors.ml_prediction === 'BULLISH' ? 'text-green-600 bg-green-100' :
                recommendation.factors.ml_prediction === 'BEARISH' ? 'text-red-600 bg-red-100' :
                'text-gray-600 bg-gray-100'
              }`}>
                {recommendation.factors.ml_prediction || 'NEUTRAL'}
              </span>
            </div>
            
            <div className="flex justify-between items-center">
              <span className="text-xs text-gray-600">Fundamentals</span>
              <span className={`text-xs px-2 py-1 rounded ${
                recommendation.factors.fundamentals === 'STRONG' ? 'text-green-600 bg-green-100' :
                recommendation.factors.fundamentals === 'WEAK' ? 'text-red-600 bg-red-100' :
                'text-gray-600 bg-gray-100'
              }`}>
                {recommendation.factors.fundamentals || 'NEUTRAL'}
              </span>
            </div>
          </div>
        </div>
      )}

      {/* Disclaimer */}
      <div className="mt-4 p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
        <div className="flex items-start space-x-2">
          <AlertTriangle className="h-4 w-4 text-yellow-600 mt-0.5 flex-shrink-0" />
          <p className="text-xs text-yellow-800">
            This recommendation is generated by AI and should not be considered as financial advice. 
            Always conduct your own research and consult with a financial advisor before making investment decisions.
          </p>
        </div>
      </div>
    </div>
  )
}
