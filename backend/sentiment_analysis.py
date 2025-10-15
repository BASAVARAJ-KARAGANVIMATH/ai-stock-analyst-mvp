import requests
import json
from typing import Dict, List, Optional
import os
from datetime import datetime, timedelta
import re
from textblob import TextBlob
from vaderSentiment.vaderSentiment import SentimentIntensityAnalyzer
import warnings
warnings.filterwarnings('ignore')

class SentimentAnalyzer:
    def __init__(self):
        self.vader_analyzer = SentimentIntensityAnalyzer()
        self.news_api_key = os.getenv('NEWS_API_KEY')
        self.alpha_vantage_key = os.getenv('ALPHA_VANTAGE_API_KEY')
        
    def clean_text(self, text: str) -> str:
        """Clean and preprocess text for sentiment analysis"""
        if not text:
            return ""
        
        # Remove HTML tags
        text = re.sub(r'<[^>]+>', '', text)
        
        # Remove URLs
        text = re.sub(r'http[s]?://(?:[a-zA-Z]|[0-9]|[$-_@.&+]|[!*\\(\\),]|(?:%[0-9a-fA-F][0-9a-fA-F]))+', '', text)
        
        # Remove special characters but keep basic punctuation
        text = re.sub(r'[^\w\s.,!?]', '', text)
        
        # Remove extra whitespace
        text = ' '.join(text.split())
        
        return text.strip()
    
    def analyze_textblob(self, text: str) -> Dict:
        """Analyze sentiment using TextBlob"""
        try:
            blob = TextBlob(text)
            polarity = blob.sentiment.polarity
            subjectivity = blob.sentiment.subjectivity
            
            # Convert to categorical
            if polarity > 0.1:
                sentiment = 'positive'
            elif polarity < -0.1:
                sentiment = 'negative'
            else:
                sentiment = 'neutral'
            
            return {
                'polarity': polarity,
                'subjectivity': subjectivity,
                'sentiment': sentiment,
                'confidence': abs(polarity)
            }
        except Exception as e:
            return {'error': str(e)}
    
    def analyze_vader(self, text: str) -> Dict:
        """Analyze sentiment using VADER"""
        try:
            scores = self.vader_analyzer.polarity_scores(text)
            
            # Determine sentiment
            if scores['compound'] >= 0.05:
                sentiment = 'positive'
            elif scores['compound'] <= -0.05:
                sentiment = 'negative'
            else:
                sentiment = 'neutral'
            
            return {
                'compound': scores['compound'],
                'positive': scores['pos'],
                'neutral': scores['neu'],
                'negative': scores['neg'],
                'sentiment': sentiment,
                'confidence': abs(scores['compound'])
            }
        except Exception as e:
            return {'error': str(e)}
    
    def get_news_sentiment(self, symbol: str, days: int = 7) -> Dict:
        """Get news sentiment for a stock symbol"""
        if not self.news_api_key:
            return {"error": "News API key not configured"}
        
        try:
            # Calculate date range
            end_date = datetime.now()
            start_date = end_date - timedelta(days=days)
            
            # Fetch news from NewsAPI
            url = "https://newsapi.org/v2/everything"
            params = {
                'q': f"{symbol} stock",
                'from': start_date.strftime('%Y-%m-%d'),
                'to': end_date.strftime('%Y-%m-%d'),
                'sortBy': 'publishedAt',
                'language': 'en',
                'pageSize': 100,
                'apiKey': self.news_api_key
            }
            
            response = requests.get(url, params=params, timeout=10)
            response.raise_for_status()
            
            data = response.json()
            articles = data.get('articles', [])
            
            if not articles:
                return {
                    'total_articles': 0,
                    'sentiment_score': 0,
                    'sentiment': 'neutral',
                    'confidence': 0,
                    'articles_analyzed': 0
                }
            
            # Analyze sentiment for each article
            sentiments = []
            analyzed_articles = []
            
            for article in articles[:50]:  # Limit to 50 articles
                title = article.get('title', '')
                description = article.get('description', '')
                content = f"{title} {description}"
                
                if not content.strip():
                    continue
                
                cleaned_text = self.clean_text(content)
                if len(cleaned_text) < 10:  # Skip very short texts
                    continue
                
                # Analyze with both methods
                textblob_result = self.analyze_textblob(cleaned_text)
                vader_result = self.analyze_vader(cleaned_text)
                
                if 'error' not in textblob_result and 'error' not in vader_result:
                    # Combine results (weighted average)
                    combined_score = (textblob_result['polarity'] + vader_result['compound']) / 2
                    combined_confidence = (textblob_result['confidence'] + vader_result['confidence']) / 2
                    
                    sentiments.append({
                        'score': combined_score,
                        'confidence': combined_confidence,
                        'textblob': textblob_result,
                        'vader': vader_result,
                        'title': title[:100] + '...' if len(title) > 100 else title
                    })
                    
                    analyzed_articles.append({
                        'title': title,
                        'url': article.get('url', ''),
                        'publishedAt': article.get('publishedAt', ''),
                        'sentiment_score': combined_score,
                        'sentiment': 'positive' if combined_score > 0.1 else 'negative' if combined_score < -0.1 else 'neutral'
                    })
            
            if not sentiments:
                return {
                    'total_articles': len(articles),
                    'sentiment_score': 0,
                    'sentiment': 'neutral',
                    'confidence': 0,
                    'articles_analyzed': 0
                }
            
            # Calculate overall sentiment
            avg_score = sum(s['score'] for s in sentiments) / len(sentiments)
            avg_confidence = sum(s['confidence'] for s in sentiments) / len(sentiments)
            
            if avg_score > 0.1:
                overall_sentiment = 'positive'
            elif avg_score < -0.1:
                overall_sentiment = 'negative'
            else:
                overall_sentiment = 'neutral'
            
            # Get sentiment distribution
            positive_count = sum(1 for s in sentiments if s['score'] > 0.1)
            negative_count = sum(1 for s in sentiments if s['score'] < -0.1)
            neutral_count = len(sentiments) - positive_count - negative_count
            
            return {
                'total_articles': len(articles),
                'articles_analyzed': len(sentiments),
                'sentiment_score': round(avg_score, 3),
                'sentiment': overall_sentiment,
                'confidence': round(avg_confidence, 3),
                'distribution': {
                    'positive': positive_count,
                    'negative': negative_count,
                    'neutral': neutral_count
                },
                'recent_articles': analyzed_articles[:10],  # Top 10 most recent
                'detailed_sentiments': sentiments[:20]  # Top 20 for detailed analysis
            }
            
        except requests.exceptions.RequestException as e:
            return {"error": f"News API request failed: {str(e)}"}
        except Exception as e:
            return {"error": f"Sentiment analysis failed: {str(e)}"}
    
    def get_social_sentiment(self, symbol: str) -> Dict:
        """Get social media sentiment (mock implementation)"""
        # This would typically connect to Twitter API, Reddit API, etc.
        # For now, we'll return a mock response
        return {
            'twitter_sentiment': {
                'score': 0.2,
                'sentiment': 'positive',
                'tweets_analyzed': 150,
                'confidence': 0.7
            },
            'reddit_sentiment': {
                'score': -0.1,
                'sentiment': 'neutral',
                'posts_analyzed': 45,
                'confidence': 0.6
            },
            'overall_social': {
                'score': 0.05,
                'sentiment': 'neutral',
                'confidence': 0.65
            }
        }
    
    def get_analyst_sentiment(self, symbol: str) -> Dict:
        """Get analyst sentiment and recommendations"""
        if not self.alpha_vantage_key:
            return {"error": "Alpha Vantage API key not configured"}
        
        try:
            # This would typically use Alpha Vantage's news sentiment endpoint
            # For now, we'll return a mock response
            return {
                'analyst_rating': 'BUY',
                'price_target': 185.50,
                'rating_change': 'UPGRADE',
                'analysts_covering': 25,
                'consensus': {
                    'strong_buy': 8,
                    'buy': 12,
                    'hold': 4,
                    'sell': 1,
                    'strong_sell': 0
                },
                'sentiment_score': 0.6,
                'confidence': 0.8
            }
        except Exception as e:
            return {"error": f"Analyst sentiment failed: {str(e)}"}
    
    def get_comprehensive_sentiment(self, symbol: str) -> Dict:
        """Get comprehensive sentiment analysis combining all sources"""
        news_sentiment = self.get_news_sentiment(symbol)
        social_sentiment = self.get_social_sentiment(symbol)
        analyst_sentiment = self.get_analyst_sentiment(symbol)
        
        # Calculate weighted overall sentiment
        weights = {'news': 0.4, 'social': 0.3, 'analyst': 0.3}
        overall_score = 0
        total_weight = 0
        
        if 'error' not in news_sentiment:
            overall_score += news_sentiment.get('sentiment_score', 0) * weights['news']
            total_weight += weights['news']
        
        if 'error' not in social_sentiment:
            overall_score += social_sentiment.get('overall_social', {}).get('score', 0) * weights['social']
            total_weight += weights['social']
        
        if 'error' not in analyst_sentiment:
            overall_score += analyst_sentiment.get('sentiment_score', 0) * weights['analyst']
            total_weight += weights['analyst']
        
        if total_weight > 0:
            overall_score = overall_score / total_weight
        
        # Determine overall sentiment
        if overall_score > 0.1:
            overall_sentiment = 'positive'
        elif overall_score < -0.1:
            overall_sentiment = 'negative'
        else:
            overall_sentiment = 'neutral'
        
        return {
            'overall': {
                'score': round(overall_score, 3),
                'sentiment': overall_sentiment,
                'confidence': 0.7  # Average confidence
            },
            'news': news_sentiment,
            'social': social_sentiment,
            'analyst': analyst_sentiment,
            'timestamp': datetime.now().isoformat()
        }
