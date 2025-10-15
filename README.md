# AI Stock Analyst MVP

A comprehensive stock market analysis platform powered by machine learning, sentiment analysis, and technical indicators. Built with React, FastAPI, and advanced ML models.

![AI Stock Analyst](https://img.shields.io/badge/AI-Stock%20Analyst-blue)
![React](https://img.shields.io/badge/React-18.3.1-blue)
![FastAPI](https://img.shields.io/badge/FastAPI-0.115.0-green)
![Python](https://img.shields.io/badge/Python-3.10+-blue)
![Machine Learning](https://img.shields.io/badge/ML-TensorFlow%20%7C%20Scikit--learn-orange)

## 🚀 Features

### 📊 **Advanced Analytics**
- **Real-time Stock Data**: Live price feeds with historical data
- **Technical Analysis**: 20+ technical indicators (RSI, MACD, Bollinger Bands, etc.)
- **Pattern Recognition**: Automated detection of chart patterns
- **Support & Resistance**: Dynamic level calculation

### 🧠 **Machine Learning Predictions**
- **Multiple ML Models**: Random Forest, Gradient Boosting, Linear Regression
- **LSTM Neural Networks**: Deep learning for time series prediction
- **Ensemble Methods**: Combined predictions for better accuracy
- **Feature Engineering**: Advanced technical indicators as model inputs



### 🎯 **AI Recommendations**
- **Intelligent Analysis**: AI-powered buy/sell/hold recommendations
- **Risk Assessment**: Dynamic risk level calculation
- **Confidence Scoring**: Recommendation confidence levels
- **Factor Breakdown**: Detailed reasoning for each recommendation

### 📈 **Interactive Charts**
- **Multiple Chart Types**: Candlestick, Line, Area, Volume charts
- **Technical Overlays**: Moving averages, Bollinger Bands, etc.
- **Responsive Design**: Mobile-friendly interface
- **Real-time Updates**: Live data refresh

## 🛠️ Technology Stack

### Frontend
- **React 18.3.1** - Modern UI framework
- **Vite** - Fast build tool and dev server
- **Tailwind CSS** - Utility-first CSS framework
- **Recharts** - Data visualization library
- **Framer Motion** - Animation library
- **Lucide React** - Icon library

### Backend
- **FastAPI** - Modern Python web framework
- **SQLite** - Lightweight database with caching
- **Pandas & NumPy** - Data manipulation
- **Scikit-learn** - Machine learning library
- **TensorFlow** - Deep learning framework
- **yfinance** - Yahoo Finance data API

### External APIs
- **Alpha Vantage** - Financial data and fundamentals
- **NewsAPI** - stock releated news
- **Yahoo Finance** - Real-time stock data

## 📋 Prerequisites

- **Node.js 18+** - [Download here](https://nodejs.org/)
- **Python 3.10+** - [Download here](https://python.org/)
- **API Keys** (Optional but recommended):
  - Alpha Vantage API key
  - NewsAPI key

## 🚀 Quick Start

### Option 1: Automated Setup (Recommended)

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd ai-stock-analyst-mvp
   ```

2. **Run the setup script**
   ```bash
   python setup.py
   ```

3. **Configure API keys** (Optional)
   - Edit `backend/.env` and add your API keys
   - Get Alpha Vantage key: https://www.alphavantage.co/support/#api-key
   - Get NewsAPI key: https://newsapi.org/register

4. **Start the application**
   - **Windows**: Run `start_backend.bat` and `start_frontend.bat`
   - **Unix/Linux/Mac**: Run `./start_backend.sh` and `./start_frontend.sh`

### Option 2: Manual Setup

#### Backend Setup
```bash
cd backend
python -m venv .venv

# Windows
.venv\Scripts\activate

# Unix/Linux/Mac
source .venv/bin/activate

pip install -r requirements.txt
cp env.example .env
# Edit .env with your API keys
uvicorn main:app --reload
```

#### Frontend Setup
```bash
npm install
cp env.example .env
npm run dev
```

## 🌐 Access the Application

- **Frontend**: http://localhost:5173
- **Backend API**: http://localhost:8000
- **API Documentation**: http://localhost:8000/docs

## 📚 API Endpoints

### Core Endpoints
- `GET /api/stock/{symbol}` - Basic stock data
- `GET /api/stock/{symbol}/comprehensive` - Full analysis
- `GET /api/stock/{symbol}/technical` - Technical analysis
- 
- `GET /api/stock/{symbol}/predictions` - ML predictions
- `GET /api/stock/{symbol}/recommendation` - AI recommendation
- `GET /api/stock/{symbol}/news` - News 

### Health Check
- `GET /api/health` - Service health status

## 🎯 Usage Examples

### Search for a Stock
1. Open the application in your browser
2. Enter a stock symbol (e.g., AAPL, MSFT, GOOGL, TSLA)
3. View comprehensive analysis across multiple tabs

### Analyze Different Aspects
- **Overview**: Key metrics and price chart
- **Technical**: Detailed technical indicators
- **Sentiment**: News and social media sentiment
- **Predictions**: ML model predictions
- **News**: Recent news articles and analysis

## 🔧 Configuration

### Environment Variables

#### Backend (`backend/.env`)
```env
ALPHA_VANTAGE_API_KEY=your_key_here
NEWS_API_KEY=your_key_here
DATABASE_URL=sqlite:///./stock_analyst.db
HOST=127.0.0.1
PORT=8000
DEBUG=True
```

#### Frontend (`.env`)
```env
VITE_API_BASE=http://127.0.0.1:8000
VITE_DEBUG=true
VITE_ENABLE_ML_PREDICTIONS=true
VITE_ENABLE_SENTIMENT_ANALYSIS=true
```

## 📊 Machine Learning Models

### Traditional ML Models
- **Random Forest**: Ensemble of decision trees
- **Gradient Boosting**: Sequential model training
- **Linear Regression**: Statistical modeling

### Deep Learning
- **LSTM Networks**: Long Short-Term Memory for time series
- **Feature Engineering**: 20+ technical indicators
- **Ensemble Methods**: Combined model predictions

### Model Performance
- **R² Score**: Model accuracy measurement
- **RMSE**: Root Mean Square Error
- **Cross-validation**: Robust model evaluation

## 🎨 UI Components

### Dashboard
- **Tabbed Interface**: Organized analysis sections
- **Real-time Updates**: Live data refresh
- **Responsive Design**: Mobile-friendly layout

### Charts
- **Interactive Charts**: Zoom, pan, hover effects
- **Multiple Types**: Line, area, candlestick, volume
- **Technical Overlays**: Moving averages, bands

### Analysis Panels
- **Technical Analysis**: Comprehensive indicator display
- **Sentiment Analysis**: Multi-source sentiment scoring
- **ML Predictions**: Model performance and predictions
- **News Panel**: Filtered news with sentiment

## 🔒 Security & Performance

### Security
- **CORS Configuration**: Secure cross-origin requests
- **Input Validation**: Sanitized user inputs
- **Rate Limiting**: API request throttling

### Performance
- **Caching**: SQLite-based data caching
- **Lazy Loading**: On-demand component loading
- **Optimized Queries**: Efficient database operations

## 🐛 Troubleshooting

### Common Issues

1. **API Key Errors**
   - Ensure API keys are correctly set in `.env` files
   - Check API key validity and quotas

2. **Port Conflicts**
   - Backend runs on port 8000
   - Frontend runs on port 5173
   - Change ports in configuration if needed

3. **Dependency Issues**
   - Ensure Python 3.10+ and Node.js 18+ are installed
   - Run `pip install -r requirements.txt` for backend
   - Run `npm install` for frontend

4. **Data Loading Issues**
   - Check internet connection
   - Verify stock symbol validity
   - Check API service status

### Debug Mode
Enable debug mode by setting `DEBUG=True` in backend `.env` file.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🙏 Acknowledgments

- **Alpha Vantage** for financial data API
- **NewsAPI** for news sentiment analysis
- **Yahoo Finance** for real-time stock data
- **Open source community** for amazing libraries

## 📞 Support

For support and questions:
- Create an issue in the repository
- Check the troubleshooting section
- Review the API documentation

---

**⚠️ Disclaimer**: This application is for educational and research purposes only. It should not be considered as financial advice. Always conduct your own research and consult with a financial advisor before making investment decisions.
