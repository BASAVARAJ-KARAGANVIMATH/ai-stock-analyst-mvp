import { useState } from 'react'
import { 
  Brain, 
  TrendingUp, 
  TrendingDown, 
  Newspaper, 
  MessageCircle, 
  Users,
  BarChart3,
  Activity,
  AlertTriangle,
  CheckCircle,
  XCircle
} from 'lucide-react'
import { formatPercent } from '../lib/format.js'

export default function SentimentAnalysis({ data }) {
  const [activeTab, setActiveTab] = useState('overview')

  if (!data) {
    return (
      <div className="bg-white rounded-lg shadow p-6">
        <div className="text-center text-gray-500">
          No sentiment analysis data available
        </div>
      </div>
    )
  }

  const { overall = {}, news = {}, social = {}, analyst = {} } = data

  const tabs = [
    { id: 'overview', label: 'Overview', icon: BarChart3 },
    { id: 'news', label: 'News', icon: Newspaper },
    { id: 'social', label: 'Social', icon: MessageCircle },
    { id: 'analyst', label: 'Analyst', icon: Users }
  ]

  const getSentimentColor = (sentiment) => {
    switch (sentiment) {
      case 'positive': return 'text-green-600 bg-green-100'
      case 'negative': return 'text-red-600 bg-red-100'
      case 'neutral': return 'text-gray-600 bg-gray-100'
      default: return 'text-gray-600 bg-gray-100'
    }
  }

  const getSentimentIcon = (sentiment) => {
    switch (sentiment) {
      case 'positive': return <TrendingUp className="h-4 w-4" />
      case 'negative': return <TrendingDown className="h-4 w-4" />
      default: return <Activity className="h-4 w-4" />
    }
  }

  const getConfidenceLevel = (confidence) => {
    if (confidence > 0.7) return { level: 'High', color: 'text-green-600' }
    if (confidence > 0.4) return { level: 'Medium', color: 'text-yellow-600' }
    return { level: 'Low', color: 'text-red-600' }
  }

  const overallConfidence = getConfidenceLevel(overall.confidence)

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white rounded-lg shadow p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-2xl font-bold text-gray-900">Sentiment Analysis</h2>
          <div className={`px-3 py-1 rounded-full flex items-center space-x-2 ${getSentimentColor(overall.sentiment)}`}>
            {getSentimentIcon(overall.sentiment)}
            <span className="font-medium capitalize">{overall.sentiment || 'neutral'}</span>
          </div>
        </div>

        {/* Overall Sentiment Score */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          <div className="bg-gray-50 rounded-lg p-4">
            <div className="text-sm text-gray-500 mb-1">Overall Score</div>
            <div className="text-2xl font-bold text-gray-900">
              {overall.score ? (overall.score * 100).toFixed(1) : '0.0'}%
            </div>
          </div>
          <div className="bg-gray-50 rounded-lg p-4">
            <div className="text-sm text-gray-500 mb-1">Confidence</div>
            <div className="text-2xl font-bold text-gray-900">
              {overall.confidence ? (overall.confidence * 100).toFixed(1) : '0.0'}%
            </div>
          </div>
          <div className="bg-gray-50 rounded-lg p-4">
            <div className="text-sm text-gray-500 mb-1">Confidence Level</div>
            <div className={`text-2xl font-bold ${overallConfidence.color}`}>
              {overallConfidence.level}
            </div>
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
          {/* Sentiment Distribution */}
          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Sentiment Distribution</h3>
            {news.distribution ? (
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">Positive</span>
                  <div className="flex items-center space-x-2">
                    <div className="w-32 bg-gray-200 rounded-full h-2">
                      <div 
                        className="bg-green-500 h-2 rounded-full" 
                        style={{ width: `${(news.distribution.positive / (news.distribution.positive + news.distribution.negative + news.distribution.neutral)) * 100}%` }}
                      ></div>
                    </div>
                    <span className="text-sm font-medium">{news.distribution.positive}</span>
                  </div>
                </div>
                
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">Neutral</span>
                  <div className="flex items-center space-x-2">
                    <div className="w-32 bg-gray-200 rounded-full h-2">
                      <div 
                        className="bg-gray-500 h-2 rounded-full" 
                        style={{ width: `${(news.distribution.neutral / (news.distribution.positive + news.distribution.negative + news.distribution.neutral)) * 100}%` }}
                      ></div>
                    </div>
                    <span className="text-sm font-medium">{news.distribution.neutral}</span>
                  </div>
                </div>
                
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">Negative</span>
                  <div className="flex items-center space-x-2">
                    <div className="w-32 bg-gray-200 rounded-full h-2">
                      <div 
                        className="bg-red-500 h-2 rounded-full" 
                        style={{ width: `${(news.distribution.negative / (news.distribution.positive + news.distribution.negative + news.distribution.neutral)) * 100}%` }}
                      ></div>
                    </div>
                    <span className="text-sm font-medium">{news.distribution.negative}</span>
                  </div>
                </div>
              </div>
            ) : (
              <div className="text-gray-500 text-center py-4">No distribution data available</div>
            )}
          </div>

          {/* Source Breakdown */}
          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Source Breakdown</h3>
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <div className="flex items-center space-x-2">
                  <Newspaper className="h-4 w-4 text-blue-500" />
                  <span className="text-sm text-gray-600">News Sentiment</span>
                </div>
                <div className="flex items-center space-x-2">
                  <span className={`text-sm px-2 py-1 rounded ${getSentimentColor(news.sentiment)}`}>
                    {news.sentiment || 'neutral'}
                  </span>
                  <span className="text-sm font-medium">
                    {news.sentiment_score ? (news.sentiment_score * 100).toFixed(1) : '0.0'}%
                  </span>
                </div>
              </div>
              
              <div className="flex justify-between items-center">
                <div className="flex items-center space-x-2">
                  <MessageCircle className="h-4 w-4 text-green-500" />
                  <span className="text-sm text-gray-600">Social Sentiment</span>
                </div>
                <div className="flex items-center space-x-2">
                  <span className={`text-sm px-2 py-1 rounded ${getSentimentColor(social.overall_social?.sentiment)}`}>
                    {social.overall_social?.sentiment || 'neutral'}
                  </span>
                  <span className="text-sm font-medium">
                    {social.overall_social?.score ? (social.overall_social.score * 100).toFixed(1) : '0.0'}%
                  </span>
                </div>
              </div>
              
              <div className="flex justify-between items-center">
                <div className="flex items-center space-x-2">
                  <Users className="h-4 w-4 text-purple-500" />
                  <span className="text-sm text-gray-600">Analyst Sentiment</span>
                </div>
                <div className="flex items-center space-x-2">
                  <span className={`text-sm px-2 py-1 rounded ${getSentimentColor(analyst.sentiment_score > 0.1 ? 'positive' : analyst.sentiment_score < -0.1 ? 'negative' : 'neutral')}`}>
                    {analyst.sentiment_score > 0.1 ? 'positive' : analyst.sentiment_score < -0.1 ? 'negative' : 'neutral'}
                  </span>
                  <span className="text-sm font-medium">
                    {analyst.sentiment_score ? (analyst.sentiment_score * 100).toFixed(1) : '0.0'}%
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* News Tab */}
      {activeTab === 'news' && (
        <div className="space-y-6">
          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">News Analysis</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
              <div className="bg-gray-50 rounded-lg p-4">
                <div className="text-sm text-gray-500 mb-1">Total Articles</div>
                <div className="text-2xl font-bold text-gray-900">{news.total_articles || 0}</div>
              </div>
              <div className="bg-gray-50 rounded-lg p-4">
                <div className="text-sm text-gray-500 mb-1">Analyzed</div>
                <div className="text-2xl font-bold text-gray-900">{news.articles_analyzed || 0}</div>
              </div>
              <div className="bg-gray-50 rounded-lg p-4">
                <div className="text-sm text-gray-500 mb-1">Sentiment Score</div>
                <div className="text-2xl font-bold text-gray-900">
                  {news.sentiment_score ? (news.sentiment_score * 100).toFixed(1) : '0.0'}%
                </div>
              </div>
            </div>

            {/* Recent Articles */}
            {news.recent_articles && news.recent_articles.length > 0 && (
              <div>
                <h4 className="text-md font-semibold text-gray-900 mb-3">Recent Articles</h4>
                <div className="space-y-3">
                  {news.recent_articles.slice(0, 5).map((article, index) => (
                    <div key={index} className="border border-gray-200 rounded-lg p-4">
                      <div className="flex justify-between items-start mb-2">
                        <h5 className="text-sm font-medium text-gray-900 line-clamp-2">
                          {article.title}
                        </h5>
                        <span className={`text-xs px-2 py-1 rounded ml-2 ${getSentimentColor(article.sentiment)}`}>
                          {article.sentiment}
                        </span>
                      </div>
                      <div className="flex justify-between items-center text-xs text-gray-500">
                        <span>{new Date(article.publishedAt).toLocaleDateString()}</span>
                        <span>Score: {(article.sentiment_score * 100).toFixed(1)}%</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Social Tab */}
      {activeTab === 'social' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Twitter Sentiment</h3>
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">Sentiment</span>
                <span className={`text-sm px-2 py-1 rounded ${getSentimentColor(social.twitter_sentiment?.sentiment)}`}>
                  {social.twitter_sentiment?.sentiment || 'neutral'}
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">Score</span>
                <span className="font-medium">
                  {social.twitter_sentiment?.score ? (social.twitter_sentiment.score * 100).toFixed(1) : '0.0'}%
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">Tweets Analyzed</span>
                <span className="font-medium">{social.twitter_sentiment?.tweets_analyzed || 0}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">Confidence</span>
                <span className="font-medium">
                  {social.twitter_sentiment?.confidence ? (social.twitter_sentiment.confidence * 100).toFixed(1) : '0.0'}%
                </span>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Reddit Sentiment</h3>
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">Sentiment</span>
                <span className={`text-sm px-2 py-1 rounded ${getSentimentColor(social.reddit_sentiment?.sentiment)}`}>
                  {social.reddit_sentiment?.sentiment || 'neutral'}
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">Score</span>
                <span className="font-medium">
                  {social.reddit_sentiment?.score ? (social.reddit_sentiment.score * 100).toFixed(1) : '0.0'}%
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">Posts Analyzed</span>
                <span className="font-medium">{social.reddit_sentiment?.posts_analyzed || 0}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">Confidence</span>
                <span className="font-medium">
                  {social.reddit_sentiment?.confidence ? (social.reddit_sentiment.confidence * 100).toFixed(1) : '0.0'}%
                </span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Analyst Tab */}
      {activeTab === 'analyst' && (
        <div className="space-y-6">
          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Analyst Recommendations</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">Current Rating</span>
                  <span className="text-lg font-semibold text-gray-900">
                    {analyst.analyst_rating || '—'}
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">Price Target</span>
                  <span className="text-lg font-semibold text-gray-900">
                    {analyst.price_target ? `$${analyst.price_target.toFixed(2)}` : '—'}
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">Rating Change</span>
                  <span className="text-lg font-semibold text-gray-900">
                    {analyst.rating_change || '—'}
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">Analysts Covering</span>
                  <span className="text-lg font-semibold text-gray-900">
                    {analyst.analysts_covering || '—'}
                  </span>
                </div>
              </div>

              {analyst.consensus && (
                <div>
                  <h4 className="text-md font-semibold text-gray-900 mb-3">Consensus Breakdown</h4>
                  <div className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-600">Strong Buy</span>
                      <span className="font-medium">{analyst.consensus.strong_buy || 0}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-600">Buy</span>
                      <span className="font-medium">{analyst.consensus.buy || 0}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-600">Hold</span>
                      <span className="font-medium">{analyst.consensus.hold || 0}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-600">Sell</span>
                      <span className="font-medium">{analyst.consensus.sell || 0}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-600">Strong Sell</span>
                      <span className="font-medium">{analyst.consensus.strong_sell || 0}</span>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
