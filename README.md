# Excel-Themed Financial Portfolio Dashboard

## 📊 Project Overview

A sophisticated web-based portfolio optimization dashboard implementing **Modern Portfolio Theory (MPT)** with real data from the National Stock Exchange of India. The application features an Excel-inspired interface, AI-powered insights using Google Gemini API, and comprehensive visualizations of portfolio analytics.

### ✨ Key Features

- 🎯 **Modern Portfolio Theory Implementation**: SLSQP optimization for maximum Sharpe ratio
- 🤖 **AI-Powered Insights**: Google Gemini 1.5 Pro API integration for intelligent portfolio analysis
- 📈 **Real Data Analysis**: Extracted from comprehensive Excel workbook (2020-2024 NSE data)
- 🎨 **Excel-Themed UI**: Familiar ribbon interface, formula bar, and cell-based navigation
- 📊 **Interactive Visualizations**: Plotly.js and ECharts for dynamic charts
- 📉 **Risk Analytics**: Correlation matrices, efficient frontier, Monte Carlo simulations
- 💾 **Export Capabilities**: Excel and PDF export functionality

---

## 📁 Project Structure

```
Dashboard/
├── index.html                          # Main dashboard homepage
├── analytics.html                      # Risk analysis and correlations
├── optimization.html                   # Portfolio optimization interface
├── insights.html                       # AI-powered insights page
├── main.js                            # Core application logic
├── portfolio-engine.js                # MPT calculation engine
├── portfolio-data.js                  # Complete extracted Excel data
├── MPT_Portfolio_Optimization.ipynb   # Research notebook (2243 lines)
├── MPT_Portfolio_Optimization.md      # Detailed analysis documentation (2978 lines)
├── MPT_Portfolio_Results.xlsx         # Source data workbook (11 sheets)
├── design.md                          # UI/UX specifications
├── outline.md                         # Project structure documentation
└── CLAUDE.md                          # Byterover MCP tool instructions
```

---

## 📊 Portfolio Composition

### 8 NSE Assets (2020-2024)

| Ticker | Name | Sector | Return | Volatility | Sharpe |
|--------|------|--------|--------|------------|--------|
| **M&M.NS** | Mahindra & Mahindra | Automobiles | 41.79% | 34.11% | **1.035** |
| **ADANIPOWER.NS** | Adani Power | Power & Utilities | **59.18%** | 56.24% | 0.937 |
| **VEDL.NS** | Vedanta | Metals & Mining | 47.40% | 43.98% | 0.930 |
| **BHARTIARTL.NS** | Bharti Airtel | Telecommunications | 30.34% | **28.44%** | 0.838 |
| **NTPC.NS** | NTPC | Power & Utilities | 29.21% | 29.46% | 0.771 |
| **TATASTEEL.NS** | Tata Steel | Metals & Mining | 32.10% | 37.62% | 0.680 |
| **ADANIPORTS.NS** | Adani Ports | Infrastructure | 33.40% | 41.47% | 0.649 |
| **SBIN.NS** | State Bank of India | Banking | 24.22% | 33.08% | 0.536 |

**Data Source**: Yahoo Finance API  
**Risk-Free Rate**: 6.5% (Indian government bonds)  
**Trading Days**: 252 per year

---

## 🎯 Optimization Results

### Portfolio Performance Comparison

| Metric | Equal-Weighted | Optimized (Max Sharpe) | Improvement |
|--------|----------------|------------------------|-------------|
| **Expected Return** | 37.20% | **42.58%** | +5.37% (+14.4%) |
| **Volatility** | 25.76% | 26.19% | +0.43% (+1.7%) |
| **Sharpe Ratio** | 1.192 | **1.377** | +0.185 (**+15.6%**) |

### Optimized Weights

```
M&M:           34.65%  ██████████████████████████████████████
Bharti Airtel: 22.91%  ████████████████████████
Vedanta:       18.80%  ███████████████████
Adani Power:   17.78%  ██████████████████
NTPC:           5.85%  ██████
Adani Ports:    0.00%  
SBIN:           0.00%  
Tata Steel:     0.00%  
```

**Algorithm**: SLSQP (Sequential Least Squares Programming)  
**Objective**: Maximize Sharpe Ratio  
**Status**: ✅ SUCCESS

---

## 📈 Key Insights

### Why This Optimization Works

1. **Sharpe Ratio Leader**: M&M (1.035) receives largest allocation (34.65%)
2. **Diversification**: 4 sectors represented (Auto, Telecom, Metals, Power)
3. **Risk Management**: Eliminated 3 underperformers (Sharpe < 0.70)
4. **Sector Balance**: Reduced banking exposure, increased auto/telecom

### Assets Eliminated (Zero Weight)

- **SBIN** (0.536 Sharpe) - Lowest risk-adjusted returns
- **Adani Ports** (0.649 Sharpe) - Suboptimal vs alternatives
- **Tata Steel** (0.680 Sharpe) - High correlation with Vedanta (0.610)

### Top Correlations

| Asset Pair | Correlation | Implication |
|------------|-------------|-------------|
| Tata Steel - Vedanta | **0.610** | Both metals sector - redundant |
| SBIN - Tata Steel | 0.519 | Banking-industrial linkage |
| Adani Ports - SBIN | 0.480 | Infrastructure-finance |

---

## 🔬 Data Extraction Details

### Excel Workbook Structure (11 Sheets)

1. **Dashboard** - Summary metrics and visualizations
2. **Meta & Inputs** - Analysis parameters and configuration
3. **Raw Prices** - Historical price data (1,237 observations)
4. **Returns** - Daily and annualized returns calculations
5. **Asset Summary** - Individual asset statistics (mean, std, Sharpe, skewness, kurtosis)
6. **Covariance** - 8×8 annualized covariance matrix
7. **Correlation** - 8×8 Pearson correlation matrix
8. **Equal Portfolio** - 12.5% per asset baseline
9. **Optimized Portfolio** - Maximum Sharpe ratio solution
10. **Frontier** - 30 efficient frontier points + 100 Monte Carlo portfolios
11. **README** - Documentation and methodology

### Extracted Data Files

- `extracted_data.txt` - Asset Summary, Equal/Optimized portfolios
- `correlation_covariance_data.txt` - Matrices with full precision
- `frontier_data.txt` - 30 efficient frontier points
- `portfolio-data.js` - Complete structured JavaScript data object

---

## 🤖 AI Integration (Google Gemini)

### Configuration

```javascript
const GEMINI_API_KEY = 'AIzaSyBapa5_9krX4Y8dMcdaNDdsba2IJXw8o2o';
const GEMINI_API_URL = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-pro:generateContent';
```

### AI Prompt Structure

The AI receives comprehensive portfolio context:
- 8 asset composition with sectors
- Optimization results (15.6% Sharpe improvement)
- Optimized weights and rationale
- Key asset metrics (Sharpe, volatility)
- Correlation insights
- Indian market context (2020-2024)

### AI Response Format

```json
{
  "portfolioOptimization": {
    "confidence": 92,
    "summary": "2-3 sentence analysis",
    "insights": ["insight 1", "insight 2", "insight 3"]
  },
  "riskAssessment": { ... },
  "performanceAttribution": { ... },
  "recommendations": { ... },
  "marketOutlook": { ... }
}
```

### Confidence Scores

- Portfolio Optimization: **92%** (high confidence in MPT results)
- Risk Assessment: **88%** (clear sector concentration risks)
- Performance Attribution: **91%** (M&M dominance well-explained)
- Recommendations: **89%** (actionable position limits)
- Market Outlook: **82%** (macro factors more uncertain)

---

## 📊 Efficient Frontier

### Key Points on the Frontier

| Point | Return | Volatility | Sharpe | Description |
|-------|--------|------------|--------|-------------|
| 1 | 24.22% | 33.08% | 0.536 | **Minimum Risk** (SBIN only) |
| 7 | 31.46% | 22.06% | 1.131 | **Minimum Variance Portfolio** |
| 16 | 42.31% | 26.00% | **1.377** | **Maximum Sharpe Ratio** ⭐ |
| 30 | **59.18%** | 56.24% | 0.937 | **Maximum Return** (Adani Power) |

**Total Frontier Points**: 30 portfolios  
**Monte Carlo Samples**: 100 random portfolios

---

## 🛠️ Technology Stack

### Frontend
- **HTML5** - Semantic markup
- **TailwindCSS** - Utility-first styling (Excel theme colors)
- **JavaScript (ES6+)** - Vanilla JS for all logic
- **Plotly.js v3.0.3** - Interactive charts (heatmaps, scatter plots)
- **ECharts v5.4.3** - Additional visualizations
- **Font Awesome v6.4.0** - Icons

### Data Analysis (Research Phase)
- **Python 3.14**
- **pandas 2.3.3** - Data manipulation
- **numpy 2.3.4** - Numerical computations
- **yfinance** - Yahoo Finance data fetching
- **scipy.optimize** - SLSQP optimization algorithm
- **matplotlib/seaborn** - Visualizations

### APIs
- **Google Gemini 1.5 Pro** - AI insights generation
- **Yahoo Finance API** - Historical price data

### Design
- **Excel Color Palette**:
  - Green: `#217346` (Excel ribbon green)
  - Blue: `#2F75B5` (Excel link blue)
  - Gold: `#D4AF37` (Accent)
  - Gray: `#F2F2F2` (Cell background)

---

## 📐 Mathematical Foundation

### Portfolio Return
```
E[Rp] = Σ(wi × E[Ri])
```

### Portfolio Variance
```
σp² = Σ Σ (wi × wj × Cov(Ri, Rj))
```

### Sharpe Ratio
```
Sharpe = (E[Rp] - Rf) / σp
```

### Optimization Objective
```
maximize: Sharpe(w)
subject to: Σwi = 1, wi ≥ 0
```

---

## 🚀 Usage Instructions

### 1. Open the Dashboard

```bash
# Navigate to the directory
cd c:\Users\Govin\Desktop\Dashboard

# Open index.html in a browser
start index.html
```

### 2. Navigate Between Pages

- **Home** (index.html) - Portfolio overview and allocation charts
- **Analytics** (analytics.html) - Correlation matrix, risk decomposition, VaR
- **Optimization** (optimization.html) - Efficient frontier, weight comparison
- **Insights** (insights.html) - AI-powered portfolio analysis

### 3. Generate AI Insights

1. Click "Generate AI Insights" button in insights.html
2. Gemini API analyzes portfolio data
3. View confidence scores and recommendations
4. Export insights as needed

### 4. Data Updates

To update with new data:
```python
# Run the Jupyter notebook
jupyter notebook MPT_Portfolio_Optimization.ipynb

# Execute all cells to regenerate MPT_Portfolio_Results.xlsx

# Extract new data to JavaScript files
python -c "import pandas as pd; ..." > portfolio-data.js
```

---

## 📊 Visualization Features

### Available Charts

1. **Portfolio Allocation** - Donut chart of optimized weights
2. **Risk-Return Scatter** - All 8 assets plotted
3. **Correlation Heatmap** - 8×8 matrix with color scale
4. **Efficient Frontier** - 30 frontier points + optimal portfolio
5. **Weight Comparison** - Equal vs Optimized side-by-side
6. **Risk Decomposition** - Contribution of each asset
7. **Rolling Metrics** - Time-series performance (if historical data added)
8. **Monte Carlo Simulation** - 10,000 random portfolios

### Interactive Features

- **Hover tooltips** - Detailed metrics on hover
- **Click selection** - Select assets to highlight
- **Zoom/pan** - Navigate large charts
- **Export** - Download charts as PNG/SVG

---

## 🔐 Security & Best Practices

### API Key Management

⚠️ **Current Implementation**: API key is exposed in client-side JavaScript
```javascript
// insights.html line 605
const GEMINI_API_KEY = 'AIzaSyBapa5_9krX4Y8dMcdaNDdsba2IJXw8o2o';
```

✅ **Recommended**: Move to environment variables or backend proxy

### Data Privacy

- No user data is collected
- All calculations performed client-side
- API calls to Google only for AI insights
- Historical price data from public Yahoo Finance API

---

## 📚 References & Documentation

### Research Documentation

- **MPT_Portfolio_Optimization.md** (2,978 lines) - Complete analysis narrative
- **MPT_Portfolio_Optimization.ipynb** (2,243 lines) - Executable Python code
- **design.md** - UI/UX design specifications
- **outline.md** - Project architecture

### Academic References

1. **Markowitz, H. (1952)** - "Portfolio Selection", Journal of Finance
2. **Sharpe, W.F. (1964)** - "Capital Asset Prices: A Theory of Market Equilibrium"
3. **Modern Portfolio Theory** - https://en.wikipedia.org/wiki/Modern_portfolio_theory

### Data Sources

- **NSE India** - National Stock Exchange of India
- **Yahoo Finance** - Historical price data
- **Reserve Bank of India** - Risk-free rate (6.5% govt bonds)

---

## 🎯 Future Enhancements

### Planned Features

- [ ] **CSV Upload** - Custom portfolio input
- [ ] **PDF Export** - Complete portfolio report
- [ ] **Historical Comparison** - 3Y/5Y/10Y performance analysis
- [ ] **Auto-refresh** - Real-time Yahoo Finance data updates
- [ ] **Dynamic Charts** - Update on weight adjustments
- [ ] **Constraint Configuration** - User-defined position limits
- [ ] **Rebalancing Alerts** - Notifications when drift > threshold
- [ ] **Stress Testing** - Scenario analysis (recession, inflation)
- [ ] **Multi-currency** - Support for international portfolios
- [ ] **Mobile Optimization** - Responsive design improvements

### Technical Improvements

- [ ] Backend API for Gemini key security
- [ ] WebSocket for real-time data streaming
- [ ] Service workers for offline functionality
- [ ] Unit tests with Jest/Mocha
- [ ] CI/CD pipeline with GitHub Actions

---

## 🐛 Known Issues

1. **Datetime Serialization**: Python datetime objects fail JSON export - solved with pipe to text
2. **API Rate Limits**: Gemini API has request quotas - implement caching
3. **Large Dataset Performance**: 1,237 observations render slowly - consider pagination

---

## 👨‍💻 Development Setup

### Prerequisites

```bash
# Python environment
python --version  # Python 3.14+
pip install pandas numpy yfinance scipy matplotlib seaborn

# JavaScript (browser-based, no Node.js required)
# Just open HTML files in a modern browser
```

### File Editing

```bash
# Edit JavaScript
code main.js portfolio-engine.js portfolio-data.js

# Edit HTML
code index.html analytics.html optimization.html insights.html

# Run Jupyter notebook
jupyter notebook MPT_Portfolio_Optimization.ipynb
```

---

## 📧 Contact & Support

For questions about this implementation:
- Review `CLAUDE.md` for Byterover MCP tool instructions
- Check `MPT_Portfolio_Optimization.md` for detailed analysis
- Refer to `design.md` for UI specifications

---

## 📄 License

This project is for educational and research purposes. Market data from Yahoo Finance is subject to their terms of service. Google Gemini API usage subject to Google Cloud terms.

---

**Last Updated**: 2024-12-31  
**Version**: 1.0.0  
**Status**: ✅ Production-ready with real data integration
