#!/usr/bin/env python3
"""
Test script for AI Stock Analyst MVP
This script tests the backend API endpoints and validates the application functionality
"""

import requests
import json
import time
import sys
from typing import Dict, Any

class StockAnalystTester:
    def __init__(self, base_url: str = "http://127.0.0.1:8000"):
        self.base_url = base_url
        self.test_symbols = ["AAPL", "MSFT", "GOOGL", "TSLA"]
        self.results = {}
    
    def test_health_endpoint(self) -> bool:
        """Test the health check endpoint"""
        print("🔍 Testing health endpoint...")
        try:
            response = requests.get(f"{self.base_url}/api/health", timeout=10)
            if response.status_code == 200:
                data = response.json()
                print(f"✅ Health check passed: {data}")
                return True
            else:
                print(f"❌ Health check failed: {response.status_code}")
                return False
        except Exception as e:
            print(f"❌ Health check error: {e}")
            return False
    
    def test_basic_stock_data(self, symbol: str) -> bool:
        """Test basic stock data endpoint"""
        print(f"🔍 Testing basic stock data for {symbol}...")
        try:
            response = requests.get(f"{self.base_url}/api/stock/{symbol}", timeout=30)
            if response.status_code == 200:
                data = response.json()
                required_fields = ["symbol", "prices", "latest", "indicators", "fundamentals", "sentiment", "recommendation"]
                missing_fields = [field for field in required_fields if field not in data]
                
                if not missing_fields:
                    print(f"✅ Basic stock data for {symbol} - All required fields present")
                    return True
                else:
                    print(f"⚠️ Basic stock data for {symbol} - Missing fields: {missing_fields}")
                    return False
            else:
                print(f"❌ Basic stock data for {symbol} failed: {response.status_code}")
                return False
        except Exception as e:
            print(f"❌ Basic stock data for {symbol} error: {e}")
            return False
    
    def test_technical_analysis(self, symbol: str) -> bool:
        """Test technical analysis endpoint"""
        print(f"🔍 Testing technical analysis for {symbol}...")
        try:
            response = requests.get(f"{self.base_url}/api/stock/{symbol}/technical", timeout=30)
            if response.status_code == 200:
                data = response.json()
                required_fields = ["symbol", "indicators", "signals"]
                missing_fields = [field for field in required_fields if field not in data]
                
                if not missing_fields:
                    print(f"✅ Technical analysis for {symbol} - All required fields present")
                    return True
                else:
                    print(f"⚠️ Technical analysis for {symbol} - Missing fields: {missing_fields}")
                    return False
            else:
                print(f"❌ Technical analysis for {symbol} failed: {response.status_code}")
                return False
        except Exception as e:
            print(f"❌ Technical analysis for {symbol} error: {e}")
            return False
    
    def test_sentiment_analysis(self, symbol: str) -> bool:
        """Test sentiment analysis endpoint"""
        print(f"🔍 Testing sentiment analysis for {symbol}...")
        try:
            response = requests.get(f"{self.base_url}/api/stock/{symbol}/sentiment", timeout=30)
            if response.status_code == 200:
                data = response.json()
                required_fields = ["overall", "news", "social", "analyst"]
                missing_fields = [field for field in required_fields if field not in data]
                
                if not missing_fields:
                    print(f"✅ Sentiment analysis for {symbol} - All required fields present")
                    return True
                else:
                    print(f"⚠️ Sentiment analysis for {symbol} - Missing fields: {missing_fields}")
                    return False
            else:
                print(f"❌ Sentiment analysis for {symbol} failed: {response.status_code}")
                return False
        except Exception as e:
            print(f"❌ Sentiment analysis for {symbol} error: {e}")
            return False
    
    def test_ml_predictions(self, symbol: str) -> bool:
        """Test ML predictions endpoint"""
        print(f"🔍 Testing ML predictions for {symbol}...")
        try:
            response = requests.get(f"{self.base_url}/api/stock/{symbol}/predictions", timeout=60)
            if response.status_code == 200:
                data = response.json()
                required_fields = ["symbol", "training_results", "ml_predictions", "current_price"]
                missing_fields = [field for field in required_fields if field not in data]
                
                if not missing_fields:
                    print(f"✅ ML predictions for {symbol} - All required fields present")
                    return True
                else:
                    print(f"⚠️ ML predictions for {symbol} - Missing fields: {missing_fields}")
                    return False
            else:
                print(f"❌ ML predictions for {symbol} failed: {response.status_code}")
                return False
        except Exception as e:
            print(f"❌ ML predictions for {symbol} error: {e}")
            return False
    
    def test_comprehensive_analysis(self, symbol: str) -> bool:
        """Test comprehensive analysis endpoint"""
        print(f"🔍 Testing comprehensive analysis for {symbol}...")
        try:
            response = requests.get(f"{self.base_url}/api/stock/{symbol}/comprehensive", timeout=60)
            if response.status_code == 200:
                data = response.json()
                required_fields = ["symbol", "basic_data", "technical_analysis", "sentiment_analysis", "ml_predictions"]
                missing_fields = [field for field in required_fields if field not in data]
                
                if not missing_fields:
                    print(f"✅ Comprehensive analysis for {symbol} - All required fields present")
                    return True
                else:
                    print(f"⚠️ Comprehensive analysis for {symbol} - Missing fields: {missing_fields}")
                    return False
            else:
                print(f"❌ Comprehensive analysis for {symbol} failed: {response.status_code}")
                return False
        except Exception as e:
            print(f"❌ Comprehensive analysis for {symbol} error: {e}")
            return False
    
    def test_ai_recommendation(self, symbol: str) -> bool:
        """Test AI recommendation endpoint"""
        print(f"🔍 Testing AI recommendation for {symbol}...")
        try:
            response = requests.get(f"{self.base_url}/api/stock/{symbol}/recommendation", timeout=60)
            if response.status_code == 200:
                data = response.json()
                required_fields = ["symbol", "recommendation", "confidence", "risk_level", "reasoning"]
                missing_fields = [field for field in required_fields if field not in data]
                
                if not missing_fields:
                    print(f"✅ AI recommendation for {symbol} - All required fields present")
                    return True
                else:
                    print(f"⚠️ AI recommendation for {symbol} - Missing fields: {missing_fields}")
                    return False
            else:
                print(f"❌ AI recommendation for {symbol} failed: {response.status_code}")
                return False
        except Exception as e:
            print(f"❌ AI recommendation for {symbol} error: {e}")
            return False
    
    def test_news_analysis(self, symbol: str) -> bool:
        """Test news analysis endpoint"""
        print(f"🔍 Testing news analysis for {symbol}...")
        try:
            response = requests.get(f"{self.base_url}/api/stock/{symbol}/news", timeout=30)
            if response.status_code == 200:
                data = response.json()
                required_fields = ["total_articles", "articles_analyzed", "sentiment_score", "sentiment"]
                missing_fields = [field for field in required_fields if field not in data]
                
                if not missing_fields:
                    print(f"✅ News analysis for {symbol} - All required fields present")
                    return True
                else:
                    print(f"⚠️ News analysis for {symbol} - Missing fields: {missing_fields}")
                    return False
            else:
                print(f"❌ News analysis for {symbol} failed: {response.status_code}")
                return False
        except Exception as e:
            print(f"❌ News analysis for {symbol} error: {e}")
            return False
    
    def run_all_tests(self) -> Dict[str, Any]:
        """Run all tests and return results"""
        print("🚀 Starting AI Stock Analyst MVP Tests")
        print("=" * 50)
        
        # Test health endpoint first
        if not self.test_health_endpoint():
            print("❌ Health check failed. Make sure the backend is running.")
            return {"success": False, "error": "Backend not accessible"}
        
        print("\n📊 Testing stock analysis endpoints...")
        
        # Test with first symbol
        test_symbol = self.test_symbols[0]
        results = {
            "health": True,
            "basic_data": self.test_basic_stock_data(test_symbol),
            "technical_analysis": self.test_technical_analysis(test_symbol),
            "sentiment_analysis": self.test_sentiment_analysis(test_symbol),
            "ml_predictions": self.test_ml_predictions(test_symbol),
            "comprehensive_analysis": self.test_comprehensive_analysis(test_symbol),
            "ai_recommendation": self.test_ai_recommendation(test_symbol),
            "news_analysis": self.test_news_analysis(test_symbol)
        }
        
        # Calculate success rate
        successful_tests = sum(1 for result in results.values() if result)
        total_tests = len(results)
        success_rate = (successful_tests / total_tests) * 100
        
        print("\n" + "=" * 50)
        print("📈 Test Results Summary")
        print("=" * 50)
        
        for test_name, result in results.items():
            status = "✅ PASS" if result else "❌ FAIL"
            print(f"{test_name.replace('_', ' ').title()}: {status}")
        
        print(f"\nOverall Success Rate: {success_rate:.1f}% ({successful_tests}/{total_tests})")
        
        if success_rate >= 80:
            print("🎉 Application is working well!")
        elif success_rate >= 60:
            print("⚠️ Application is partially working. Some features may not be available.")
        else:
            print("❌ Application has significant issues. Check configuration and dependencies.")
        
        return {
            "success": success_rate >= 60,
            "success_rate": success_rate,
            "results": results,
            "test_symbol": test_symbol
        }

def main():
    """Main test function"""
    import argparse
    
    parser = argparse.ArgumentParser(description="Test AI Stock Analyst MVP")
    parser.add_argument("--url", default="http://127.0.0.1:8000", help="Backend URL")
    parser.add_argument("--symbol", default="AAPL", help="Test symbol")
    args = parser.parse_args()
    
    tester = StockAnalystTester(args.url)
    results = tester.run_all_tests()
    
    if results["success"]:
        print("\n🎯 All critical tests passed! The application is ready to use.")
        sys.exit(0)
    else:
        print("\n💥 Some tests failed. Please check the configuration and try again.")
        sys.exit(1)

if __name__ == "__main__":
    main()
