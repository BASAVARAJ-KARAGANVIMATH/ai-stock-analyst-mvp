import { useState } from 'react'
import { 
  Newspaper, 
  ExternalLink, 
  Calendar,
  TrendingUp,
  TrendingDown,
  Activity,
  AlertCircle
} from 'lucide-react'
import { format } from 'date-fns'

export default function NewsPanel({ data }) {
  const [filter, setFilter] = useState('all')

  if (!data) {
    return (
      <div className="bg-white rounded-lg shadow p-6">
        <div className="text-center text-gray-500">
          No news data available
        </div>
      </div>
    )
  }

  const { recent_articles = [], total_articles = 0, articles_analyzed = 0 } = data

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

  const filteredArticles = recent_articles.filter(article => {
    if (filter === 'all') return true
    return article.sentiment === filter
  })

  const sentimentCounts = recent_articles.reduce((acc, article) => {
    acc[article.sentiment] = (acc[article.sentiment] || 0) + 1
    return acc
  }, {})

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white rounded-lg shadow p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-2xl font-bold text-gray-900">News Analysis</h2>
          <div className="flex items-center space-x-2">
            <Newspaper className="h-6 w-6 text-blue-500" />
            <span className="text-sm text-gray-600">{total_articles} articles</span>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          <div className="bg-gray-50 rounded-lg p-4">
            <div className="text-sm text-gray-500 mb-1">Total Articles</div>
            <div className="text-2xl font-bold text-gray-900">{total_articles}</div>
          </div>
          <div className="bg-gray-50 rounded-lg p-4">
            <div className="text-sm text-gray-500 mb-1">Analyzed</div>
            <div className="text-2xl font-bold text-gray-900">{articles_analyzed}</div>
          </div>
          <div className="bg-gray-50 rounded-lg p-4">
            <div className="text-sm text-gray-500 mb-1">Success Rate</div>
            <div className="text-2xl font-bold text-gray-900">
              {total_articles > 0 ? Math.round((articles_analyzed / total_articles) * 100) : 0}%
            </div>
          </div>
        </div>

        {/* Sentiment Distribution */}
        <div className="mb-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-3">Sentiment Distribution</h3>
          <div className="flex space-x-4">
            {Object.entries(sentimentCounts).map(([sentiment, count]) => (
              <div key={sentiment} className="flex items-center space-x-2">
                <div className={`px-3 py-1 rounded-full flex items-center space-x-1 ${getSentimentColor(sentiment)}`}>
                  {getSentimentIcon(sentiment)}
                  <span className="text-sm font-medium capitalize">{sentiment}</span>
                </div>
                <span className="text-sm text-gray-600">{count}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Filter */}
        <div className="flex space-x-2">
          <button
            onClick={() => setFilter('all')}
            className={`px-3 py-1 rounded-md text-sm font-medium transition-colors ${
              filter === 'all' 
                ? 'bg-blue-100 text-blue-700' 
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            All ({recent_articles.length})
          </button>
          <button
            onClick={() => setFilter('positive')}
            className={`px-3 py-1 rounded-md text-sm font-medium transition-colors ${
              filter === 'positive' 
                ? 'bg-green-100 text-green-700' 
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            Positive ({sentimentCounts.positive || 0})
          </button>
          <button
            onClick={() => setFilter('neutral')}
            className={`px-3 py-1 rounded-md text-sm font-medium transition-colors ${
              filter === 'neutral' 
                ? 'bg-gray-100 text-gray-700' 
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            Neutral ({sentimentCounts.neutral || 0})
          </button>
          <button
            onClick={() => setFilter('negative')}
            className={`px-3 py-1 rounded-md text-sm font-medium transition-colors ${
              filter === 'negative' 
                ? 'bg-red-100 text-red-700' 
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            Negative ({sentimentCounts.negative || 0})
          </button>
        </div>
      </div>

      {/* Articles List */}
      <div className="space-y-4">
        {filteredArticles.length === 0 ? (
          <div className="bg-white rounded-lg shadow p-6 text-center">
            <AlertCircle className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <p className="text-gray-500">No articles found for the selected filter</p>
          </div>
        ) : (
          filteredArticles.map((article, index) => (
            <div key={index} className="bg-white rounded-lg shadow p-6">
              <div className="flex items-start justify-between mb-3">
                <h3 className="text-lg font-semibold text-gray-900 line-clamp-2 flex-1 mr-4">
                  {article.title}
                </h3>
                <div className="flex items-center space-x-2 flex-shrink-0">
                  <span className={`text-xs px-2 py-1 rounded ${getSentimentColor(article.sentiment)}`}>
                    {article.sentiment}
                  </span>
                  <span className="text-xs text-gray-500">
                    {(article.sentiment_score * 100).toFixed(1)}%
                  </span>
                </div>
              </div>

              <div className="flex items-center justify-between text-sm text-gray-500 mb-3">
                <div className="flex items-center space-x-4">
                  <div className="flex items-center space-x-1">
                    <Calendar className="h-4 w-4" />
                    <span>{format(new Date(article.publishedAt), 'MMM dd, yyyy')}</span>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  {getSentimentIcon(article.sentiment)}
                  <span className="text-xs">
                    Score: {(article.sentiment_score * 100).toFixed(1)}%
                  </span>
                </div>
              </div>

              {article.url && (
                <div className="flex items-center justify-between">
                  <a
                    href={article.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center space-x-1 text-blue-600 hover:text-blue-800 text-sm font-medium"
                  >
                    <span>Read full article</span>
                    <ExternalLink className="h-4 w-4" />
                  </a>
                </div>
              )}
            </div>
          ))
        )}
      </div>

      {/* Load More Button */}
      {filteredArticles.length > 0 && filteredArticles.length < recent_articles.length && (
        <div className="text-center">
          <button className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
            Load More Articles
          </button>
        </div>
      )}
    </div>
  )
}
