# Financial Portfolio Dashboard - Project Outline

## Project Overview
An Excel-themed Financial Portfolio Dashboard that combines the familiar Excel interface with modern web interactivity, featuring AI-powered insights and comprehensive portfolio optimization tools.

## File Structure

### Core HTML Pages
1. **index.html** - Main Dashboard (Overview Tab)
   - Excel-like spreadsheet interface for portfolio data
   - Key metrics display with Excel-style formatting
   - Interactive charts and visualizations
   - Quick optimization controls

2. **analytics.html** - Risk Analysis Tab
   - Correlation heatmap with Excel conditional formatting
   - Covariance matrix visualization
   - Risk decomposition charts
   - Monte Carlo simulation results

3. **optimization.html** - Portfolio Optimization Tab
   - Efficient Frontier visualization
   - Weight allocation comparison (Equal vs Optimized)
   - Optimization constraints setup
   - Performance metrics comparison

4. **insights.html** - AI Insights Tab
   - AI-generated portfolio analysis
   - Market trend insights
   - Risk recommendations
   - Performance attribution

### JavaScript Files
1. **main.js** - Core functionality
   - Excel-like table interactions
   - Data processing and calculations
   - Chart rendering and updates
   - AI integration with Gemini API

2. **portfolio-engine.js** - Portfolio optimization engine
   - Modern Portfolio Theory calculations
   - Sharpe ratio optimization
   - Risk metrics computation
   - Monte Carlo simulation

### Resources Directory
- **images/** - Generated icons and backgrounds
- **data/** - Sample portfolio data files
- **styles/** - Additional CSS themes

## Key Features Implementation

### Excel-Themed UI Components
- Ribbon-style navigation bar
- Spreadsheet-like data grids
- Excel-style cell formatting and interactions
- Formula bar for calculations
- Sheet tabs for different views

### Interactive Visualizations
- Efficient Frontier plots (Plotly.js)
- Correlation heatmaps (ECharts.js)
- Asset allocation pie charts
- Performance line charts
- Risk-return scatter plots

### AI Integration
- Gemini API for portfolio insights
- Natural language analysis generation
- Risk assessment recommendations
- Market trend interpretation

### Data Management
- Excel/CSV file upload and processing
- Real-time data validation
- Export functionality (PDF, Excel)
- Historical data comparison

## Technical Stack
- **Frontend**: HTML5, CSS3 (Tailwind), JavaScript (ES6+)
- **Visualization**: Plotly.js, ECharts.js, Chart.js
- **AI Integration**: Gemini API
- **Styling**: Excel-inspired design with modern enhancements
- **Responsive**: Mobile-first design approach

## User Experience Flow
1. **Landing** → Excel-like dashboard with sample data
2. **Upload** → Import custom portfolio data
3. **Analyze** → View risk metrics and correlations
4. **Optimize** → Run MPT optimization
5. **Insights** → Get AI-generated recommendations
6. **Export** → Download reports and data