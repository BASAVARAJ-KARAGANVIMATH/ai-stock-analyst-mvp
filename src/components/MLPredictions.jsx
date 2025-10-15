import { useState } from 'react'
import { 
  Brain, 
  TrendingUp, 
  TrendingDown, 
  Target,
  BarChart3,
  Activity,
  AlertTriangle,
  CheckCircle,
  XCircle,
  Info,
  Zap
} from 'lucide-react'
import { formatCurrency, formatPercent } from '../lib/format.js'

export default function MLPredictions({ data }) {
  const [activeTab, setActiveTab] = useState('overview')

  if (!data) {
    return (
      <div className="bg-white rounded-lg shadow p-6">
        <div className="text-center text-gray-500">
          No ML prediction data available
        </div>
      </div>
    )
  }

  const { 
    training_results = {}, 
    ml_predictions = {}, 
    lstm_results = {}, 
    lstm_predictions = {},
    current_price = 0
  } = data

  const tabs = [
    { id: 'overview', label: 'Overview', icon: BarChart3 },
    { id: 'models', label: 'Models', icon: Brain },
    { id: 'lstm', label: 'LSTM', icon: Activity },
    { id: 'ensemble', label: 'Ensemble', icon: Target }
  ]

  const getPredictionColor = (prediction, current) => {
    if (!prediction || !current) return 'text-gray-600'
    const change = (prediction - current) / current
    if (change > 0.05) return 'text-green-600'
    if (change < -0.05) return 'text-red-600'
    return 'text-gray-600'
  }

  const getPredictionIcon = (prediction, current) => {
    if (!prediction || !current) return <Info className="h-4 w-4" />
    const change = (prediction - current) / current
    if (change > 0.05) return <TrendingUp className="h-4 w-4" />
    if (change < -0.05) return <TrendingDown className="h-4 w-4" />
    return <Activity className="h-4 w-4" />
  }

  const getModelPerformance = (modelName) => {
    const model = training_results[modelName]
    if (!model || model.error) return { status: 'Error', color: 'text-red-600' }
    
    const r2 = model.r2 || 0
    if (r2 > 0.8) return { status: 'Excellent', color: 'text-green-600' }
    if (r2 > 0.6) return { status: 'Good', color: 'text-blue-600' }
    if (r2 > 0.4) return { status: 'Fair', color: 'text-yellow-600' }
    return { status: 'Poor', color: 'text-red-600' }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white rounded-lg shadow p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-2xl font-bold text-gray-900">ML Predictions</h2>
          <div className="flex items-center space-x-2">
            <Zap className="h-5 w-5 text-yellow-500" />
            <span className="text-sm text-gray-600">AI-Powered</span>
          </div>
        </div>

        {/* Current Price */}
        <div className="bg-gray-50 rounded-lg p-4 mb-6">
          <div className="text-sm text-gray-500 mb-1">Current Price</div>
          <div className="text-3xl font-bold text-gray-900">
            {formatCurrency(current_price)}
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="flex space-x-1 bg-gray-100 rounded-lg p-1">
          {tabs.map((tab) => {
            const Icon = tab.icon
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center space-x-2 px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                  activeTab === tab.id
                    ? 'bg-white text-blue-600 shadow-sm'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                <Icon className="h-4 w-4" />
                <span>{tab.label}</span>
              </button>
            )
          })}
        </div>
      </div>

      {/* Overview Tab */}
      {activeTab === 'overview' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Ensemble Prediction */}
          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Ensemble Prediction</h3>
            {ml_predictions.ensemble ? (
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Predicted Price</span>
                  <div className="flex items-center space-x-2">
                    {getPredictionIcon(ml_predictions.ensemble, current_price)}
                    <span className={`text-2xl font-bold ${getPredictionColor(ml_predictions.ensemble, current_price)}`}>
                      {formatCurrency(ml_predictions.ensemble)}
                    </span>
                  </div>
                </div>
                
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Expected Change</span>
                  <span className={`text-lg font-semibold ${getPredictionColor(ml_predictions.ensemble, current_price)}`}>
                    {formatPercent((ml_predictions.ensemble - current_price) / current_price)}
                  </span>
                </div>
                
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Price Difference</span>
                  <span className={`text-lg font-semibold ${getPredictionColor(ml_predictions.ensemble, current_price)}`}>
                    {formatCurrency(ml_predictions.ensemble - current_price)}
                  </span>
                </div>
              </div>
            ) : (
              <div className="text-gray-500 text-center py-4">No ensemble prediction available</div>
            )}
          </div>

          {/* LSTM Prediction */}
          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">LSTM Prediction</h3>
            {lstm_predictions.lstm_prediction ? (
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Predicted Price</span>
                  <div className="flex items-center space-x-2">
                    {getPredictionIcon(lstm_predictions.lstm_prediction, current_price)}
                    <span className={`text-2xl font-bold ${getPredictionColor(lstm_predictions.lstm_prediction, current_price)}`}>
                      {formatCurrency(lstm_predictions.lstm_prediction)}
                    </span>
                  </div>
                </div>
                
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Expected Change</span>
                  <span className={`text-lg font-semibold ${getPredictionColor(lstm_predictions.lstm_prediction, current_price)}`}>
                    {formatPercent((lstm_predictions.lstm_prediction - current_price) / current_price)}
                  </span>
                </div>
                
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Price Difference</span>
                  <span className={`text-lg font-semibold ${getPredictionColor(lstm_predictions.lstm_prediction, current_price)}`}>
                    {formatCurrency(lstm_predictions.lstm_prediction - current_price)}
                  </span>
                </div>
              </div>
            ) : (
              <div className="text-gray-500 text-center py-4">No LSTM prediction available</div>
            )}
          </div>
        </div>
      )}

      {/* Models Tab */}
      {activeTab === 'models' && (
        <div className="space-y-6">
          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Individual Model Predictions</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {Object.entries(ml_predictions).map(([modelName, prediction]) => {
                if (modelName === 'ensemble' || typeof prediction !== 'number') return null
                
                const performance = getModelPerformance(modelName)
                const change = (prediction - current_price) / current_price
                
                return (
                  <div key={modelName} className="border border-gray-200 rounded-lg p-4">
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="font-medium text-gray-900 capitalize">
                        {modelName.replace('_', ' ')}
                      </h4>
                      <span className={`text-xs px-2 py-1 rounded ${performance.color} bg-opacity-20`}>
                        {performance.status}
                      </span>
                    </div>
                    
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-gray-600">Prediction</span>
                        <div className="flex items-center space-x-1">
                          {getPredictionIcon(prediction, current_price)}
                          <span className={`font-semibold ${getPredictionColor(prediction, current_price)}`}>
                            {formatCurrency(prediction)}
                          </span>
                        </div>
                      </div>
                      
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-gray-600">Change</span>
                        <span className={`text-sm font-medium ${getPredictionColor(prediction, current_price)}`}>
                          {formatPercent(change)}
                        </span>
                      </div>
                      
                      {training_results[modelName] && !training_results[modelName].error && (
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-gray-600">R² Score</span>
                          <span className="text-sm font-medium">
                            {training_results[modelName].r2?.toFixed(3) || '—'}
                          </span>
                        </div>
                      )}
                    </div>
                  </div>
                )
              })}
            </div>
          </div>

          {/* Model Performance */}
          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Model Performance</h3>
            <div className="space-y-4">
              {Object.entries(training_results).map(([modelName, results]) => {
                if (modelName === 'best_model' || modelName === 'best_r2' || modelName === 'error') return null
                
                const performance = getModelPerformance(modelName)
                
                return (
                  <div key={modelName} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <div className="flex items-center space-x-3">
                      <Brain className="h-5 w-5 text-blue-500" />
                      <span className="font-medium text-gray-900 capitalize">
                        {modelName.replace('_', ' ')}
                      </span>
                    </div>
                    
                    <div className="flex items-center space-x-4">
                      <div className="text-right">
                        <div className="text-sm text-gray-600">R² Score</div>
                        <div className="font-semibold">
                          {results.r2?.toFixed(3) || '—'}
                        </div>
                      </div>
                      
                      <div className="text-right">
                        <div className="text-sm text-gray-600">RMSE</div>
                        <div className="font-semibold">
                          {results.rmse?.toFixed(3) || '—'}
                        </div>
                      </div>
                      
                      <span className={`text-xs px-2 py-1 rounded ${performance.color} bg-opacity-20`}>
                        {performance.status}
                      </span>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      )}

      {/* LSTM Tab */}
      {activeTab === 'lstm' && (
        <div className="space-y-6">
          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">LSTM Model Details</h3>
            
            {lstm_results.error ? (
              <div className="text-center py-8">
                <AlertTriangle className="h-12 w-12 text-red-500 mx-auto mb-4" />
                <p className="text-red-600 font-medium">LSTM Training Failed</p>
                <p className="text-gray-500 text-sm mt-2">{lstm_results.error}</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-gray-50 rounded-lg p-4">
                  <div className="text-sm text-gray-500 mb-1">Training Loss</div>
                  <div className="text-2xl font-bold text-gray-900">
                    {lstm_results.train_loss?.toFixed(4) || '—'}
                  </div>
                </div>
                
                <div className="bg-gray-50 rounded-lg p-4">
                  <div className="text-sm text-gray-500 mb-1">Test Loss</div>
                  <div className="text-2xl font-bold text-gray-900">
                    {lstm_results.test_loss?.toFixed(4) || '—'}
                  </div>
                </div>
                
                <div className="bg-gray-50 rounded-lg p-4">
                  <div className="text-sm text-gray-500 mb-1">Epochs</div>
                  <div className="text-2xl font-bold text-gray-900">
                    {lstm_results.epochs || '—'}
                  </div>
                </div>
              </div>
            )}
          </div>

          {lstm_predictions.lstm_prediction && (
            <div className="bg-white rounded-lg shadow p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">LSTM Prediction Analysis</h3>
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">Current Price</span>
                  <span className="font-medium">{formatCurrency(current_price)}</span>
                </div>
                
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">LSTM Prediction</span>
                  <span className="font-medium">{formatCurrency(lstm_predictions.lstm_prediction)}</span>
                </div>
                
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">Expected Change</span>
                  <span className={`font-medium ${getPredictionColor(lstm_predictions.lstm_prediction, current_price)}`}>
                    {formatPercent((lstm_predictions.lstm_prediction - current_price) / current_price)}
                  </span>
                </div>
                
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">Confidence</span>
                  <span className="font-medium">
                    {lstm_results.train_loss && lstm_results.test_loss ? 
                      (Math.max(0, 1 - Math.abs(lstm_results.train_loss - lstm_results.test_loss) / lstm_results.train_loss) * 100).toFixed(1) + '%' : 
                      '—'
                    }
                  </span>
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Ensemble Tab */}
      {activeTab === 'ensemble' && (
        <div className="space-y-6">
          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Ensemble Analysis</h3>
            
            <div className="space-y-6">
              {/* Prediction Comparison */}
              <div>
                <h4 className="text-md font-semibold text-gray-900 mb-3">Prediction Comparison</h4>
                <div className="space-y-3">
                  {Object.entries(ml_predictions).map(([modelName, prediction]) => {
                    if (typeof prediction !== 'number') return null
                    
                    const change = (prediction - current_price) / current_price
                    const isEnsemble = modelName === 'ensemble'
                    
                    return (
                      <div key={modelName} className={`flex items-center justify-between p-3 rounded-lg ${
                        isEnsemble ? 'bg-blue-50 border-2 border-blue-200' : 'bg-gray-50'
                      }`}>
                        <div className="flex items-center space-x-3">
                          {isEnsemble ? (
                            <Target className="h-5 w-5 text-blue-500" />
                          ) : (
                            <Brain className="h-5 w-5 text-gray-500" />
                          )}
                          <span className={`font-medium ${isEnsemble ? 'text-blue-900' : 'text-gray-900'}`}>
                            {isEnsemble ? 'Ensemble' : modelName.replace('_', ' ').toUpperCase()}
                          </span>
                        </div>
                        
                        <div className="flex items-center space-x-4">
                          <span className={`font-semibold ${getPredictionColor(prediction, current_price)}`}>
                            {formatCurrency(prediction)}
                          </span>
                          <span className={`text-sm ${getPredictionColor(prediction, current_price)}`}>
                            {formatPercent(change)}
                          </span>
                        </div>
                      </div>
                    )
                  })}
                </div>
              </div>

              {/* Consensus Analysis */}
              <div>
                <h4 className="text-md font-semibold text-gray-900 mb-3">Consensus Analysis</h4>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="bg-gray-50 rounded-lg p-4">
                    <div className="text-sm text-gray-500 mb-1">Bullish Models</div>
                    <div className="text-2xl font-bold text-green-600">
                      {Object.values(ml_predictions).filter(p => 
                        typeof p === 'number' && p > current_price * 1.02
                      ).length}
                    </div>
                  </div>
                  
                  <div className="bg-gray-50 rounded-lg p-4">
                    <div className="text-sm text-gray-500 mb-1">Bearish Models</div>
                    <div className="text-2xl font-bold text-red-600">
                      {Object.values(ml_predictions).filter(p => 
                        typeof p === 'number' && p < current_price * 0.98
                      ).length}
                    </div>
                  </div>
                  
                  <div className="bg-gray-50 rounded-lg p-4">
                    <div className="text-sm text-gray-500 mb-1">Neutral Models</div>
                    <div className="text-2xl font-bold text-gray-600">
                      {Object.values(ml_predictions).filter(p => 
                        typeof p === 'number' && p >= current_price * 0.98 && p <= current_price * 1.02
                      ).length}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
