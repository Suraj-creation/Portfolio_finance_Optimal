# **Modern Portfolio Theory (MPT) — Portfolio Optimization**
## **8 NSE Stocks Portfolio Analysis**

**Tickers:**  
ADANIPOWER.NS, VEDL.NS, M&M.NS, SBIN.NS, BHARTIARTL.NS, NTPC.NS, ADANIPORTS.NS, TATASTEEL.NS

**Objective:**  
Apply Modern Portfolio Theory to optimize portfolio allocation, maximize Sharpe ratio, and analyze risk-return characteristics using historical data from the National Stock Exchange of India.

**Risk-Free Rate:** 6.5% (annual)  
**Trading Days:** 252 per year

---

## **PHASE A — Project Setup & Configuration**

In this phase, we'll define all the key parameters and assumptions for our portfolio optimization project.


```py
# Import all required libraries
import pandas as pd
import numpy as np
import matplotlib.pyplot as plt
import seaborn as sns
import yfinance as yf
from datetime import datetime, timedelta
from scipy.optimize import minimize
import warnings
warnings.filterwarnings('ignore')

# Set visualization parameters
plt.style.use('seaborn-v0_8-darkgrid')
sns.set_palette("husl")
plt.rcParams['figure.figsize'] = (14, 8)
plt.rcParams['font.size'] = 11

print("✅ All libraries imported successfully!")
print(f"Pandas version: {pd.__version__}")
print(f"NumPy version: {np.__version__}")
```

    ✅ All libraries imported successfully!
    Pandas version: 2.3.3
    NumPy version: 2.3.4



```py
# Define Meta & Inputs (Project Configuration)

# Portfolio Universe
TICKERS = [
    'ADANIPOWER.NS',
    'VEDL.NS',
    'M&M.NS',
    'SBIN.NS',
    'BHARTIARTL.NS',
    'NTPC.NS',
    'ADANIPORTS.NS',
    'TATASTEEL.NS'
]

# Date Range
START_DATE = '2020-01-01'
END_DATE = '2024-12-31'

# Portfolio Parameters
ANNUAL_TRADING_DAYS = 252
RISK_FREE_RATE = 0.065  # 6.5% annual
ALLOW_SHORTING = False
TRANSACTION_COST = 0.0005  # 0.05% per trade
REBALANCE_FREQUENCY = 'Quarterly'
ROLLING_WINDOW = 252  # days for rolling statistics
MISSING_DATA_POLICY = 'Forward fill up to 3 days then drop'

# Optional: Sector Mapping (for diversification analysis)
SECTOR_MAPPING = {
    'ADANIPOWER.NS': 'Power & Utilities',
    'VEDL.NS': 'Metals & Mining',
    'M&M.NS': 'Automobiles',
    'SBIN.NS': 'Banking & Financial Services',
    'BHARTIARTL.NS': 'Telecommunications',
    'NTPC.NS': 'Power & Utilities',
    'ADANIPORTS.NS': 'Infrastructure',
    'TATASTEEL.NS': 'Metals & Mining'
}

# Display Configuration
meta_inputs = pd.DataFrame({
    'Parameter': [
        'Start Date',
        'End Date',
        'Number of Assets',
        'Annual Trading Days',
        'Risk-Free Rate (Annual)',
        'Allow Shorting',
        'Transaction Cost',
        'Rebalance Frequency',
        'Rolling Window (Days)',
        'Missing Data Policy'
    ],
    'Value': [
        START_DATE,
        END_DATE,
        len(TICKERS),
        ANNUAL_TRADING_DAYS,
        f'{RISK_FREE_RATE*100:.2f}%',
        ALLOW_SHORTING,
        f'{TRANSACTION_COST*100:.3f}%',
        REBALANCE_FREQUENCY,
        ROLLING_WINDOW,
        MISSING_DATA_POLICY
    ]
})

print("="*70)
print("📋 PROJECT CONFIGURATION - Meta & Inputs")
print("="*70)
print(meta_inputs.to_string(index=False))
print("\n🎯 Portfolio Universe:")
for i, ticker in enumerate(TICKERS, 1):
    print(f"  {i}. {ticker:20s} - {SECTOR_MAPPING[ticker]}")
print("="*70)
```

    ======================================================================
    📋 PROJECT CONFIGURATION - Meta & Inputs
    ======================================================================
                  Parameter                               Value
                 Start Date                          2020-01-01
                   End Date                          2024-12-31
           Number of Assets                                   8
        Annual Trading Days                                 252
    Risk-Free Rate (Annual)                               6.50%
             Allow Shorting                               False
           Transaction Cost                              0.050%
        Rebalance Frequency                           Quarterly
      Rolling Window (Days)                                 252
        Missing Data Policy Forward fill up to 3 days then drop
    
    🎯 Portfolio Universe:
      1. ADANIPOWER.NS        - Power & Utilities
      2. VEDL.NS              - Metals & Mining
      3. M&M.NS               - Automobiles
      4. SBIN.NS              - Banking & Financial Services
      5. BHARTIARTL.NS        - Telecommunications
      6. NTPC.NS              - Power & Utilities
      7. ADANIPORTS.NS        - Infrastructure
      8. TATASTEEL.NS         - Metals & Mining
    ======================================================================


---

## **PHASE B — Data Collection & Validation**

Download historical adjusted close prices from Yahoo Finance and perform comprehensive data validation.


```py
# Download Historical Price Data from Yahoo Finance

print("📊 Downloading historical price data from Yahoo Finance...")
print(f"Period: {START_DATE} to {END_DATE}")
print("-" * 70)

# Download data for all tickers
try:
    raw_prices = yf.download(
        tickers=TICKERS,
        start=START_DATE,
        end=END_DATE,
        progress=True,
        auto_adjust=True  # Use adjusted close prices
    )['Close']
    
    # If single ticker, ensure it's a DataFrame
    if len(TICKERS) == 1:
        raw_prices = pd.DataFrame(raw_prices, columns=TICKERS)
    
    # Sort by date
    raw_prices = raw_prices.sort_index()
    
    print(f"\n✅ Successfully downloaded data for {len(TICKERS)} tickers")
    print(f"📅 Date range: {raw_prices.index[0].date()} to {raw_prices.index[-1].date()}")
    print(f"📈 Total observations: {len(raw_prices)}")
    print(f"📏 Shape: {raw_prices.shape}")
    
except Exception as e:
    print(f"❌ Error downloading data: {e}")
    raise

# Display first and last few rows
print("\n🔍 First 5 rows:")
print(raw_prices.head())
print("\n🔍 Last 5 rows:")
print(raw_prices.tail())
```

    📊 Downloading historical price data from Yahoo Finance...
    Period: 2020-01-01 to 2024-12-31
    ----------------------------------------------------------------------


    [*********************100%***********************]  8 of 8 completed

    
    ✅ Successfully downloaded data for 8 tickers
    📅 Date range: 2020-01-01 to 2024-12-30
    📈 Total observations: 1237
    📏 Shape: (1237, 8)
    
    🔍 First 5 rows:
    Ticker      ADANIPORTS.NS  ADANIPOWER.NS  BHARTIARTL.NS      M&M.NS  \
    Date                                                                  
    2020-01-01     362.584290          12.78     433.316498  509.727966   
    2020-01-02     367.864868          12.89     435.132721  512.815125   
    2020-01-03     367.240814          12.65     435.037109  506.070801   
    2020-01-06     365.032532          12.02     429.827362  498.233917   
    2020-01-07     369.449005          12.20     425.477966  500.276245   
    
    Ticker        NTPC.NS     SBIN.NS  TATASTEEL.NS    VEDL.NS  
    Date                                                        
    2020-01-01  95.446449  308.602570     39.250172  66.141769  
    2020-01-02  95.328667  313.077728     40.685081  68.216728  
    2020-01-03  93.718918  307.910553     40.588581  67.489426  
    2020-01-06  93.365562  294.346588     39.711697  64.409073  
    2020-01-07  94.661209  293.792969     39.950844  66.740738  
    
    🔍 Last 5 rows:
    Ticker      ADANIPORTS.NS  ADANIPOWER.NS  BHARTIARTL.NS       M&M.NS  \
    Date                                                                   
    2024-12-23    1186.029785     100.820000    1573.743652  2886.112793   
    2024-12-24    1176.476196      99.199997    1570.768555  2905.358154   
    2024-12-26    1237.927246     101.430000    1586.239258  2951.933838   
    2024-12-27    1224.741333     101.349998    1586.586304  3025.145752   
    2024-12-30    1212.600464     107.889999    1573.743652  2978.966797   
    
    Ticker         NTPC.NS     SBIN.NS  TATASTEEL.NS     VEDL.NS  
    Date                                                          
    2024-12-23  324.990173  804.986267    138.480560  441.214203  
    2024-12-24  326.597351  796.065369    137.180862  438.745605  
    2024-12-26  325.964233  796.457520    137.161316  437.178986  
    2024-12-27  326.305145  783.909485    135.744370  428.301544  
    2024-12-30  322.798584  772.782837    133.760635  417.430206  


    



```py
# Data Validation and Missing Data Analysis

print("="*70)
print("🔍 DATA VALIDATION & MISSING DATA ANALYSIS")
print("="*70)

# Check for missing values
missing_data = pd.DataFrame({
    'Ticker': raw_prices.columns,
    'Total_Observations': [raw_prices[col].count() for col in raw_prices.columns],
    'Missing_Values': [raw_prices[col].isna().sum() for col in raw_prices.columns],
    'Missing_Percentage': [f"{(raw_prices[col].isna().sum() / len(raw_prices) * 100):.2f}%" for col in raw_prices.columns],
    'Start_Price': [raw_prices[col].dropna().iloc[0] if len(raw_prices[col].dropna()) > 0 else np.nan for col in raw_prices.columns],
    'End_Price': [raw_prices[col].dropna().iloc[-1] if len(raw_prices[col].dropna()) > 0 else np.nan for col in raw_prices.columns],
})

print("\n📋 Missing Data Summary:")
print(missing_data.to_string(index=False))

# Flag tickers with >10% missing data
problematic_tickers = missing_data[missing_data['Missing_Values'] > len(raw_prices) * 0.10]['Ticker'].tolist()
if problematic_tickers:
    print(f"\n⚠️ WARNING: Tickers with >10% missing data: {problematic_tickers}")
else:
    print("\n✅ All tickers have <10% missing data")

# Handle missing data with forward fill (up to 3 days)
print("\n🔧 Applying missing data policy: Forward fill up to 3 days...")
raw_prices_cleaned = raw_prices.copy()

for col in raw_prices_cleaned.columns:
    # Forward fill up to 3 days
    raw_prices_cleaned[col] = raw_prices_cleaned[col].fillna(method='ffill', limit=3)

# Check remaining missing values after cleaning
remaining_missing = raw_prices_cleaned.isna().sum()
print(f"\n📊 Missing values after forward fill:")
print(remaining_missing)

# Drop rows with any remaining NaN values
rows_before = len(raw_prices_cleaned)
raw_prices_cleaned = raw_prices_cleaned.dropna()
rows_after = len(raw_prices_cleaned)
rows_dropped = rows_before - rows_after

print(f"\n🧹 Dropped {rows_dropped} rows with remaining NaN values")
print(f"✅ Final dataset: {rows_after} complete observations")

# Calculate total returns for validation
print("\n📈 Total Returns (Start to End):")
for ticker in raw_prices_cleaned.columns:
    start_price = raw_prices_cleaned[ticker].iloc[0]
    end_price = raw_prices_cleaned[ticker].iloc[-1]
    total_return = (end_price / start_price - 1) * 100
    print(f"  {ticker:20s}: {total_return:>8.2f}%")
```

    ======================================================================
    🔍 DATA VALIDATION & MISSING DATA ANALYSIS
    ======================================================================
    
    📋 Missing Data Summary:
           Ticker  Total_Observations  Missing_Values Missing_Percentage  Start_Price   End_Price
    ADANIPORTS.NS                1237               0              0.00%   362.584290 1212.600464
    ADANIPOWER.NS                1237               0              0.00%    12.780000  107.889999
    BHARTIARTL.NS                1237               0              0.00%   433.316498 1573.743652
           M&M.NS                1237               0              0.00%   509.727966 2978.966797
          NTPC.NS                1237               0              0.00%    95.446449  322.798584
          SBIN.NS                1237               0              0.00%   308.602570  772.782837
     TATASTEEL.NS                1237               0              0.00%    39.250172  133.760635
          VEDL.NS                1237               0              0.00%    66.141769  417.430206
    
    ✅ All tickers have <10% missing data
    
    🔧 Applying missing data policy: Forward fill up to 3 days...
    
    📊 Missing values after forward fill:
    Ticker
    ADANIPORTS.NS    0
    ADANIPOWER.NS    0
    BHARTIARTL.NS    0
    M&M.NS           0
    NTPC.NS          0
    SBIN.NS          0
    TATASTEEL.NS     0
    VEDL.NS          0
    dtype: int64
    
    🧹 Dropped 0 rows with remaining NaN values
    ✅ Final dataset: 1237 complete observations
    
    📈 Total Returns (Start to End):
      ADANIPORTS.NS       :   234.43%
      ADANIPOWER.NS       :   744.21%
      BHARTIARTL.NS       :   263.19%
      M&M.NS              :   484.42%
      NTPC.NS             :   238.20%
      SBIN.NS             :   150.41%
      TATASTEEL.NS        :   240.79%
      VEDL.NS             :   531.11%


---

## **PHASE C — Price Visualizations & Normalization**

Create comprehensive visualizations to understand price behavior, normalized performance, and volatility trends.


```r
# Visualization 1: Raw Adjusted Close Prices

fig, ax = plt.subplots(figsize=(16, 8))

for ticker in raw_prices_cleaned.columns:
    ax.plot(raw_prices_cleaned.index, raw_prices_cleaned[ticker], label=ticker, linewidth=2, alpha=0.8)

ax.set_title(f'Raw Adjusted Close Prices - NSE Stocks ({START_DATE} to {END_DATE})', 
             fontsize=16, fontweight='bold', pad=20)
ax.set_xlabel('Date', fontsize=13, fontweight='bold')
ax.set_ylabel('Price (₹)', fontsize=13, fontweight='bold')
ax.legend(loc='upper left', fontsize=10, framealpha=0.9)
ax.grid(True, alpha=0.3, linestyle='--')
plt.xticks(rotation=45)
plt.tight_layout()
plt.show()

print("📊 Raw price chart displayed above")
```


    
![png](output_8_0.png)
    


    📊 Raw price chart displayed above



```r
# Visualization 2: Normalized Prices (Base = 100)

# Normalize prices to base 100
normalized_prices = (raw_prices_cleaned / raw_prices_cleaned.iloc[0]) * 100

fig, ax = plt.subplots(figsize=(16, 8))

for ticker in normalized_prices.columns:
    ax.plot(normalized_prices.index, normalized_prices[ticker], label=ticker, linewidth=2, alpha=0.8)

ax.axhline(y=100, color='black', linestyle='--', linewidth=1.5, alpha=0.7, label='Base (100)')
ax.set_title('Normalized Price Performance (Base = 100)', 
             fontsize=16, fontweight='bold', pad=20)
ax.set_xlabel('Date', fontsize=13, fontweight='bold')
ax.set_ylabel('Normalized Price', fontsize=13, fontweight='bold')
ax.legend(loc='best', fontsize=10, framealpha=0.9, ncol=2)
ax.grid(True, alpha=0.3, linestyle='--')
plt.xticks(rotation=45)
plt.tight_layout()
plt.show()

# Calculate and display total returns
total_returns = ((raw_prices_cleaned.iloc[-1] / raw_prices_cleaned.iloc[0]) - 1) * 100
total_returns_df = pd.DataFrame({
    'Ticker': total_returns.index,
    'Total Return (%)': total_returns.values
}).sort_values('Total Return (%)', ascending=False)

print("\n📊 Total Returns Summary:")
print(total_returns_df.to_string(index=False))
```


    
![png](output_9_0.png)
    


    
    📊 Total Returns Summary:
           Ticker  Total Return (%)
    ADANIPOWER.NS        744.209716
          VEDL.NS        531.114362
           M&M.NS        484.422867
    BHARTIARTL.NS        263.185722
     TATASTEEL.NS        240.789937
          NTPC.NS        238.198630
    ADANIPORTS.NS        234.432710
          SBIN.NS        150.413611



```r
# Visualization 3: Rolling Volatility (20-day and 200-day)

# Calculate returns first (needed for volatility)
returns = raw_prices_cleaned.pct_change()

# Calculate rolling volatility (annualized)
rolling_vol_20 = returns.rolling(window=20).std() * np.sqrt(ANNUAL_TRADING_DAYS)
rolling_vol_200 = returns.rolling(window=200).std() * np.sqrt(ANNUAL_TRADING_DAYS)

# Plot 20-day rolling volatility
fig, (ax1, ax2) = plt.subplots(2, 1, figsize=(16, 12))

# 20-day rolling volatility
for ticker in rolling_vol_20.columns:
    ax1.plot(rolling_vol_20.index, rolling_vol_20[ticker], label=ticker, linewidth=1.5, alpha=0.7)

ax1.set_title('Rolling 20-Day Volatility (Annualized)', fontsize=15, fontweight='bold', pad=15)
ax1.set_xlabel('Date', fontsize=12, fontweight='bold')
ax1.set_ylabel('Volatility (Annual)', fontsize=12, fontweight='bold')
ax1.legend(loc='upper left', fontsize=9, framealpha=0.9, ncol=2)
ax1.grid(True, alpha=0.3, linestyle='--')

# 200-day rolling volatility
for ticker in rolling_vol_200.columns:
    ax2.plot(rolling_vol_200.index, rolling_vol_200[ticker], label=ticker, linewidth=2, alpha=0.8)

ax2.set_title('Rolling 200-Day Volatility (Annualized) - Long-term Trend', 
              fontsize=15, fontweight='bold', pad=15)
ax2.set_xlabel('Date', fontsize=12, fontweight='bold')
ax2.set_ylabel('Volatility (Annual)', fontsize=12, fontweight='bold')
ax2.legend(loc='upper left', fontsize=9, framealpha=0.9, ncol=2)
ax2.grid(True, alpha=0.3, linestyle='--')

plt.tight_layout()
plt.show()

print("📊 Rolling volatility charts displayed above")
```


    
![png](output_10_0.png)
    


    📊 Rolling volatility charts displayed above


---

## **PHASE D — Compute Returns & Data Cleaning**

Calculate daily returns and perform data quality checks to ensure clean return series for portfolio analysis.


```py
# Calculate Daily Returns

print("="*70)
print("📊 COMPUTING DAILY RETURNS")
print("="*70)

# Calculate daily percentage returns
daily_returns = raw_prices_cleaned.pct_change()

# Drop the first row (NaN)
daily_returns = daily_returns.dropna()

print(f"\n✅ Daily returns calculated")
print(f"📅 Date range: {daily_returns.index[0].date()} to {daily_returns.index[-1].date()}")
print(f"📈 Total return observations: {len(daily_returns)}")
print(f"📏 Shape: {daily_returns.shape}")

# Check for completeness
completeness_check = daily_returns.isna().sum()
print(f"\n🔍 Missing values in returns:")
print(completeness_check)

if completeness_check.sum() == 0:
    print("\n✅ All return observations are complete!")
else:
    print(f"\n⚠️ Found {completeness_check.sum()} missing return values")
    # Drop rows with any NaN
    rows_before = len(daily_returns)
    daily_returns = daily_returns.dropna()
    rows_after = len(daily_returns)
    print(f"🧹 Dropped {rows_before - rows_after} incomplete rows")

# Display first and last few rows
print("\n🔍 First 5 daily returns:")
print(daily_returns.head())
print("\n🔍 Last 5 daily returns:")
print(daily_returns.tail())

# Basic statistics
print("\n📊 Daily Returns - Quick Statistics:")
print(daily_returns.describe().round(6))
```

    ======================================================================
    📊 COMPUTING DAILY RETURNS
    ======================================================================
    
    ✅ Daily returns calculated
    📅 Date range: 2020-01-02 to 2024-12-30
    📈 Total return observations: 1236
    📏 Shape: (1236, 8)
    
    🔍 Missing values in returns:
    Ticker
    ADANIPORTS.NS    0
    ADANIPOWER.NS    0
    BHARTIARTL.NS    0
    M&M.NS           0
    NTPC.NS          0
    SBIN.NS          0
    TATASTEEL.NS     0
    VEDL.NS          0
    dtype: int64
    
    ✅ All return observations are complete!
    
    🔍 First 5 daily returns:
    Ticker      ADANIPORTS.NS  ADANIPOWER.NS  BHARTIARTL.NS    M&M.NS   NTPC.NS  \
    Date                                                                          
    2020-01-02       0.014564       0.008607       0.004191  0.006056 -0.001234   
    2020-01-03      -0.001696      -0.018619      -0.000220 -0.013152 -0.016886   
    2020-01-06      -0.006013      -0.049802      -0.011975 -0.015486 -0.003770   
    2020-01-07       0.012099       0.014975      -0.010119  0.004099  0.013877   
    2020-01-08       0.002209      -0.018852       0.030892 -0.003798 -0.004977   
    
    Ticker       SBIN.NS  TATASTEEL.NS   VEDL.NS  
    Date                                          
    2020-01-02  0.014501      0.036558  0.031371  
    2020-01-03 -0.016504     -0.002372 -0.010662  
    2020-01-06 -0.044052     -0.021604 -0.045642  
    2020-01-07 -0.001881      0.006022  0.036201  
    2020-01-08  0.004397     -0.001785  0.008654  
    
    🔍 Last 5 daily returns:
    Ticker      ADANIPORTS.NS  ADANIPOWER.NS  BHARTIARTL.NS    M&M.NS   NTPC.NS  \
    Date                                                                          
    2024-12-23       0.007907       0.012452       0.005576  0.001015  0.001200   
    2024-12-24      -0.008055      -0.016068      -0.001890  0.006668  0.004945   
    2024-12-26       0.052233       0.022480       0.009849  0.016031 -0.001939   
    2024-12-27      -0.010652      -0.000789       0.000219  0.024801  0.001046   
    2024-12-30      -0.009913       0.064529      -0.008095 -0.015265 -0.010746   
    
    Ticker       SBIN.NS  TATASTEEL.NS   VEDL.NS  
    Date                                          
    2024-12-23  0.011268      0.007322 -0.008486  
    2024-12-24 -0.011082     -0.009385 -0.005595  
    2024-12-26  0.000493     -0.000142 -0.003571  
    2024-12-27 -0.015755     -0.010331 -0.020306  
    2024-12-30 -0.014194     -0.014614 -0.025382  
    
    📊 Daily Returns - Quick Statistics:
    Ticker  ADANIPORTS.NS  ADANIPOWER.NS  BHARTIARTL.NS       M&M.NS      NTPC.NS  \
    count     1236.000000    1236.000000    1236.000000  1236.000000  1236.000000   
    mean         0.001325       0.002349       0.001204     0.001658     0.001159   
    std          0.026122       0.035431       0.017917     0.021485     0.018557   
    min         -0.211497      -0.264563      -0.119529    -0.092956    -0.154543   
    25%         -0.009599      -0.015474      -0.008086    -0.009598    -0.009636   
    50%          0.000728      -0.001094       0.000163     0.001449     0.000616   
    75%          0.012651       0.017910       0.009763     0.011649     0.011518   
    max          0.153019       0.200000       0.112907     0.168505     0.091365   
    
    Ticker      SBIN.NS  TATASTEEL.NS      VEDL.NS  
    count   1236.000000   1236.000000  1236.000000  
    mean       0.000961      0.001274     0.001881  
    std        0.020837      0.023700     0.027705  
    min       -0.144040     -0.126132    -0.204350  
    25%       -0.009013     -0.009760    -0.011139  
    50%        0.001258      0.001269     0.002035  
    75%        0.011028      0.012603     0.016005  
    max        0.138288      0.136545     0.131396  


---

## **PHASE E — Descriptive Statistics**

Compute comprehensive statistical measures for each asset including mean returns, volatility, skewness, kurtosis, and individual Sharpe ratios.


```py
# Calculate Comprehensive Asset Statistics

from scipy import stats

print("="*70)
print("📊 DESCRIPTIVE STATISTICS - PER ASSET")
print("="*70)

# Calculate daily statistics
asset_stats = pd.DataFrame({
    'Ticker': daily_returns.columns,
    'Mean_Daily': daily_returns.mean(),
    'StdDev_Daily': daily_returns.std(),
    'Variance_Daily': daily_returns.var(),
    'Skewness': daily_returns.skew(),
    'Kurtosis': daily_returns.kurtosis(),
    'Min': daily_returns.min(),
    'Max': daily_returns.max(),
})

# Annualize returns and volatility
asset_stats['Mean_Annual'] = asset_stats['Mean_Daily'] * ANNUAL_TRADING_DAYS
asset_stats['StdDev_Annual'] = asset_stats['StdDev_Daily'] * np.sqrt(ANNUAL_TRADING_DAYS)

# Calculate individual asset Sharpe ratios
asset_stats['Sharpe_Ratio'] = (asset_stats['Mean_Annual'] - RISK_FREE_RATE) / asset_stats['StdDev_Annual']

# Sort by Sharpe Ratio
asset_stats = asset_stats.sort_values('Sharpe_Ratio', ascending=False).reset_index(drop=True)

print("\n📋 Complete Asset Statistics:")
print(asset_stats.to_string(index=False))

# Export summary in clean format
summary_export = asset_stats[['Ticker', 'Mean_Annual', 'StdDev_Annual', 'Sharpe_Ratio']].copy()
summary_export['Mean_Annual'] = (summary_export['Mean_Annual'] * 100).round(2)
summary_export['StdDev_Annual'] = (summary_export['StdDev_Annual'] * 100).round(2)
summary_export['Sharpe_Ratio'] = summary_export['Sharpe_Ratio'].round(3)
summary_export.columns = ['Ticker', 'Annual Return (%)', 'Annual Volatility (%)', 'Sharpe Ratio']

print("\n📊 Summary (Annualized):")
print(summary_export.to_string(index=False))
```

    ======================================================================
    📊 DESCRIPTIVE STATISTICS - PER ASSET
    ======================================================================
    
    📋 Complete Asset Statistics:
           Ticker  Mean_Daily  StdDev_Daily  Variance_Daily  Skewness  Kurtosis       Min      Max  Mean_Annual  StdDev_Annual  Sharpe_Ratio
           M&M.NS    0.001658      0.021485        0.000462  0.530818  6.459253 -0.092956 0.168505     0.417898       0.341068      1.034686
    ADANIPOWER.NS    0.002349      0.035431        0.001255  0.558274  6.741242 -0.264563 0.200000     0.591840       0.562444      0.936697
          VEDL.NS    0.001881      0.027705        0.000768 -0.706570  7.266659 -0.204350 0.131396     0.473994       0.439800      0.929956
    BHARTIARTL.NS    0.001204      0.017917        0.000321  0.306427  5.486320 -0.119529 0.112907     0.303368       0.284431      0.838052
          NTPC.NS    0.001159      0.018557        0.000344 -0.302015  5.806115 -0.154543 0.091365     0.292080       0.294587      0.770841
     TATASTEEL.NS    0.001274      0.023700        0.000562 -0.114891  3.598359 -0.126132 0.136545     0.320977       0.376219      0.680395
    ADANIPORTS.NS    0.001325      0.026122        0.000682 -0.980108 12.302563 -0.211497 0.153019     0.333995       0.414672      0.648692
          SBIN.NS    0.000961      0.020837        0.000434 -0.348631  7.611051 -0.144040 0.138288     0.242219       0.330772      0.535773
    
    📊 Summary (Annualized):
           Ticker  Annual Return (%)  Annual Volatility (%)  Sharpe Ratio
           M&M.NS              41.79                  34.11         1.035
    ADANIPOWER.NS              59.18                  56.24         0.937
          VEDL.NS              47.40                  43.98         0.930
    BHARTIARTL.NS              30.34                  28.44         0.838
          NTPC.NS              29.21                  29.46         0.771
     TATASTEEL.NS              32.10                  37.62         0.680
    ADANIPORTS.NS              33.40                  41.47         0.649
          SBIN.NS              24.22                  33.08         0.536



```r
# Visualization: Risk-Return Profile and Statistics

fig = plt.figure(figsize=(18, 12))
gs = fig.add_gridspec(3, 2, hspace=0.3, wspace=0.3)

# 1. Risk-Return Scatter Plot
ax1 = fig.add_subplot(gs[0, :])
colors = plt.cm.RdYlGn(np.linspace(0.3, 0.9, len(asset_stats)))

for i, row in asset_stats.iterrows():
    ax1.scatter(row['StdDev_Annual']*100, row['Mean_Annual']*100, 
               s=300, alpha=0.7, c=[colors[i]], edgecolors='black', linewidths=2)
    ax1.annotate(row['Ticker'], (row['StdDev_Annual']*100, row['Mean_Annual']*100),
                fontsize=9, fontweight='bold', ha='center', va='bottom')

ax1.axhline(y=RISK_FREE_RATE*100, color='red', linestyle='--', linewidth=2, alpha=0.7, label=f'Risk-Free Rate ({RISK_FREE_RATE*100:.1f}%)')
ax1.set_title('Risk-Return Profile (Annualized)', fontsize=15, fontweight='bold')
ax1.set_xlabel('Annualized Volatility (%)', fontsize=12, fontweight='bold')
ax1.set_ylabel('Annualized Return (%)', fontsize=12, fontweight='bold')
ax1.legend(fontsize=10)
ax1.grid(True, alpha=0.3)

# 2. Sharpe Ratio Bar Chart
ax2 = fig.add_subplot(gs[1, 0])
bars = ax2.barh(asset_stats['Ticker'], asset_stats['Sharpe_Ratio'], color=colors, edgecolor='black', linewidth=1.5)
ax2.set_title('Sharpe Ratios by Asset', fontsize=13, fontweight='bold')
ax2.set_xlabel('Sharpe Ratio', fontsize=11, fontweight='bold')
ax2.axvline(x=0, color='black', linestyle='-', linewidth=1)
ax2.grid(True, alpha=0.3, axis='x')

# Add value labels
for i, (bar, value) in enumerate(zip(bars, asset_stats['Sharpe_Ratio'])):
    ax2.text(value + 0.01, i, f'{value:.3f}', va='center', fontsize=9, fontweight='bold')

# 3. Annualized Return vs Volatility Bar Chart
ax3 = fig.add_subplot(gs[1, 1])
x = np.arange(len(asset_stats))
width = 0.35

bars1 = ax3.bar(x - width/2, asset_stats['Mean_Annual']*100, width, label='Annual Return (%)', alpha=0.8, edgecolor='black')
bars2 = ax3.bar(x + width/2, asset_stats['StdDev_Annual']*100, width, label='Annual Volatility (%)', alpha=0.8, edgecolor='black')

ax3.set_title('Annual Return vs Volatility Comparison', fontsize=13, fontweight='bold')
ax3.set_ylabel('Percentage (%)', fontsize=11, fontweight='bold')
ax3.set_xticks(x)
ax3.set_xticklabels(asset_stats['Ticker'], rotation=45, ha='right')
ax3.legend(fontsize=10)
ax3.grid(True, alpha=0.3, axis='y')
ax3.axhline(y=0, color='black', linestyle='-', linewidth=1)

# 4. Distribution of Daily Returns - Box Plot
ax4 = fig.add_subplot(gs[2, :])
daily_returns_sorted = daily_returns[asset_stats['Ticker'].tolist()]
bp = ax4.boxplot([daily_returns_sorted[col].dropna()*100 for col in daily_returns_sorted.columns],
                  labels=daily_returns_sorted.columns, patch_artist=True, showfliers=True)

for patch, color in zip(bp['boxes'], colors):
    patch.set_facecolor(color)
    patch.set_alpha(0.7)

ax4.set_title('Daily Returns Distribution (Box Plot)', fontsize=13, fontweight='bold')
ax4.set_ylabel('Daily Return (%)', fontsize=11, fontweight='bold')
ax4.set_xticklabels(daily_returns_sorted.columns, rotation=45, ha='right')
ax4.axhline(y=0, color='red', linestyle='--', linewidth=1.5, alpha=0.7)
ax4.grid(True, alpha=0.3, axis='y')

plt.show()
print("📊 Asset statistics visualizations displayed above")
```


    
![png](output_15_0.png)
    


    📊 Asset statistics visualizations displayed above



```py
# Additional Visualization: Return Distribution Histograms with KDE

fig, axes = plt.subplots(4, 2, figsize=(18, 16))
axes = axes.flatten()

for idx, ticker in enumerate(daily_returns.columns):
    ax = axes[idx]
    
    # Histogram with KDE
    returns_pct = daily_returns[ticker] * 100
    ax.hist(returns_pct.dropna(), bins=50, alpha=0.6, color='steelblue', 
            edgecolor='black', density=True, label='Daily Returns')
    
    # KDE overlay
    from scipy.stats import gaussian_kde
    kde = gaussian_kde(returns_pct.dropna())
    x_range = np.linspace(returns_pct.min(), returns_pct.max(), 200)
    ax.plot(x_range, kde(x_range), 'r-', linewidth=2.5, label='KDE')
    
    # Add vertical lines for mean and median
    mean_val = returns_pct.mean()
    median_val = returns_pct.median()
    ax.axvline(mean_val, color='green', linestyle='--', linewidth=2, label=f'Mean: {mean_val:.2f}%')
    ax.axvline(median_val, color='orange', linestyle=':', linewidth=2, label=f'Median: {median_val:.2f}%')
    ax.axvline(0, color='black', linestyle='-', linewidth=1, alpha=0.5)
    
    # Labels and formatting
    ax.set_title(f'{ticker}\n(Skew: {returns_pct.skew():.2f}, Kurt: {returns_pct.kurtosis():.2f})', 
                fontsize=11, fontweight='bold')
    ax.set_xlabel('Daily Return (%)', fontsize=10, fontweight='bold')
    ax.set_ylabel('Density', fontsize=10, fontweight='bold')
    ax.legend(fontsize=8, loc='upper right')
    ax.grid(True, alpha=0.3)

plt.suptitle('Daily Return Distributions with Kernel Density Estimates (KDE)', 
             fontsize=16, fontweight='bold', y=0.995)
plt.tight_layout()
plt.show()

print("📊 Individual return distribution histograms with KDE displayed above")
```


    
![png](output_16_0.png)
    


    📊 Individual return distribution histograms with KDE displayed above


---

## **PHASE F — Covariance & Correlation Matrices**

Build annualized covariance and correlation matrices to understand asset relationships and diversification potential.


```py
# Calculate Covariance and Correlation Matrices

print("="*70)
print("📊 COVARIANCE & CORRELATION MATRICES")
print("="*70)

# Calculate daily covariance matrix
cov_matrix_daily = daily_returns.cov()

# Annualize covariance matrix
cov_matrix_annual = cov_matrix_daily * ANNUAL_TRADING_DAYS

# Calculate correlation matrix
corr_matrix = daily_returns.corr()

print("\n📐 Daily Covariance Matrix:")
print(cov_matrix_daily.round(6))

print("\n📐 Annualized Covariance Matrix:")
print(cov_matrix_annual.round(6))

print("\n📐 Correlation Matrix:")
print(corr_matrix.round(4))

# Validate matrix properties
print("\n✅ Validation:")
print(f"  - Covariance matrix is symmetric: {np.allclose(cov_matrix_annual, cov_matrix_annual.T)}")
print(f"  - Correlation matrix is symmetric: {np.allclose(corr_matrix, corr_matrix.T)}")
print(f"  - All diagonal elements of correlation = 1: {np.allclose(np.diag(corr_matrix), 1.0)}")

# Check for extreme correlations
high_corr_pairs = []
for i in range(len(corr_matrix.columns)):
    for j in range(i+1, len(corr_matrix.columns)):
        if abs(corr_matrix.iloc[i, j]) > 0.7:
            high_corr_pairs.append((corr_matrix.index[i], corr_matrix.columns[j], corr_matrix.iloc[i, j]))

if high_corr_pairs:
    print(f"\n⚠️ High correlation pairs (|r| > 0.7):")
    for pair in high_corr_pairs:
        print(f"  {pair[0]} <-> {pair[1]}: {pair[2]:.3f}")
else:
    print("\n✅ No extremely high correlations (>0.7) detected")
```

    ======================================================================
    📊 COVARIANCE & CORRELATION MATRICES
    ======================================================================
    
    📐 Daily Covariance Matrix:
    Ticker         ADANIPORTS.NS  ADANIPOWER.NS  BHARTIARTL.NS    M&M.NS  \
    Ticker                                                                 
    ADANIPORTS.NS       0.000682       0.000461       0.000152  0.000195   
    ADANIPOWER.NS       0.000461       0.001255       0.000155  0.000202   
    BHARTIARTL.NS       0.000152       0.000155       0.000321  0.000124   
    M&M.NS              0.000195       0.000202       0.000124  0.000462   
    NTPC.NS             0.000205       0.000233       0.000098  0.000137   
    SBIN.NS             0.000261       0.000249       0.000129  0.000191   
    TATASTEEL.NS        0.000245       0.000241       0.000149  0.000194   
    VEDL.NS             0.000262       0.000294       0.000161  0.000181   
    
    Ticker          NTPC.NS   SBIN.NS  TATASTEEL.NS   VEDL.NS  
    Ticker                                                     
    ADANIPORTS.NS  0.000205  0.000261      0.000245  0.000262  
    ADANIPOWER.NS  0.000233  0.000249      0.000241  0.000294  
    BHARTIARTL.NS  0.000098  0.000129      0.000149  0.000161  
    M&M.NS         0.000137  0.000191      0.000194  0.000181  
    NTPC.NS        0.000344  0.000181      0.000196  0.000211  
    SBIN.NS        0.000181  0.000434      0.000256  0.000248  
    TATASTEEL.NS   0.000196  0.000256      0.000562  0.000401  
    VEDL.NS        0.000211  0.000248      0.000401  0.000768  
    
    📐 Annualized Covariance Matrix:
    Ticker         ADANIPORTS.NS  ADANIPOWER.NS  BHARTIARTL.NS    M&M.NS  \
    Ticker                                                                 
    ADANIPORTS.NS       0.171953       0.116137       0.038384  0.049018   
    ADANIPOWER.NS       0.116137       0.316343       0.039028  0.050788   
    BHARTIARTL.NS       0.038384       0.039028       0.080901  0.031149   
    M&M.NS              0.049018       0.050788       0.031149  0.116327   
    NTPC.NS             0.051587       0.058807       0.024616  0.034644   
    SBIN.NS             0.065891       0.062686       0.032595  0.048239   
    TATASTEEL.NS        0.061666       0.060770       0.037610  0.048952   
    VEDL.NS             0.065957       0.074089       0.040490  0.045701   
    
    Ticker          NTPC.NS   SBIN.NS  TATASTEEL.NS   VEDL.NS  
    Ticker                                                     
    ADANIPORTS.NS  0.051587  0.065891      0.061666  0.065957  
    ADANIPOWER.NS  0.058807  0.062686      0.060770  0.074089  
    BHARTIARTL.NS  0.024616  0.032595      0.037610  0.040490  
    M&M.NS         0.034644  0.048239      0.048952  0.045701  
    NTPC.NS        0.086781  0.045490      0.049332  0.053170  
    SBIN.NS        0.045490  0.109410      0.064598  0.062496  
    TATASTEEL.NS   0.049332  0.064598      0.141540  0.100934  
    VEDL.NS        0.053170  0.062496      0.100934  0.193424  
    
    📐 Correlation Matrix:
    Ticker         ADANIPORTS.NS  ADANIPOWER.NS  BHARTIARTL.NS  M&M.NS  NTPC.NS  \
    Ticker                                                                        
    ADANIPORTS.NS         1.0000         0.4979         0.3254  0.3466   0.4223   
    ADANIPOWER.NS         0.4979         1.0000         0.2440  0.2648   0.3549   
    BHARTIARTL.NS         0.3254         0.2440         1.0000  0.3211   0.2938   
    M&M.NS                0.3466         0.2648         0.3211  1.0000   0.3448   
    NTPC.NS               0.4223         0.3549         0.2938  0.3448   1.0000   
    SBIN.NS               0.4804         0.3369         0.3465  0.4276   0.4668   
    TATASTEEL.NS          0.3953         0.2872         0.3515  0.3815   0.4451   
    VEDL.NS               0.3617         0.2995         0.3237  0.3047   0.4104   
    
    Ticker         SBIN.NS  TATASTEEL.NS  VEDL.NS  
    Ticker                                         
    ADANIPORTS.NS   0.4804        0.3953   0.3617  
    ADANIPOWER.NS   0.3369        0.2872   0.2995  
    BHARTIARTL.NS   0.3465        0.3515   0.3237  
    M&M.NS          0.4276        0.3815   0.3047  
    NTPC.NS         0.4668        0.4451   0.4104  
    SBIN.NS         1.0000        0.5191   0.4296  
    TATASTEEL.NS    0.5191        1.0000   0.6100  
    VEDL.NS         0.4296        0.6100   1.0000  
    
    ✅ Validation:
      - Covariance matrix is symmetric: True
      - Correlation matrix is symmetric: True
      - All diagonal elements of correlation = 1: True
    
    ✅ No extremely high correlations (>0.7) detected



```r
# Visualization: Covariance and Correlation Heatmaps

fig, (ax1, ax2) = plt.subplots(1, 2, figsize=(20, 8))

# Covariance Matrix Heatmap
sns.heatmap(cov_matrix_annual, annot=True, fmt='.4f', cmap='RdYlGn', center=0,
            square=True, linewidths=2, cbar_kws={"shrink": 0.8}, ax=ax1)
ax1.set_title('Annualized Covariance Matrix', fontsize=15, fontweight='bold', pad=15)
ax1.set_xlabel('Assets', fontsize=12, fontweight='bold')
ax1.set_ylabel('Assets', fontsize=12, fontweight='bold')

# Correlation Matrix Heatmap
sns.heatmap(corr_matrix, annot=True, fmt='.3f', cmap='coolwarm', center=0,
            vmin=-1, vmax=1, square=True, linewidths=2, cbar_kws={"shrink": 0.8}, ax=ax2)
ax2.set_title('Correlation Matrix', fontsize=15, fontweight='bold', pad=15)
ax2.set_xlabel('Assets', fontsize=12, fontweight='bold')
ax2.set_ylabel('Assets', fontsize=12, fontweight='bold')

plt.tight_layout()
plt.show()

print("📊 Covariance and correlation heatmaps displayed above")
```


    
![png](output_19_0.png)
    


    📊 Covariance and correlation heatmaps displayed above



```py
# Additional Visualization: Pairwise Scatter Matrix (Correlation Visualization)

import matplotlib.patches as mpatches

# Select top 4 assets by return for clearer visualization
top_4_assets = asset_stats.nlargest(4, 'Mean_Annual')['Ticker'].tolist()
returns_subset = daily_returns[top_4_assets] * 100

fig, axes = plt.subplots(4, 4, figsize=(18, 18))

for i in range(4):
    for j in range(4):
        ax = axes[i, j]
        
        if i == j:
            # Diagonal: Histogram
            ax.hist(returns_subset.iloc[:, i].dropna(), bins=30, alpha=0.7, 
                   color='steelblue', edgecolor='black')
            ax.set_ylabel('Frequency', fontsize=9, fontweight='bold')
            ax.set_title(f'{top_4_assets[i]}', fontsize=10, fontweight='bold', pad=5)
            ax.grid(True, alpha=0.3)
        else:
            # Off-diagonal: Scatter plot
            x_data = returns_subset.iloc[:, j].dropna()
            y_data = returns_subset.iloc[:, i].dropna()
            
            # Align indices
            common_idx = x_data.index.intersection(y_data.index)
            x_data = x_data.loc[common_idx]
            y_data = y_data.loc[common_idx]
            
            # Color by density
            ax.scatter(x_data, y_data, alpha=0.3, s=5, c='steelblue')
            
            # Add regression line
            z = np.polyfit(x_data, y_data, 1)
            p = np.poly1d(z)
            ax.plot(x_data.sort_values(), p(x_data.sort_values()), 
                   "r--", linewidth=2, alpha=0.8)
            
            # Calculate and display correlation
            corr_val = x_data.corr(y_data)
            ax.text(0.05, 0.95, f'ρ = {corr_val:.3f}', 
                   transform=ax.transAxes, fontsize=10, fontweight='bold',
                   verticalalignment='top', bbox=dict(boxstyle='round', 
                   facecolor='wheat', alpha=0.8))
            
            ax.grid(True, alpha=0.3)
        
        # Labels
        if i == 3:  # Bottom row
            ax.set_xlabel(f'{top_4_assets[j]} (%)', fontsize=9, fontweight='bold')
        else:
            ax.set_xticklabels([])
        
        if j == 0:  # Left column
            ax.set_ylabel(f'{top_4_assets[i]} (%)', fontsize=9, fontweight='bold')
        else:
            ax.set_yticklabels([])

plt.suptitle('Pairwise Scatter Matrix - Top 4 Assets by Return\n(Shows correlations and return distributions)', 
             fontsize=16, fontweight='bold', y=0.995)
plt.tight_layout()
plt.show()

print("📊 Pairwise scatter matrix for top 4 assets displayed above")
```


    
![png](output_20_0.png)
    


    📊 Pairwise scatter matrix for top 4 assets displayed above


---

## **PHASE G — Equal-Weighted Portfolio**

Calculate metrics for an equal-weighted portfolio baseline to compare against optimized allocations.


```lua
# Equal-Weighted Portfolio Calculations

print("="*70)
print("⚖️ EQUAL-WEIGHTED PORTFOLIO")
print("="*70)

# Number of assets
n_assets = len(daily_returns.columns)

# Equal weights (1/N)
equal_weights = np.array([1/n_assets] * n_assets)

# Get mean annual returns
mean_returns_annual = daily_returns.mean() * ANNUAL_TRADING_DAYS

# Portfolio expected return (dot product)
equal_portfolio_return = np.dot(equal_weights, mean_returns_annual)

# Portfolio variance (w^T * Cov * w)
equal_portfolio_variance = np.dot(equal_weights, np.dot(cov_matrix_annual, equal_weights))

# Portfolio standard deviation
equal_portfolio_std = np.sqrt(equal_portfolio_variance)

# Portfolio Sharpe Ratio
equal_portfolio_sharpe = (equal_portfolio_return - RISK_FREE_RATE) / equal_portfolio_std

# Contribution to return
return_contributions = equal_weights * mean_returns_annual

# Display results
print(f"\n📊 Equal Portfolio Metrics:")
print(f"  Number of Assets: {n_assets}")
print(f"  Weight per Asset: {equal_weights[0]:.4f} ({equal_weights[0]*100:.2f}%)")
print(f"  Expected Annual Return: {equal_portfolio_return*100:.2f}%")
print(f"  Annual Volatility (Std Dev): {equal_portfolio_std*100:.2f}%")
print(f"  Annual Variance: {equal_portfolio_variance:.6f}")
print(f"  Sharpe Ratio: {equal_portfolio_sharpe:.4f}")
print(f"  Risk-Free Rate: {RISK_FREE_RATE*100:.2f}%")

# Create weights DataFrame
equal_weights_df = pd.DataFrame({
    'Ticker': daily_returns.columns,
    'Weight': equal_weights,
    'Weight_Pct': equal_weights * 100,
    'Return_Contribution': return_contributions,
    'Return_Contribution_Pct': return_contributions * 100
})

print("\n📋 Equal Portfolio Weights & Contributions:")
print(equal_weights_df.to_string(index=False))
```

    ======================================================================
    ⚖️ EQUAL-WEIGHTED PORTFOLIO
    ======================================================================
    
    📊 Equal Portfolio Metrics:
      Number of Assets: 8
      Weight per Asset: 0.1250 (12.50%)
      Expected Annual Return: 37.20%
      Annual Volatility (Std Dev): 25.76%
      Annual Variance: 0.066349
      Sharpe Ratio: 1.1920
      Risk-Free Rate: 6.50%
    
    📋 Equal Portfolio Weights & Contributions:
           Ticker  Weight  Weight_Pct  Return_Contribution  Return_Contribution_Pct
    ADANIPORTS.NS   0.125        12.5             0.041749                 4.174932
    ADANIPOWER.NS   0.125        12.5             0.073980                 7.397996
    BHARTIARTL.NS   0.125        12.5             0.037921                 3.792096
           M&M.NS   0.125        12.5             0.052237                 5.223725
          NTPC.NS   0.125        12.5             0.036510                 3.650994
          SBIN.NS   0.125        12.5             0.030277                 3.027734
     TATASTEEL.NS   0.125        12.5             0.040122                 4.012216
          VEDL.NS   0.125        12.5             0.059249                 5.924931



```py
# Visualization: Equal-Weighted Portfolio

fig, (ax1, ax2) = plt.subplots(1, 2, figsize=(18, 7))

# Pie chart of weights
colors_pie = plt.cm.Set3(np.linspace(0, 1, n_assets))
wedges, texts, autotexts = ax1.pie(equal_weights, labels=daily_returns.columns, autopct='%1.1f%%',
                                     startangle=90, colors=colors_pie, textprops={'fontsize': 10, 'fontweight': 'bold'})
ax1.set_title('Equal Portfolio - Weight Allocation', fontsize=14, fontweight='bold', pad=15)

# Bar chart of return contributions
bars = ax2.bar(equal_weights_df['Ticker'], equal_weights_df['Return_Contribution_Pct'],
               color=colors_pie, edgecolor='black', linewidth=1.5, alpha=0.8)
ax2.set_title('Contribution to Portfolio Return', fontsize=14, fontweight='bold', pad=15)
ax2.set_xlabel('Asset', fontsize=12, fontweight='bold')
ax2.set_ylabel('Contribution (%)', fontsize=12, fontweight='bold')
ax2.axhline(y=0, color='black', linestyle='-', linewidth=1)
ax2.grid(True, alpha=0.3, axis='y')
plt.setp(ax2.xaxis.get_majorticklabels(), rotation=45, ha='right')

# Add value labels on bars
for bar in bars:
    height = bar.get_height()
    ax2.text(bar.get_x() + bar.get_width()/2., height,
             f'{height:.2f}%', ha='center', va='bottom' if height > 0 else 'top',
             fontsize=9, fontweight='bold')

plt.tight_layout()
plt.show()

print("📊 Equal-weighted portfolio visualizations displayed above")
```


    
![png](output_23_0.png)
    


    📊 Equal-weighted portfolio visualizations displayed above



```py
# Additional Visualization: Equal Portfolio Breakdown

fig = plt.figure(figsize=(18, 10))
gs = fig.add_gridspec(2, 3, hspace=0.35, wspace=0.3)

# 1. Equal Weights Pie Chart
ax1 = fig.add_subplot(gs[0, 0])
colors = plt.cm.Set3(np.linspace(0, 1, n_assets))
wedges, texts, autotexts = ax1.pie(equal_weights, labels=daily_returns.columns,
                                     autopct='%1.1f%%', startangle=90, colors=colors,
                                     textprops={'fontsize': 9, 'fontweight': 'bold'})
ax1.set_title('Equal-Weighted Portfolio\nAllocation', fontsize=13, fontweight='bold', pad=10)

# 2. Return Contributions
ax2 = fig.add_subplot(gs[0, 1])
return_contrib_sorted = equal_weights_df.sort_values('Return_Contribution_Pct', ascending=True)
colors_contrib = ['green' if x > 0 else 'red' for x in return_contrib_sorted['Return_Contribution_Pct']]
bars = ax2.barh(return_contrib_sorted['Ticker'], return_contrib_sorted['Return_Contribution_Pct'],
               color=colors_contrib, edgecolor='black', linewidth=1.5, alpha=0.7)
ax2.set_xlabel('Return Contribution (%)', fontsize=11, fontweight='bold')
ax2.set_title('Asset Return Contributions\n(Equal Portfolio)', fontsize=13, fontweight='bold', pad=10)
ax2.axvline(x=0, color='black', linestyle='-', linewidth=2)
ax2.grid(True, alpha=0.3, axis='x')

for i, (bar, value) in enumerate(zip(bars, return_contrib_sorted['Return_Contribution_Pct'])):
    ax2.text(value + 0.05 if value > 0 else value - 0.05, i, f'{value:.2f}%', 
            va='center', ha='left' if value > 0 else 'right', 
            fontsize=9, fontweight='bold')

# 3. Equal Portfolio Metrics Card
ax3 = fig.add_subplot(gs[0, 2])
ax3.axis('off')

metrics_text = f"""
EQUAL-WEIGHTED PORTFOLIO
{'='*35}

Portfolio Composition:
  • Number of Assets: {n_assets}
  • Weight per Asset: {equal_weights[0]*100:.2f}%
  
Expected Performance:
  • Annual Return: {equal_portfolio_return*100:.2f}%
  • Annual Volatility: {equal_portfolio_std*100:.2f}%
  • Sharpe Ratio: {equal_portfolio_sharpe:.4f}
  
Risk Metrics:
  • Variance: {equal_portfolio_variance:.6f}
  • Risk-Free Rate: {RISK_FREE_RATE*100:.2f}%
  • Excess Return: {(equal_portfolio_return - RISK_FREE_RATE)*100:.2f}%

Diversification:
  • Perfectly Diversified (1/N)
  • Zero Concentration Risk
"""

ax3.text(0.1, 0.95, metrics_text, transform=ax3.transAxes,
        fontsize=11, verticalalignment='top', family='monospace',
        bbox=dict(boxstyle='round', facecolor='lightblue', alpha=0.3, pad=1))

# 4. Asset Returns vs Portfolio Return
ax4 = fig.add_subplot(gs[1, :])
x_pos = np.arange(len(asset_stats))

# Individual asset returns
bars1 = ax4.bar(x_pos, asset_stats['Mean_Annual']*100, 
               alpha=0.6, label='Individual Asset Returns', 
               color=colors, edgecolor='black', linewidth=1.5)

# Equal portfolio return line
ax4.axhline(y=equal_portfolio_return*100, color='red', linestyle='--', 
           linewidth=3, label=f'Equal Portfolio Return ({equal_portfolio_return*100:.2f}%)')

# Risk-free rate line
ax4.axhline(y=RISK_FREE_RATE*100, color='gray', linestyle=':', 
           linewidth=2, alpha=0.7, label=f'Risk-Free Rate ({RISK_FREE_RATE*100:.2f}%)')

ax4.set_xlabel('Assets', fontsize=12, fontweight='bold')
ax4.set_ylabel('Annualized Return (%)', fontsize=12, fontweight='bold')
ax4.set_title('Individual Asset Returns vs Equal-Weighted Portfolio Return', 
             fontsize=14, fontweight='bold', pad=15)
ax4.set_xticks(x_pos)
ax4.set_xticklabels(asset_stats['Ticker'], rotation=45, ha='right')
ax4.legend(fontsize=11, loc='upper left', framealpha=0.9)
ax4.grid(True, alpha=0.3, axis='y')
ax4.axhline(y=0, color='black', linestyle='-', linewidth=1)

# Add value labels on bars
for bar in bars1:
    height = bar.get_height()
    ax4.text(bar.get_x() + bar.get_width()/2., height,
            f'{height:.1f}%', ha='center', va='bottom', 
            fontsize=8, fontweight='bold')

plt.suptitle('Equal-Weighted Portfolio Analysis & Breakdown', 
            fontsize=16, fontweight='bold', y=0.995)
plt.tight_layout()
plt.show()

print("📊 Equal-weighted portfolio detailed analysis displayed above")
```


    
![png](output_24_0.png)
    


    📊 Equal-weighted portfolio detailed analysis displayed above


---

## **PHASE H — Portfolio Optimization (Maximum Sharpe Ratio)**

Use scipy.optimize to find the optimal portfolio weights that maximize the Sharpe ratio subject to constraints.


```py
# Define Optimization Functions

def portfolio_stats(weights, mean_returns, cov_matrix, risk_free_rate):
    """
    Calculate portfolio return, volatility, and Sharpe ratio
    """
    portfolio_return = np.dot(weights, mean_returns)
    portfolio_std = np.sqrt(np.dot(weights, np.dot(cov_matrix, weights)))
    sharpe_ratio = (portfolio_return - risk_free_rate) / portfolio_std
    return portfolio_return, portfolio_std, sharpe_ratio


def negative_sharpe(weights, mean_returns, cov_matrix, risk_free_rate):
    """
    Negative Sharpe ratio (for minimization)
    """
    return -portfolio_stats(weights, mean_returns, cov_matrix, risk_free_rate)[2]


def portfolio_variance(weights, mean_returns, cov_matrix):
    """
    Portfolio variance (for minimum variance portfolio)
    """
    return np.dot(weights, np.dot(cov_matrix, weights))


print("✅ Optimization functions defined:")
print("  1. portfolio_stats() - Calculate return, std, Sharpe")
print("  2. negative_sharpe() - Objective function for max Sharpe")
print("  3. portfolio_variance() - Objective for min variance")
```

    ✅ Optimization functions defined:
      1. portfolio_stats() - Calculate return, std, Sharpe
      2. negative_sharpe() - Objective function for max Sharpe
      3. portfolio_variance() - Objective for min variance



```py
# Run Portfolio Optimization - Maximum Sharpe Ratio

print("="*70)
print("🎯 PORTFOLIO OPTIMIZATION - MAXIMUM SHARPE RATIO")
print("="*70)

# Set up constraints and bounds
constraints = (
    {'type': 'eq', 'fun': lambda x: np.sum(x) - 1}  # Sum of weights = 1
)

# Bounds for each weight
if ALLOW_SHORTING:
    bounds = tuple((-1, 1) for _ in range(n_assets))  # Allow shorting
    print("\n⚠️ Shorting is ALLOWED (weights can be negative)")
else:
    bounds = tuple((0, 1) for _ in range(n_assets))  # Long only
    print("\n✅ Long-only portfolio (no shorting)")

# Initial guess (equal weights)
init_guess = equal_weights.copy()

print(f"\n🔧 Optimization Setup:")
print(f"  Objective: Maximize Sharpe Ratio")
print(f"  Method: SLSQP (Sequential Least Squares Programming)")
print(f"  Constraints: Sum of weights = 1")
print(f"  Bounds: {'(-1, 1)' if ALLOW_SHORTING else '(0, 1)'} per asset")
print(f"  Initial Guess: Equal weights ({init_guess[0]:.4f} each)")

# Run optimization
print("\n🚀 Running optimization...")
result = minimize(
    negative_sharpe,
    init_guess,
    args=(mean_returns_annual, cov_matrix_annual, RISK_FREE_RATE),
    method='SLSQP',
    bounds=bounds,
    constraints=constraints,
    options={'disp': False, 'maxiter': 1000}
)

# Check if optimization was successful
if result.success:
    print("✅ Optimization SUCCESSFUL!")
    optimal_weights = result.x
    
    # Calculate optimal portfolio metrics
    opt_return, opt_std, opt_sharpe = portfolio_stats(
        optimal_weights, mean_returns_annual, cov_matrix_annual, RISK_FREE_RATE
    )
    
    print(f"\n📊 Optimal Portfolio Metrics:")
    print(f"  Expected Annual Return: {opt_return*100:.2f}%")
    print(f"  Annual Volatility: {opt_std*100:.2f}%")
    print(f"  Sharpe Ratio: {opt_sharpe:.4f}")
    print(f"  Sum of Weights: {np.sum(optimal_weights):.6f} (should be ≈ 1.0)")
    
    # Check for weight constraints
    max_weight = np.max(optimal_weights)
    min_weight = np.min(optimal_weights)
    print(f"\n  Max Weight: {max_weight*100:.2f}%")
    print(f"  Min Weight: {min_weight*100:.2f}%")
    
    if max_weight > 0.7:
        print(f"  ⚠️ WARNING: High concentration detected (>70% in single asset)")
    
else:
    print(f"❌ Optimization FAILED!")
    print(f"  Message: {result.message}")
    raise Exception("Optimization did not converge")
```

    ======================================================================
    🎯 PORTFOLIO OPTIMIZATION - MAXIMUM SHARPE RATIO
    ======================================================================
    
    ✅ Long-only portfolio (no shorting)
    
    🔧 Optimization Setup:
      Objective: Maximize Sharpe Ratio
      Method: SLSQP (Sequential Least Squares Programming)
      Constraints: Sum of weights = 1
      Bounds: (0, 1) per asset
      Initial Guess: Equal weights (0.1250 each)
    
    🚀 Running optimization...
    ✅ Optimization SUCCESSFUL!
    
    📊 Optimal Portfolio Metrics:
      Expected Annual Return: 42.58%
      Annual Volatility: 26.19%
      Sharpe Ratio: 1.3775
      Sum of Weights: 1.000000 (should be ≈ 1.0)
    
      Max Weight: 34.62%
      Min Weight: 0.00%


---

## **PHASE I — Optimized Portfolio Analysis & Risk Attribution**

Analyze the optimized portfolio weights, compare with equal weights, and compute risk contributions.


```py
# Compare Equal vs Optimal Portfolios

print("="*70)
print("📊 PORTFOLIO COMPARISON: Equal vs Optimal")
print("="*70)

# Calculate marginal contribution to risk for optimal portfolio
# Marginal Contribution = (Cov * weights) / portfolio_std
cov_times_weights = np.dot(cov_matrix_annual, optimal_weights)
marginal_contribution = cov_times_weights / opt_std

# Percent risk contribution = (weight * marginal_contribution) / portfolio_std
percent_risk_contribution = (optimal_weights * marginal_contribution) / opt_std

# Create comprehensive comparison DataFrame
comparison_df = pd.DataFrame({
    'Ticker': daily_returns.columns,
    'Equal_Weight': equal_weights * 100,
    'Optimal_Weight': optimal_weights * 100,
    'Weight_Difference': (optimal_weights - equal_weights) * 100,
    'Return_Contribution_Opt': (optimal_weights * mean_returns_annual) * 100,
    'Marginal_Risk': marginal_contribution,
    'Risk_Contribution_Pct': percent_risk_contribution * 100
})

# Sort by optimal weight
comparison_df = comparison_df.sort_values('Optimal_Weight', ascending=False).reset_index(drop=True)

print("\n📋 Detailed Comparison Table:")
print(comparison_df.to_string(index=False))

# Summary statistics
print(f"\n📊 Summary:")
print(f"  Risk Contributions Sum: {comparison_df['Risk_Contribution_Pct'].sum():.2f}% (should be ≈ 100%)")

# Portfolio metrics comparison
metrics_comparison = pd.DataFrame({
    'Metric': ['Annual Return (%)', 'Annual Volatility (%)', 'Sharpe Ratio'],
    'Equal Portfolio': [
        equal_portfolio_return * 100,
        equal_portfolio_std * 100,
        equal_portfolio_sharpe
    ],
    'Optimal Portfolio': [
        opt_return * 100,
        opt_std * 100,
        opt_sharpe
    ],
    'Improvement': [
        (opt_return - equal_portfolio_return) * 100,
        (opt_std - equal_portfolio_std) * 100,
        opt_sharpe - equal_portfolio_sharpe
    ]
})

print("\n📈 Performance Comparison:")
print(metrics_comparison.to_string(index=False))
```

    ======================================================================
    📊 PORTFOLIO COMPARISON: Equal vs Optimal
    ======================================================================
    
    📋 Detailed Comparison Table:
           Ticker  Equal_Weight  Optimal_Weight  Weight_Difference  Return_Contribution_Opt  Marginal_Risk  Risk_Contribution_Pct
           M&M.NS          12.5    3.462227e+01          22.122273             1.446858e+01       0.256105           3.385496e+01
    BHARTIARTL.NS          12.5    2.291314e+01          10.413142             6.951107e+00       0.173063           1.514041e+01
          VEDL.NS          12.5    1.884182e+01           6.341824             8.930920e+00       0.297135           2.137600e+01
    ADANIPOWER.NS          12.5    1.777155e+01           5.271545             1.051791e+01       0.382370           2.594528e+01
          NTPC.NS          12.5    5.851216e+00          -6.648784             1.709021e+00       0.164872           3.683345e+00
          SBIN.NS          12.5    4.972092e-15         -12.500000             1.204334e-15       0.189941           3.605837e-15
     TATASTEEL.NS          12.5    2.363752e-15         -12.500000             7.587106e-16       0.222481           2.007908e-15
    ADANIPORTS.NS          12.5    0.000000e+00         -12.500000             0.000000e+00       0.236156           0.000000e+00
    
    📊 Summary:
      Risk Contributions Sum: 100.00% (should be ≈ 100%)
    
    📈 Performance Comparison:
                   Metric  Equal Portfolio  Optimal Portfolio  Improvement
        Annual Return (%)        37.204624          42.577530     5.372906
    Annual Volatility (%)        25.758260          26.190925     0.432665
             Sharpe Ratio         1.192030           1.377482     0.185452



```py
# Visualization: Equal vs Optimal Weights Comparison

fig = plt.figure(figsize=(18, 12))
gs = fig.add_gridspec(3, 2, hspace=0.35, wspace=0.3)

# 1. Side-by-side bar chart: Equal vs Optimal Weights
ax1 = fig.add_subplot(gs[0, :])
x = np.arange(len(comparison_df))
width = 0.35

bars1 = ax1.bar(x - width/2, comparison_df['Equal_Weight'], width, label='Equal Weight', 
                alpha=0.8, edgecolor='black', linewidth=1.5, color='steelblue')
bars2 = ax1.bar(x + width/2, comparison_df['Optimal_Weight'], width, label='Optimal Weight',
                alpha=0.8, edgecolor='black', linewidth=1.5, color='coral')

ax1.set_title('Portfolio Weights Comparison: Equal vs Optimal', fontsize=15, fontweight='bold', pad=15)
ax1.set_xlabel('Assets', fontsize=12, fontweight='bold')
ax1.set_ylabel('Weight (%)', fontsize=12, fontweight='bold')
ax1.set_xticks(x)
ax1.set_xticklabels(comparison_df['Ticker'], rotation=45, ha='right')
ax1.legend(fontsize=11, loc='upper right')
ax1.grid(True, alpha=0.3, axis='y')
ax1.axhline(y=0, color='black', linestyle='-', linewidth=1)

# 2. Pie Chart: Optimal Weights
ax2 = fig.add_subplot(gs[1, 0])
colors_opt = plt.cm.Spectral(np.linspace(0.2, 0.9, len(comparison_df)))
# Filter out near-zero weights for cleaner pie chart
significant_weights = comparison_df[comparison_df['Optimal_Weight'] > 0.5]
wedges, texts, autotexts = ax2.pie(significant_weights['Optimal_Weight'], 
                                     labels=significant_weights['Ticker'],
                                     autopct='%1.1f%%', startangle=90, colors=colors_opt,
                                     textprops={'fontsize': 10, 'fontweight': 'bold'})
ax2.set_title('Optimal Portfolio Allocation', fontsize=13, fontweight='bold', pad=15)

# 3. Risk Contribution Breakdown
ax3 = fig.add_subplot(gs[1, 1])
bars_risk = ax3.barh(comparison_df['Ticker'], comparison_df['Risk_Contribution_Pct'],
                     color=colors_opt, edgecolor='black', linewidth=1.5, alpha=0.8)
ax3.set_title('Percent Risk Contribution (Optimal Portfolio)', fontsize=13, fontweight='bold', pad=15)
ax3.set_xlabel('Risk Contribution (%)', fontsize=11, fontweight='bold')
ax3.grid(True, alpha=0.3, axis='x')

for i, (bar, value) in enumerate(zip(bars_risk, comparison_df['Risk_Contribution_Pct'])):
    ax3.text(value + 0.5, i, f'{value:.1f}%', va='center', fontsize=9, fontweight='bold')

# 4. Weight Differences (Change from Equal to Optimal)
ax4 = fig.add_subplot(gs[2, :])
colors_diff = ['green' if x > 0 else 'red' for x in comparison_df['Weight_Difference']]
bars_diff = ax4.bar(comparison_df['Ticker'], comparison_df['Weight_Difference'],
                    color=colors_diff, edgecolor='black', linewidth=1.5, alpha=0.7)
ax4.set_title('Weight Change: Optimal - Equal (Positive = Overweight, Negative = Underweight)', 
              fontsize=13, fontweight='bold', pad=15)
ax4.set_xlabel('Assets', fontsize=11, fontweight='bold')
ax4.set_ylabel('Weight Difference (%)', fontsize=11, fontweight='bold')
ax4.axhline(y=0, color='black', linestyle='-', linewidth=2)
ax4.grid(True, alpha=0.3, axis='y')
plt.setp(ax4.xaxis.get_majorticklabels(), rotation=45, ha='right')

# Add value labels
for bar in bars_diff:
    height = bar.get_height()
    ax4.text(bar.get_x() + bar.get_width()/2., height,
             f'{height:+.1f}%', ha='center', va='bottom' if height > 0 else 'top',
             fontsize=9, fontweight='bold')

plt.show()
print("📊 Portfolio comparison visualizations displayed above")
```


    
![png](output_30_0.png)
    


    📊 Portfolio comparison visualizations displayed above



```r
# Additional Visualization: Optimization Convergence & Weight Sensitivity Analysis

fig = plt.figure(figsize=(18, 12))
gs = fig.add_gridspec(3, 2, hspace=0.35, wspace=0.3)

# 1. Weight Allocation Radar Chart
ax1 = fig.add_subplot(gs[0, :], projection='polar')

# Prepare data
angles = np.linspace(0, 2 * np.pi, n_assets, endpoint=False).tolist()
angles += angles[:1]  # Complete the circle

equal_weights_plot = (equal_weights * 100).tolist()
equal_weights_plot += equal_weights_plot[:1]

optimal_weights_plot = (optimal_weights * 100).tolist()
optimal_weights_plot += optimal_weights_plot[:1]

# Plot
ax1.plot(angles, equal_weights_plot, 'o-', linewidth=2, label='Equal Weights', color='steelblue')
ax1.fill(angles, equal_weights_plot, alpha=0.25, color='steelblue')

ax1.plot(angles, optimal_weights_plot, 'o-', linewidth=2, label='Optimal Weights', color='coral')
ax1.fill(angles, optimal_weights_plot, alpha=0.25, color='coral')

# Labels
ax1.set_xticks(angles[:-1])
ax1.set_xticklabels(daily_returns.columns, fontsize=10, fontweight='bold')
ax1.set_ylim(0, max(max(equal_weights_plot), max(optimal_weights_plot)) * 1.2)
ax1.set_ylabel('Weight (%)', fontsize=11, fontweight='bold')
ax1.set_title('Portfolio Weight Allocation - Radar Chart\n(Equal vs Optimal)', 
             fontsize=14, fontweight='bold', pad=20)
ax1.legend(loc='upper right', bbox_to_anchor=(1.3, 1.1), fontsize=11)
ax1.grid(True, alpha=0.3)

# 2. Risk-Return Tradeoff for Each Asset
ax2 = fig.add_subplot(gs[1, 0])

returns_annual = mean_returns_annual * 100
vols_annual = (daily_returns.std() * np.sqrt(ANNUAL_TRADING_DAYS)) * 100

# Size by optimal weight
sizes = optimal_weights * 3000

scatter = ax2.scatter(vols_annual, returns_annual, s=sizes, alpha=0.6, 
                     c=optimal_weights, cmap='RdYlGn', edgecolors='black', linewidths=2)

for i, ticker in enumerate(daily_returns.columns):
    ax2.annotate(f'{ticker}\n({optimal_weights[i]*100:.1f}%)', 
                (vols_annual.iloc[i], returns_annual.iloc[i]),
                fontsize=9, fontweight='bold', ha='center', va='bottom',
                bbox=dict(boxstyle='round,pad=0.3', facecolor='yellow', alpha=0.3))

ax2.set_xlabel('Annualized Volatility (%)', fontsize=11, fontweight='bold')
ax2.set_ylabel('Annualized Return (%)', fontsize=11, fontweight='bold')
ax2.set_title('Asset Risk-Return Profile\n(Bubble size = Optimal Weight)', 
             fontsize=12, fontweight='bold', pad=10)
ax2.grid(True, alpha=0.3)

# Add portfolio points
ax2.scatter(equal_portfolio_std*100, equal_portfolio_return*100, 
           marker='D', s=400, color='blue', edgecolors='black', 
           linewidths=2, label='Equal Portfolio', zorder=5)
ax2.scatter(opt_std*100, opt_return*100, 
           marker='*', s=600, color='gold', edgecolors='black', 
           linewidths=2, label='Optimal Portfolio', zorder=5)
ax2.legend(fontsize=10, loc='upper left')

# 3. Weight Magnitude Comparison
ax3 = fig.add_subplot(gs[1, 1])

comparison_sorted = comparison_df.sort_values('Optimal_Weight', ascending=False)
x_pos = np.arange(len(comparison_sorted))

bars = ax3.bar(x_pos, comparison_sorted['Optimal_Weight'], 
              color=plt.cm.RdYlGn(comparison_sorted['Optimal_Weight']/comparison_sorted['Optimal_Weight'].max()),
              edgecolor='black', linewidth=1.5, alpha=0.8)

ax3.axhline(y=equal_weights[0]*100, color='blue', linestyle='--', 
           linewidth=2, label=f'Equal Weight ({equal_weights[0]*100:.2f}%)')

ax3.set_xlabel('Assets', fontsize=11, fontweight='bold')
ax3.set_ylabel('Optimal Weight (%)', fontsize=11, fontweight='bold')
ax3.set_title('Optimal Portfolio - Weight Magnitude\n(Sorted Descending)', 
             fontsize=12, fontweight='bold', pad=10)
ax3.set_xticks(x_pos)
ax3.set_xticklabels(comparison_sorted['Ticker'], rotation=45, ha='right')
ax3.legend(fontsize=10)
ax3.grid(True, alpha=0.3, axis='y')

# Add value labels
for i, (bar, value) in enumerate(zip(bars, comparison_sorted['Optimal_Weight'])):
    ax3.text(bar.get_x() + bar.get_width()/2., value + 0.5,
            f'{value:.1f}%', ha='center', va='bottom', 
            fontsize=9, fontweight='bold')

# 4. Sector Diversification (if applicable)
ax4 = fig.add_subplot(gs[2, 0])

# Aggregate by sector
sector_weights = {}
for ticker, weight in zip(daily_returns.columns, optimal_weights):
    sector = SECTOR_MAPPING[ticker]
    sector_weights[sector] = sector_weights.get(sector, 0) + weight * 100

sectors = list(sector_weights.keys())
weights = list(sector_weights.values())

colors_sector = plt.cm.Paired(np.linspace(0, 1, len(sectors)))
wedges, texts, autotexts = ax4.pie(weights, labels=sectors, autopct='%1.1f%%',
                                    startangle=90, colors=colors_sector,
                                    textprops={'fontsize': 10, 'fontweight': 'bold'})

ax4.set_title('Optimal Portfolio\nSector Diversification', fontsize=12, fontweight='bold', pad=10)

# 5. Sharpe Ratio Comparison
ax5 = fig.add_subplot(gs[2, 1])

portfolio_comparison = pd.DataFrame({
    'Portfolio': ['Individual Assets (Avg)', 'Equal Weighted', 'Optimal (Max Sharpe)'],
    'Sharpe Ratio': [asset_stats['Sharpe_Ratio'].mean(), equal_portfolio_sharpe, opt_sharpe]
})

colors_sharpe = ['gray', 'steelblue', 'gold']
bars = ax5.bar(portfolio_comparison['Portfolio'], portfolio_comparison['Sharpe Ratio'],
              color=colors_sharpe, edgecolor='black', linewidth=2, alpha=0.8)

ax5.set_ylabel('Sharpe Ratio', fontsize=11, fontweight='bold')
ax5.set_title('Sharpe Ratio Comparison\n(Higher is Better)', 
             fontsize=12, fontweight='bold', pad=10)
ax5.set_xticklabels(portfolio_comparison['Portfolio'], rotation=15, ha='right')
ax5.grid(True, alpha=0.3, axis='y')
ax5.axhline(y=0, color='black', linestyle='-', linewidth=1)

# Add value labels
for bar in bars:
    height = bar.get_height()
    ax5.text(bar.get_x() + bar.get_width()/2., height + 0.02,
            f'{height:.4f}', ha='center', va='bottom', 
            fontsize=11, fontweight='bold')

plt.suptitle('Optimal Portfolio - Advanced Analysis & Visualizations', 
            fontsize=16, fontweight='bold', y=0.995)
plt.tight_layout()
plt.show()

print("📊 Advanced optimization analysis visualizations displayed above")
```


    
![png](output_31_0.png)
    


    📊 Advanced optimization analysis visualizations displayed above


---

## **PHASE J — Efficient Frontier & Monte Carlo Simulation**

Generate the efficient frontier curve and perform Monte Carlo simulation with thousands of random portfolios to visualize the risk-return space.


```py
# Generate Efficient Frontier

print("="*70)
print("📈 EFFICIENT FRONTIER CALCULATION")
print("="*70)

# Define target returns range
min_return = mean_returns_annual.min()
max_return = mean_returns_annual.max()
target_returns = np.linspace(min_return, max_return, 50)

efficient_portfolios = []

print(f"\n🎯 Generating efficient frontier with {len(target_returns)} points...")
print(f"  Return range: {min_return*100:.2f}% to {max_return*100:.2f}%")

for target_ret in target_returns:
    # Constraints: sum of weights = 1 AND portfolio return = target
    constraints = (
        {'type': 'eq', 'fun': lambda x: np.sum(x) - 1},
        {'type': 'eq', 'fun': lambda x: np.dot(x, mean_returns_annual) - target_ret}
    )
    
    # Minimize variance
    result = minimize(
        portfolio_variance,
        init_guess,
        args=(mean_returns_annual, cov_matrix_annual),
        method='SLSQP',
        bounds=bounds,
        constraints=constraints,
        options={'disp': False}
    )
    
    if result.success:
        weights = result.x
        ret, std, sharpe = portfolio_stats(weights, mean_returns_annual, cov_matrix_annual, RISK_FREE_RATE)
        efficient_portfolios.append({
            'Return': ret,
            'Volatility': std,
            'Sharpe': sharpe,
            'Weights': weights
        })

efficient_frontier_df = pd.DataFrame(efficient_portfolios)

# Find minimum variance portfolio
min_var_idx = efficient_frontier_df['Volatility'].idxmin()
min_var_portfolio = efficient_frontier_df.loc[min_var_idx]

print(f"\n✅ Efficient frontier generated with {len(efficient_frontier_df)} portfolios")
print(f"\n📉 Minimum Variance Portfolio:")
print(f"  Return: {min_var_portfolio['Return']*100:.2f}%")
print(f"  Volatility: {min_var_portfolio['Volatility']*100:.2f}%")
print(f"  Sharpe: {min_var_portfolio['Sharpe']:.4f}")
```

    ======================================================================
    📈 EFFICIENT FRONTIER CALCULATION
    ======================================================================
    
    🎯 Generating efficient frontier with 50 points...
      Return range: 24.22% to 59.18%
    
    ✅ Efficient frontier generated with 50 portfolios
    
    📉 Minimum Variance Portfolio:
      Return: 31.36%
      Volatility: 22.05%
      Sharpe: 1.1271
    
    ✅ Efficient frontier generated with 50 portfolios
    
    📉 Minimum Variance Portfolio:
      Return: 31.36%
      Volatility: 22.05%
      Sharpe: 1.1271



```py
# Monte Carlo Simulation - Generate Random Portfolios

print("="*70)
print("🎲 MONTE CARLO SIMULATION")
print("="*70)

n_portfolios = 10000
print(f"\n🔢 Generating {n_portfolios:,} random portfolios...")

np.random.seed(42)  # For reproducibility
mc_results = []

for i in range(n_portfolios):
    # Generate random weights
    weights = np.random.random(n_assets)
    weights /= np.sum(weights)  # Normalize to sum to 1
    
    # Calculate portfolio metrics
    ret, std, sharpe = portfolio_stats(weights, mean_returns_annual, cov_matrix_annual, RISK_FREE_RATE)
    
    mc_results.append({
        'Return': ret,
        'Volatility': std,
        'Sharpe': sharpe
    })

mc_df = pd.DataFrame(mc_results)

print(f"✅ Monte Carlo simulation complete")
print(f"\n📊 Random Portfolio Statistics:")
print(f"  Returns: {mc_df['Return'].min()*100:.2f}% to {mc_df['Return'].max()*100:.2f}%")
print(f"  Volatility: {mc_df['Volatility'].min()*100:.2f}% to {mc_df['Volatility'].max()*100:.2f}%")
print(f"  Sharpe: {mc_df['Sharpe'].min():.4f} to {mc_df['Sharpe'].max():.4f}")
print(f"\n📈 Optimal Portfolio Sharpe: {opt_sharpe:.4f}")
print(f"  Percentile Rank: {stats.percentileofscore(mc_df['Sharpe'], opt_sharpe):.1f}%")
```

    ======================================================================
    🎲 MONTE CARLO SIMULATION
    ======================================================================
    
    🔢 Generating 10,000 random portfolios...


    ✅ Monte Carlo simulation complete
    
    📊 Random Portfolio Statistics:
      Returns: 30.07% to 47.12%
      Volatility: 22.41% to 34.57%
      Sharpe: 0.8842 to 1.3416
    
    📈 Optimal Portfolio Sharpe: 1.3775
      Percentile Rank: 100.0%



```py
# Visualization: Efficient Frontier & Monte Carlo Cloud

fig, ax = plt.subplots(figsize=(16, 10))

# Plot Monte Carlo random portfolios (colored by Sharpe ratio)
scatter = ax.scatter(mc_df['Volatility']*100, mc_df['Return']*100, 
                    c=mc_df['Sharpe'], cmap='viridis', alpha=0.5, s=10, label='Random Portfolios')

# Plot efficient frontier
ax.plot(efficient_frontier_df['Volatility']*100, efficient_frontier_df['Return']*100,
        'r-', linewidth=3, label='Efficient Frontier')

# Mark special portfolios
# 1. Optimal (Max Sharpe)
ax.scatter(opt_std*100, opt_return*100, marker='*', color='gold', s=800, 
          edgecolors='black', linewidths=2, label=f'Max Sharpe (Optimal)', zorder=5)

# 2. Minimum Variance
ax.scatter(min_var_portfolio['Volatility']*100, min_var_portfolio['Return']*100, 
          marker='X', color='cyan', s=500, edgecolors='black', linewidths=2, 
          label='Min Variance', zorder=5)

# 3. Equal Weighted
ax.scatter(equal_portfolio_std*100, equal_portfolio_return*100, 
          marker='D', color='orange', s=400, edgecolors='black', linewidths=2, 
          label='Equal Weighted', zorder=5)

# Individual assets
for ticker in daily_returns.columns:
    idx = list(daily_returns.columns).index(ticker)
    ret = mean_returns_annual.iloc[idx]
    vol = daily_returns[ticker].std() * np.sqrt(ANNUAL_TRADING_DAYS)
    ax.scatter(vol*100, ret*100, marker='o', s=150, alpha=0.7, edgecolors='black', linewidths=1.5)
    ax.annotate(ticker, (vol*100, ret*100), fontsize=8, fontweight='bold', 
               xytext=(5, 5), textcoords='offset points')

# Risk-free rate line
ax.axhline(y=RISK_FREE_RATE*100, color='gray', linestyle='--', linewidth=2, alpha=0.7, label=f'Risk-Free Rate ({RISK_FREE_RATE*100:.1f}%)')

# Colorbar for Sharpe ratio
cbar = plt.colorbar(scatter, ax=ax)
cbar.set_label('Sharpe Ratio', fontsize=12, fontweight='bold')

ax.set_title(f'Efficient Frontier & Monte Carlo Simulation ({n_portfolios:,} Random Portfolios)', 
            fontsize=16, fontweight='bold', pad=20)
ax.set_xlabel('Annualized Volatility (%)', fontsize=13, fontweight='bold')
ax.set_ylabel('Annualized Return (%)', fontsize=13, fontweight='bold')
ax.legend(loc='upper left', fontsize=11, framealpha=0.95)
ax.grid(True, alpha=0.3, linestyle='--')

plt.tight_layout()
plt.show()

print("📊 Efficient frontier and Monte Carlo visualization displayed above")
```


    
![png](output_35_0.png)
    


    📊 Efficient frontier and Monte Carlo visualization displayed above



```r
# Additional Visualization: Efficient Frontier with Multiple Portfolios

fig, (ax1, ax2) = plt.subplots(1, 2, figsize=(20, 9))

# Left plot: Detailed Efficient Frontier with Capital Market Line
# Plot Monte Carlo cloud
scatter1 = ax1.scatter(mc_df['Volatility']*100, mc_df['Return']*100, 
                      c=mc_df['Sharpe'], cmap='viridis', alpha=0.3, s=15,
                      label='Random Portfolios')

# Plot efficient frontier
ax1.plot(efficient_frontier_df['Volatility']*100, efficient_frontier_df['Return']*100,
        'r-', linewidth=4, label='Efficient Frontier', zorder=3)

# Capital Market Line (CML) - from risk-free rate through max Sharpe portfolio
cml_x = np.linspace(0, mc_df['Volatility'].max()*100, 100)
cml_slope = (opt_return - RISK_FREE_RATE) / opt_std
cml_y = RISK_FREE_RATE*100 + cml_slope * (cml_x/100) * 100
ax1.plot(cml_x, cml_y, 'g--', linewidth=3, label='Capital Market Line (CML)', 
        alpha=0.8, zorder=4)

# Mark special portfolios
ax1.scatter(opt_std*100, opt_return*100, marker='*', color='gold', s=1000, 
          edgecolors='black', linewidths=3, label=f'Max Sharpe\n(σ={opt_std*100:.2f}%, μ={opt_return*100:.2f}%)', 
          zorder=5)

ax1.scatter(min_var_portfolio['Volatility']*100, min_var_portfolio['Return']*100, 
          marker='X', color='cyan', s=600, edgecolors='black', linewidths=3, 
          label=f'Min Variance\n(σ={min_var_portfolio["Volatility"]*100:.2f}%)', zorder=5)

ax1.scatter(equal_portfolio_std*100, equal_portfolio_return*100, 
          marker='D', color='orange', s=500, edgecolors='black', linewidths=3, 
          label=f'Equal Weight\n(σ={equal_portfolio_std*100:.2f}%, μ={equal_portfolio_return*100:.2f}%)', 
          zorder=5)

# Mark individual assets
for i, ticker in enumerate(daily_returns.columns):
    ret = mean_returns_annual.iloc[i]
    vol = daily_returns.iloc[:, i].std() * np.sqrt(ANNUAL_TRADING_DAYS)
    ax1.scatter(vol*100, ret*100, marker='o', s=200, alpha=0.8, 
               edgecolors='black', linewidths=2, zorder=4)
    ax1.annotate(ticker, (vol*100, ret*100), fontsize=8, fontweight='bold',
               xytext=(5, 5), textcoords='offset points',
               bbox=dict(boxstyle='round,pad=0.3', facecolor='white', alpha=0.7))

# Risk-free rate
ax1.scatter(0, RISK_FREE_RATE*100, marker='s', color='red', s=300, 
           edgecolors='black', linewidths=2, label=f'Risk-Free Asset\n(Rf={RISK_FREE_RATE*100:.1f}%)', 
           zorder=5)

# Colorbar
cbar1 = plt.colorbar(scatter1, ax=ax1)
cbar1.set_label('Sharpe Ratio', fontsize=12, fontweight='bold')

ax1.set_xlabel('Annualized Volatility (Risk) - %', fontsize=13, fontweight='bold')
ax1.set_ylabel('Annualized Return - %', fontsize=13, fontweight='bold')
ax1.set_title(f'Efficient Frontier with Capital Market Line\n({n_portfolios:,} Random Portfolios)', 
            fontsize=14, fontweight='bold', pad=15)
ax1.legend(loc='upper left', fontsize=9, framealpha=0.95)
ax1.grid(True, alpha=0.3, linestyle='--')

# Right plot: Sharpe Ratio along the Efficient Frontier
ax2.plot(efficient_frontier_df['Volatility']*100, efficient_frontier_df['Sharpe'],
        'b-', linewidth=3, marker='o', markersize=6, alpha=0.8, label='Sharpe Ratio')

# Mark max Sharpe point
max_sharpe_idx = efficient_frontier_df['Sharpe'].idxmax()
ax2.scatter(efficient_frontier_df.loc[max_sharpe_idx, 'Volatility']*100, 
          efficient_frontier_df.loc[max_sharpe_idx, 'Sharpe'],
          marker='*', color='gold', s=800, edgecolors='black', linewidths=3,
          label='Maximum Sharpe Ratio', zorder=5)

# Equal portfolio Sharpe
ax2.scatter(equal_portfolio_std*100, equal_portfolio_sharpe,
          marker='D', color='orange', s=400, edgecolors='black', linewidths=2,
          label='Equal Portfolio Sharpe', zorder=5)

# Horizontal line at 0
ax2.axhline(y=0, color='red', linestyle='--', linewidth=2, alpha=0.7, label='Zero Sharpe')

ax2.set_xlabel('Annualized Volatility (Risk) - %', fontsize=13, fontweight='bold')
ax2.set_ylabel('Sharpe Ratio', fontsize=13, fontweight='bold')
ax2.set_title('Sharpe Ratio along the Efficient Frontier\n(Risk-Adjusted Performance)', 
            fontsize=14, fontweight='bold', pad=15)
ax2.legend(loc='best', fontsize=10, framealpha=0.95)
ax2.grid(True, alpha=0.3, linestyle='--')

# Add annotations
ax2.annotate(f'Max Sharpe: {efficient_frontier_df["Sharpe"].max():.4f}',
            xy=(efficient_frontier_df.loc[max_sharpe_idx, 'Volatility']*100,
                efficient_frontier_df.loc[max_sharpe_idx, 'Sharpe']),
            xytext=(20, 20), textcoords='offset points',
            fontsize=11, fontweight='bold',
            bbox=dict(boxstyle='round,pad=0.5', facecolor='yellow', alpha=0.8),
            arrowprops=dict(arrowstyle='->', connectionstyle='arc3,rad=0.3', lw=2))

plt.suptitle('Comprehensive Efficient Frontier Analysis', 
            fontsize=16, fontweight='bold', y=0.98)
plt.tight_layout()
plt.show()

print("📊 Enhanced efficient frontier visualizations with CML displayed above")
```


    
![png](output_36_0.png)
    


    📊 Enhanced efficient frontier visualizations with CML displayed above


---

## **PHASE K — Backtest & Performance Analysis**

Backtest the portfolios using historical data, calculate cumulative returns, drawdowns, and comprehensive performance metrics.


```jl
# Backtest: Calculate Portfolio Returns Over Time

print("="*70)
print("📊 BACKTESTING PORTFOLIO PERFORMANCE")
print("="*70)

# Calculate daily portfolio returns
equal_daily_returns = (daily_returns * equal_weights).sum(axis=1)
optimal_daily_returns = (daily_returns * optimal_weights).sum(axis=1)

# Calculate cumulative returns
equal_cumulative = (1 + equal_daily_returns).cumprod()
optimal_cumulative = (1 + optimal_daily_returns).cumprod()

# Calculate cumulative returns for each individual asset
individual_cumulative = {}
for ticker in daily_returns.columns:
    individual_cumulative[ticker] = (1 + daily_returns[ticker]).cumprod()

print(f"\n✅ Backtest period: {daily_returns.index[0].date()} to {daily_returns.index[-1].date()}")
print(f"📈 Trading days: {len(daily_returns)}")

# Calculate ending values (starting with 100)
equal_ending = equal_cumulative.iloc[-1] * 100
optimal_ending = optimal_cumulative.iloc[-1] * 100

print(f"\n💰 Portfolio Values (Starting Capital = ₹100):")
print(f"  Equal Portfolio: ₹{equal_ending:.2f}")
print(f"  Optimal Portfolio: ₹{optimal_ending:.2f}")
print(f"  Difference: ₹{optimal_ending - equal_ending:+.2f}")
```

    ======================================================================
    📊 BACKTESTING PORTFOLIO PERFORMANCE
    ======================================================================
    
    ✅ Backtest period: 2020-01-02 to 2024-12-30
    📈 Trading days: 1236
    
    💰 Portfolio Values (Starting Capital = ₹100):
      Equal Portfolio: ₹525.44
      Optimal Portfolio: ₹680.61
      Difference: ₹+155.17



```py
# Calculate Comprehensive Performance Metrics

def calculate_performance_metrics(returns_series, annual_trading_days=252, risk_free_rate=0.065):
    """
    Calculate comprehensive performance metrics for a returns series
    """
    # Annualized return
    total_days = len(returns_series)
    total_return = (1 + returns_series).prod() - 1
    annualized_return = (1 + total_return) ** (annual_trading_days / total_days) - 1
    
    # Annualized volatility
    annualized_vol = returns_series.std() * np.sqrt(annual_trading_days)
    
    # Sharpe Ratio
    sharpe = (annualized_return - risk_free_rate) / annualized_vol
    
    # Sortino Ratio (downside deviation)
    negative_returns = returns_series[returns_series < 0]
    downside_vol = negative_returns.std() * np.sqrt(annual_trading_days)
    sortino = (annualized_return - risk_free_rate) / downside_vol if downside_vol > 0 else np.nan
    
    # Maximum Drawdown
    cumulative = (1 + returns_series).cumprod()
    running_max = cumulative.expanding().max()
    drawdown = (cumulative - running_max) / running_max
    max_drawdown = drawdown.min()
    
    # Calmar Ratio (Return / Max Drawdown)
    calmar = annualized_return / abs(max_drawdown) if max_drawdown != 0 else np.nan
    
    return {
        'Annualized Return': annualized_return,
        'Annualized Volatility': annualized_vol,
        'Sharpe Ratio': sharpe,
        'Sortino Ratio': sortino,
        'Max Drawdown': max_drawdown,
        'Calmar Ratio': calmar,
        'Total Return': total_return
    }

# Calculate metrics for both portfolios
equal_metrics = calculate_performance_metrics(equal_daily_returns, ANNUAL_TRADING_DAYS, RISK_FREE_RATE)
optimal_metrics = calculate_performance_metrics(optimal_daily_returns, ANNUAL_TRADING_DAYS, RISK_FREE_RATE)

# Create performance comparison DataFrame
performance_df = pd.DataFrame({
    'Metric': list(equal_metrics.keys()),
    'Equal Portfolio': list(equal_metrics.values()),
    'Optimal Portfolio': list(optimal_metrics.values())
})

# Calculate improvement
performance_df['Improvement'] = performance_df['Optimal Portfolio'] - performance_df['Equal Portfolio']

# Format percentages
percentage_metrics = ['Annualized Return', 'Annualized Volatility', 'Max Drawdown', 'Total Return']
for metric in percentage_metrics:
    mask = performance_df['Metric'] == metric
    performance_df.loc[mask, 'Equal Portfolio'] = performance_df.loc[mask, 'Equal Portfolio'] * 100
    performance_df.loc[mask, 'Optimal Portfolio'] = performance_df.loc[mask, 'Optimal Portfolio'] * 100
    performance_df.loc[mask, 'Improvement'] = performance_df.loc[mask, 'Improvement'] * 100

print("\n" + "="*70)
print("📊 COMPREHENSIVE PERFORMANCE METRICS")
print("="*70)
print(performance_df.to_string(index=False))
```

    
    ======================================================================
    📊 COMPREHENSIVE PERFORMANCE METRICS
    ======================================================================
                   Metric  Equal Portfolio  Optimal Portfolio  Improvement
        Annualized Return        40.250188          47.847614     7.597426
    Annualized Volatility        25.758260          26.190925     0.432665
             Sharpe Ratio         1.310267           1.578700     0.268433
            Sortino Ratio         1.543072           2.047565     0.504492
             Max Drawdown       -45.305653         -47.116067    -1.810415
             Calmar Ratio         0.888414           1.015526     0.127112
             Total Return       425.444016         580.610756   155.166740



```r
# Visualization: Cumulative Returns & Drawdown Analysis

fig = plt.figure(figsize=(18, 14))
gs = fig.add_gridspec(4, 1, hspace=0.3)

# 1. Cumulative Returns Over Time
ax1 = fig.add_subplot(gs[0:2, 0])

ax1.plot(equal_cumulative.index, equal_cumulative * 100, 
        label='Equal Portfolio', linewidth=2.5, color='steelblue', alpha=0.9)
ax1.plot(optimal_cumulative.index, optimal_cumulative * 100, 
        label='Optimal Portfolio', linewidth=2.5, color='coral', alpha=0.9)

# Plot top 3 individual assets for reference
top_performers = total_returns.nlargest(3)
for ticker in top_performers.index:
    ax1.plot(individual_cumulative[ticker].index, individual_cumulative[ticker] * 100,
            label=f'{ticker} (Individual)', linewidth=1.5, alpha=0.6, linestyle='--')

ax1.set_title('Cumulative Portfolio Returns (Starting Capital = ₹100)', 
             fontsize=15, fontweight='bold', pad=15)
ax1.set_ylabel('Portfolio Value (₹)', fontsize=12, fontweight='bold')
ax1.legend(loc='upper left', fontsize=10, framealpha=0.9)
ax1.grid(True, alpha=0.3, linestyle='--')
ax1.axhline(y=100, color='black', linestyle='--', linewidth=1, alpha=0.5, label='Starting Value')

# 2. Drawdown Analysis - Equal Portfolio
ax2 = fig.add_subplot(gs[2, 0])

equal_cumulative_full = (1 + equal_daily_returns).cumprod()
equal_running_max = equal_cumulative_full.expanding().max()
equal_drawdown = (equal_cumulative_full - equal_running_max) / equal_running_max

ax2.fill_between(equal_drawdown.index, equal_drawdown * 100, 0, 
                 color='red', alpha=0.4, label='Drawdown')
ax2.plot(equal_drawdown.index, equal_drawdown * 100, 
        color='darkred', linewidth=2, label='Drawdown')
ax2.set_title('Equal Portfolio - Drawdown Analysis', fontsize=13, fontweight='bold', pad=10)
ax2.set_ylabel('Drawdown (%)', fontsize=11, fontweight='bold')
ax2.legend(loc='lower left', fontsize=10)
ax2.grid(True, alpha=0.3)

# 3. Drawdown Analysis - Optimal Portfolio
ax3 = fig.add_subplot(gs[3, 0])

optimal_cumulative_full = (1 + optimal_daily_returns).cumprod()
optimal_running_max = optimal_cumulative_full.expanding().max()
optimal_drawdown = (optimal_cumulative_full - optimal_running_max) / optimal_running_max

ax3.fill_between(optimal_drawdown.index, optimal_drawdown * 100, 0, 
                 color='orange', alpha=0.4, label='Drawdown')
ax3.plot(optimal_drawdown.index, optimal_drawdown * 100, 
        color='darkorange', linewidth=2, label='Drawdown')
ax3.set_title('Optimal Portfolio - Drawdown Analysis', fontsize=13, fontweight='bold', pad=10)
ax3.set_xlabel('Date', fontsize=11, fontweight='bold')
ax3.set_ylabel('Drawdown (%)', fontsize=11, fontweight='bold')
ax3.legend(loc='lower left', fontsize=10)
ax3.grid(True, alpha=0.3)

plt.tight_layout()
plt.show()

print("📊 Cumulative returns and drawdown analysis displayed above")
```


    
![png](output_40_0.png)
    


    📊 Cumulative returns and drawdown analysis displayed above



```r
# Additional Visualization: Rolling Performance Metrics

fig = plt.figure(figsize=(18, 16))
gs = fig.add_gridspec(5, 2, hspace=0.4, wspace=0.3)

# 1. Rolling 60-Day Returns
ax1 = fig.add_subplot(gs[0, :])

equal_rolling_60 = equal_daily_returns.rolling(window=60).sum() * 100
optimal_rolling_60 = optimal_daily_returns.rolling(window=60).sum() * 100

ax1.plot(equal_rolling_60.index, equal_rolling_60, 
        label='Equal Portfolio', linewidth=2, color='steelblue', alpha=0.9)
ax1.plot(optimal_rolling_60.index, optimal_rolling_60, 
        label='Optimal Portfolio', linewidth=2, color='coral', alpha=0.9)
ax1.fill_between(equal_rolling_60.index, 0, equal_rolling_60, alpha=0.2, color='steelblue')
ax1.fill_between(optimal_rolling_60.index, 0, optimal_rolling_60, alpha=0.2, color='coral')
ax1.axhline(y=0, color='black', linestyle='--', linewidth=1, alpha=0.5)

ax1.set_ylabel('60-Day Rolling Return (%)', fontsize=12, fontweight='bold')
ax1.set_title('Rolling 60-Day Returns - Portfolio Comparison\n(Short-term Performance Trends)', 
             fontsize=14, fontweight='bold', pad=15)
ax1.legend(fontsize=11, loc='upper left')
ax1.grid(True, alpha=0.3)

# 2. Rolling Sharpe Ratio (252-day window)
ax2 = fig.add_subplot(gs[1, :])

equal_rolling_sharpe = (equal_daily_returns.rolling(window=252).mean() * ANNUAL_TRADING_DAYS - RISK_FREE_RATE) / \
                       (equal_daily_returns.rolling(window=252).std() * np.sqrt(ANNUAL_TRADING_DAYS))
optimal_rolling_sharpe = (optimal_daily_returns.rolling(window=252).mean() * ANNUAL_TRADING_DAYS - RISK_FREE_RATE) / \
                         (optimal_daily_returns.rolling(window=252).std() * np.sqrt(ANNUAL_TRADING_DAYS))

ax2.plot(equal_rolling_sharpe.index, equal_rolling_sharpe, 
        label='Equal Portfolio', linewidth=2.5, color='steelblue', alpha=0.9)
ax2.plot(optimal_rolling_sharpe.index, optimal_rolling_sharpe, 
        label='Optimal Portfolio', linewidth=2.5, color='coral', alpha=0.9)
ax2.axhline(y=0, color='red', linestyle='--', linewidth=2, alpha=0.7, label='Zero Sharpe')
ax2.axhline(y=1, color='green', linestyle=':', linewidth=2, alpha=0.7, label='Sharpe = 1.0')

ax2.set_ylabel('Rolling Sharpe Ratio (252-day)', fontsize=12, fontweight='bold')
ax2.set_title('Rolling 252-Day Sharpe Ratio - Risk-Adjusted Performance Over Time', 
             fontsize=14, fontweight='bold', pad=15)
ax2.legend(fontsize=11, loc='upper left')
ax2.grid(True, alpha=0.3)

# 3. Rolling Volatility (60-day window)
ax3 = fig.add_subplot(gs[2, 0])

equal_rolling_vol = equal_daily_returns.rolling(window=60).std() * np.sqrt(ANNUAL_TRADING_DAYS) * 100
optimal_rolling_vol = optimal_daily_returns.rolling(window=60).std() * np.sqrt(ANNUAL_TRADING_DAYS) * 100

ax3.plot(equal_rolling_vol.index, equal_rolling_vol, 
        label='Equal Portfolio', linewidth=2, color='steelblue', alpha=0.9)
ax3.plot(optimal_rolling_vol.index, optimal_rolling_vol, 
        label='Optimal Portfolio', linewidth=2, color='coral', alpha=0.9)
ax3.fill_between(equal_rolling_vol.index, 0, equal_rolling_vol, alpha=0.2, color='steelblue')
ax3.fill_between(optimal_rolling_vol.index, 0, optimal_rolling_vol, alpha=0.2, color='coral')

ax3.set_xlabel('Date', fontsize=11, fontweight='bold')
ax3.set_ylabel('Annualized Volatility (%)', fontsize=11, fontweight='bold')
ax3.set_title('Rolling 60-Day Volatility\n(Risk Evolution)', fontsize=12, fontweight='bold', pad=10)
ax3.legend(fontsize=10, loc='upper left')
ax3.grid(True, alpha=0.3)

# 4. Distribution of Daily Returns
ax4 = fig.add_subplot(gs[2, 1])

ax4.hist(equal_daily_returns * 100, bins=50, alpha=0.5, label='Equal Portfolio',
        color='steelblue', edgecolor='black', density=True)
ax4.hist(optimal_daily_returns * 100, bins=50, alpha=0.5, label='Optimal Portfolio',
        color='coral', edgecolor='black', density=True)

# Add vertical lines for means
ax4.axvline(equal_daily_returns.mean()*100, color='steelblue', 
           linestyle='--', linewidth=2.5, alpha=0.8)
ax4.axvline(optimal_daily_returns.mean()*100, color='coral', 
           linestyle='--', linewidth=2.5, alpha=0.8)
ax4.axvline(0, color='black', linestyle='-', linewidth=1, alpha=0.5)

ax4.set_xlabel('Daily Return (%)', fontsize=11, fontweight='bold')
ax4.set_ylabel('Density', fontsize=11, fontweight='bold')
ax4.set_title('Daily Return Distributions\n(Portfolio Comparison)', fontsize=12, fontweight='bold', pad=10)
ax4.legend(fontsize=10)
ax4.grid(True, alpha=0.3)

# 5. Monthly Returns Heatmap (Equal Portfolio)
ax5 = fig.add_subplot(gs[3, 0])

equal_monthly = equal_daily_returns.resample('ME').sum() * 100
monthly_pivot_equal = equal_monthly.to_frame()
monthly_pivot_equal['Year'] = monthly_pivot_equal.index.year
monthly_pivot_equal['Month'] = monthly_pivot_equal.index.month
monthly_pivot_equal = monthly_pivot_equal.pivot(index='Year', columns='Month', values=0)

sns.heatmap(monthly_pivot_equal, annot=True, fmt='.1f', cmap='RdYlGn', center=0,
           cbar_kws={'label': 'Monthly Return (%)'}, linewidths=1, ax=ax5)
ax5.set_title('Equal Portfolio - Monthly Returns Heatmap', fontsize=12, fontweight='bold', pad=10)
ax5.set_xlabel('Month', fontsize=10, fontweight='bold')
ax5.set_ylabel('Year', fontsize=10, fontweight='bold')

# 6. Monthly Returns Heatmap (Optimal Portfolio)
ax6 = fig.add_subplot(gs[3, 1])

optimal_monthly = optimal_daily_returns.resample('ME').sum() * 100
monthly_pivot_optimal = optimal_monthly.to_frame()
monthly_pivot_optimal['Year'] = monthly_pivot_optimal.index.year
monthly_pivot_optimal['Month'] = monthly_pivot_optimal.index.month
monthly_pivot_optimal = monthly_pivot_optimal.pivot(index='Year', columns='Month', values=0)

sns.heatmap(monthly_pivot_optimal, annot=True, fmt='.1f', cmap='RdYlGn', center=0,
           cbar_kws={'label': 'Monthly Return (%)'}, linewidths=1, ax=ax6)
ax6.set_title('Optimal Portfolio - Monthly Returns Heatmap', fontsize=12, fontweight='bold', pad=10)
ax6.set_xlabel('Month', fontsize=10, fontweight='bold')
ax6.set_ylabel('Year', fontsize=10, fontweight='bold')

# 7. Underwater Plot (Equal Portfolio)
ax7 = fig.add_subplot(gs[4, 0])

ax7.fill_between(equal_drawdown.index, equal_drawdown * 100, 0, 
                color='darkred', alpha=0.6, label='Underwater Period')
ax7.plot(equal_drawdown.index, equal_drawdown * 100, 
        color='red', linewidth=2, label='Drawdown')

ax7.set_xlabel('Date', fontsize=11, fontweight='bold')
ax7.set_ylabel('Drawdown (%)', fontsize=11, fontweight='bold')
ax7.set_title(f'Equal Portfolio - Underwater Plot\n(Max DD: {equal_drawdown.min()*100:.2f}%)', 
             fontsize=12, fontweight='bold', pad=10)
ax7.legend(fontsize=10, loc='lower left')
ax7.grid(True, alpha=0.3)

# 8. Underwater Plot (Optimal Portfolio)
ax8 = fig.add_subplot(gs[4, 1])

ax8.fill_between(optimal_drawdown.index, optimal_drawdown * 100, 0, 
                color='darkorange', alpha=0.6, label='Underwater Period')
ax8.plot(optimal_drawdown.index, optimal_drawdown * 100, 
        color='orange', linewidth=2, label='Drawdown')

ax8.set_xlabel('Date', fontsize=11, fontweight='bold')
ax8.set_ylabel('Drawdown (%)', fontsize=11, fontweight='bold')
ax8.set_title(f'Optimal Portfolio - Underwater Plot\n(Max DD: {optimal_drawdown.min()*100:.2f}%)', 
             fontsize=12, fontweight='bold', pad=10)
ax8.legend(fontsize=10, loc='lower left')
ax8.grid(True, alpha=0.3)

plt.suptitle('Comprehensive Rolling Performance Analysis & Risk Metrics', 
            fontsize=16, fontweight='bold', y=0.995)
plt.tight_layout()
plt.show()

print("📊 Rolling performance metrics and time-series analysis displayed above")
```


    
![png](output_41_0.png)
    


    📊 Rolling performance metrics and time-series analysis displayed above


---

## **PHASE L — Final Dashboard & Summary**

Create a comprehensive dashboard summarizing all key findings, metrics, and visualizations for executive presentation.


```py
# Create Comprehensive Executive Dashboard

fig = plt.figure(figsize=(20, 16))
gs = fig.add_gridspec(4, 3, hspace=0.4, wspace=0.35)

# Dashboard Title
fig.suptitle('Portfolio Optimization Dashboard - Modern Portfolio Theory Analysis', 
            fontsize=18, fontweight='bold', y=0.995)

# 1. Key Metrics Table (Top Left - spanning 2 columns)
ax1 = fig.add_subplot(gs[0, :2])
ax1.axis('off')

# Create summary table
summary_table = pd.DataFrame({
    'Portfolio': ['Equal Weighted', 'Optimized (Max Sharpe)'],
    'Annual Return': [f"{equal_portfolio_return*100:.2f}%", f"{opt_return*100:.2f}%"],
    'Annual Volatility': [f"{equal_portfolio_std*100:.2f}%", f"{opt_std*100:.2f}%"],
    'Sharpe Ratio': [f"{equal_portfolio_sharpe:.3f}", f"{opt_sharpe:.3f}"],
    'Max Drawdown': [f"{equal_drawdown.min()*100:.2f}%", f"{optimal_drawdown.min()*100:.2f}%"],
})

table = ax1.table(cellText=summary_table.values, colLabels=summary_table.columns,
                 cellLoc='center', loc='center', bbox=[0, 0, 1, 1])
table.auto_set_font_size(False)
table.set_fontsize(11)
table.scale(1, 2.5)

# Style header row
for i in range(len(summary_table.columns)):
    table[(0, i)].set_facecolor('#0B6FA4')
    table[(0, i)].set_text_props(weight='bold', color='white')

# Style data rows
for i in range(1, len(summary_table) + 1):
    for j in range(len(summary_table.columns)):
        if i == 2:  # Optimal portfolio row
            table[(i, j)].set_facecolor('#E8F5E9')

ax1.set_title('Key Performance Metrics Summary', fontsize=13, fontweight='bold', pad=10)

# 2. Optimal Weights Pie Chart (Top Right)
ax2 = fig.add_subplot(gs[0, 2])
significant_weights = comparison_df[comparison_df['Optimal_Weight'] > 1.0]  # >1%
colors_pie = plt.cm.Set3(np.linspace(0, 1, len(significant_weights)))
wedges, texts, autotexts = ax2.pie(significant_weights['Optimal_Weight'], 
                                     labels=significant_weights['Ticker'],
                                     autopct='%1.1f%%', startangle=90, colors=colors_pie,
                                     textprops={'fontsize': 9, 'fontweight': 'bold'})
ax2.set_title('Optimal Portfolio\nWeight Allocation', fontsize=12, fontweight='bold')

# 3. Efficient Frontier (Middle Left - spanning 2 columns)
ax3 = fig.add_subplot(gs[1, :2])
scatter = ax3.scatter(mc_df['Volatility']*100, mc_df['Return']*100, 
                     c=mc_df['Sharpe'], cmap='viridis', alpha=0.4, s=8)
ax3.plot(efficient_frontier_df['Volatility']*100, efficient_frontier_df['Return']*100,
        'r-', linewidth=2.5, label='Efficient Frontier')
ax3.scatter(opt_std*100, opt_return*100, marker='*', color='gold', s=600, 
           edgecolors='black', linewidths=2, label='Max Sharpe', zorder=5)
ax3.scatter(equal_portfolio_std*100, equal_portfolio_return*100, 
           marker='D', color='orange', s=300, edgecolors='black', linewidths=2, 
           label='Equal Weight', zorder=5)
ax3.set_xlabel('Volatility (%)', fontsize=11, fontweight='bold')
ax3.set_ylabel('Return (%)', fontsize=11, fontweight='bold')
ax3.set_title('Efficient Frontier & Portfolio Positions', fontsize=12, fontweight='bold')
ax3.legend(fontsize=9, loc='upper left')
ax3.grid(True, alpha=0.3)

# 4. Correlation Heatmap (Middle Right)
ax4 = fig.add_subplot(gs[1, 2])
sns.heatmap(corr_matrix, annot=False, cmap='coolwarm', center=0, vmin=-1, vmax=1,
            square=True, linewidths=0.5, cbar_kws={"shrink": 0.8}, ax=ax4)
ax4.set_title('Correlation Matrix', fontsize=12, fontweight='bold')
ax4.set_xticklabels(ax4.get_xticklabels(), rotation=45, ha='right', fontsize=8)
ax4.set_yticklabels(ax4.get_yticklabels(), rotation=0, fontsize=8)

# 5. Cumulative Returns (Bottom - spanning all columns)
ax5 = fig.add_subplot(gs[2:4, :])
ax5.plot(equal_cumulative.index, equal_cumulative * 100, 
        label='Equal Portfolio', linewidth=2.5, color='steelblue', alpha=0.9)
ax5.plot(optimal_cumulative.index, optimal_cumulative * 100, 
        label='Optimal Portfolio', linewidth=2.5, color='coral', alpha=0.9)
ax5.fill_between(equal_cumulative.index, 100, equal_cumulative * 100, 
                 alpha=0.2, color='steelblue')
ax5.fill_between(optimal_cumulative.index, 100, optimal_cumulative * 100, 
                 alpha=0.2, color='coral')
ax5.axhline(y=100, color='black', linestyle='--', linewidth=1, alpha=0.5)
ax5.set_xlabel('Date', fontsize=12, fontweight='bold')
ax5.set_ylabel('Portfolio Value (₹)', fontsize=12, fontweight='bold')
ax5.set_title('Cumulative Returns Comparison (Starting Capital = ₹100)', 
             fontsize=13, fontweight='bold', pad=10)
ax5.legend(fontsize=11, loc='upper left', framealpha=0.9)
ax5.grid(True, alpha=0.3)

plt.tight_layout()
plt.show()

print("="*70)
print("📊 EXECUTIVE DASHBOARD COMPLETE")
print("="*70)
```


    
![png](output_43_0.png)
    


    ======================================================================
    📊 EXECUTIVE DASHBOARD COMPLETE
    ======================================================================



```lua
# Final Summary & Key Insights

print("\n" + "="*70)
print("✨ PORTFOLIO OPTIMIZATION SUMMARY - KEY INSIGHTS")
print("="*70)

print("\n🎯 OPTIMIZATION RESULTS:")
print(f"  • Optimal Sharpe Ratio achieved: {opt_sharpe:.4f}")
print(f"  • Improvement over Equal-Weighted: {((opt_sharpe - equal_portfolio_sharpe)/equal_portfolio_sharpe)*100:+.2f}%")
print(f"  • Optimal portfolio beats {stats.percentileofscore(mc_df['Sharpe'], opt_sharpe):.1f}% of {n_portfolios:,} random portfolios")

print("\n💼 TOP WEIGHTED ASSETS:")
top_3_weights = comparison_df.nlargest(3, 'Optimal_Weight')[['Ticker', 'Optimal_Weight']]
for idx, row in top_3_weights.iterrows():
    print(f"  {idx+1}. {row['Ticker']:15s} - {row['Optimal_Weight']:.2f}%")

print("\n📉 RISK MANAGEMENT:")
print(f"  • Maximum Drawdown (Equal): {equal_drawdown.min()*100:.2f}%")
print(f"  • Maximum Drawdown (Optimal): {optimal_drawdown.min()*100:.2f}%")
print(f"  • Volatility Reduction: {(opt_std - equal_portfolio_std)*100:+.2f}%")

print("\n💰 WEALTH CREATION (₹100 Initial Investment):")
print(f"  • Equal Portfolio Final Value: ₹{equal_ending:.2f}")
print(f"  • Optimal Portfolio Final Value: ₹{optimal_ending:.2f}")
print(f"  • Additional Wealth Generated: ₹{optimal_ending - equal_ending:+.2f} ({((optimal_ending/equal_ending - 1)*100):+.2f}%)")

print("\n🔍 DIVERSIFICATION INSIGHTS:")
n_significant = len(comparison_df[comparison_df['Optimal_Weight'] > 5.0])
print(f"  • Number of assets with >5% allocation: {n_significant}")
print(f"  • Portfolio Herfindahl Index: {np.sum(optimal_weights**2):.4f} (lower = more diversified)")
print(f"  • Effective Number of Assets: {1/np.sum(optimal_weights**2):.2f}")

print("\n📊 CORRELATION INSIGHTS:")
avg_corr = corr_matrix.values[np.triu_indices_from(corr_matrix.values, k=1)].mean()
print(f"  • Average Pairwise Correlation: {avg_corr:.3f}")
print(f"  • Highest Correlation: {corr_matrix.values[np.triu_indices_from(corr_matrix.values, k=1)].max():.3f}")

print("\n⚠️ MODEL ASSUMPTIONS & LIMITATIONS:")
print("  • Based on historical data (2020-2024); past performance ≠ future results")
print("  • Assumes constant correlations and returns (may change during market stress)")
print("  • Does not account for transaction costs, taxes, or liquidity constraints")
print("  • Mean-variance framework may underweight skewness and tail risks")
print("  • Regular rebalancing required to maintain target weights")

print("\n🎯 RECOMMENDATIONS:")
print("  1. Implement quarterly rebalancing to maintain optimal weights")
print("  2. Monitor portfolio metrics monthly and re-optimize annually")
print("  3. Set stop-loss at 20% drawdown to limit downside risk")
print("  4. Consider adding hedging instruments during high volatility periods")
print("  5. Review and update expected returns when market regimes change")

print("\n" + "="*70)
print("✅ PORTFOLIO OPTIMIZATION ANALYSIS COMPLETE")
print("="*70)
```

    
    ======================================================================
    ✨ PORTFOLIO OPTIMIZATION SUMMARY - KEY INSIGHTS
    ======================================================================
    
    🎯 OPTIMIZATION RESULTS:
      • Optimal Sharpe Ratio achieved: 1.3775
      • Improvement over Equal-Weighted: +15.56%
      • Optimal portfolio beats 100.0% of 10,000 random portfolios
    
    💼 TOP WEIGHTED ASSETS:
      1. M&M.NS          - 34.62%
      2. BHARTIARTL.NS   - 22.91%
      3. VEDL.NS         - 18.84%
    
    📉 RISK MANAGEMENT:
      • Maximum Drawdown (Equal): -45.31%
      • Maximum Drawdown (Optimal): -47.12%
      • Volatility Reduction: +0.43%
    
    💰 WEALTH CREATION (₹100 Initial Investment):
      • Equal Portfolio Final Value: ₹525.44
      • Optimal Portfolio Final Value: ₹680.61
      • Additional Wealth Generated: ₹+155.17 (+29.53%)
    
    🔍 DIVERSIFICATION INSIGHTS:
      • Number of assets with >5% allocation: 5
      • Portfolio Herfindahl Index: 0.2429 (lower = more diversified)
      • Effective Number of Assets: 4.12
    
    📊 CORRELATION INSIGHTS:
      • Average Pairwise Correlation: 0.378
      • Highest Correlation: 0.610
    
    ⚠️ MODEL ASSUMPTIONS & LIMITATIONS:
      • Based on historical data (2020-2024); past performance ≠ future results
      • Assumes constant correlations and returns (may change during market stress)
      • Does not account for transaction costs, taxes, or liquidity constraints
      • Mean-variance framework may underweight skewness and tail risks
      • Regular rebalancing required to maintain target weights
    
    🎯 RECOMMENDATIONS:
      1. Implement quarterly rebalancing to maintain optimal weights
      2. Monitor portfolio metrics monthly and re-optimize annually
      3. Set stop-loss at 20% drawdown to limit downside risk
      4. Consider adding hedging instruments during high volatility periods
      5. Review and update expected returns when market regimes change
    
    ======================================================================
    ✅ PORTFOLIO OPTIMIZATION ANALYSIS COMPLETE
    ======================================================================



```r
# Additional Visualization: Performance Attribution & Contribution Analysis

fig = plt.figure(figsize=(20, 14))
gs = fig.add_gridspec(4, 3, hspace=0.4, wspace=0.35)

# 1. Asset Contribution to Portfolio Return (Waterfall Chart)
ax1 = fig.add_subplot(gs[0, :])

contributions = (optimal_weights * mean_returns_annual * 100).values
tickers_list = list(daily_returns.columns)

# Prepare waterfall data
cumulative = np.cumsum(np.concatenate(([0], contributions)))
colors_waterfall = ['green' if x > 0 else 'red' for x in contributions]

# Plot bars
for i, (ticker, contrib) in enumerate(zip(tickers_list, contributions)):
    ax1.bar(i, contrib, bottom=cumulative[i], color=colors_waterfall[i], 
           edgecolor='black', linewidth=1.5, alpha=0.8)
    
    # Add connector lines
    if i < len(contributions) - 1:
        ax1.plot([i, i+1], [cumulative[i+1], cumulative[i+1]], 
                'k--', linewidth=1, alpha=0.5)

# Add total bar
ax1.bar(len(contributions), cumulative[-1], bottom=0, color='gold', 
       edgecolor='black', linewidth=2, alpha=0.8, label='Total Portfolio Return')

# Labels
x_labels = tickers_list + ['TOTAL']
ax1.set_xticks(range(len(x_labels)))
ax1.set_xticklabels(x_labels, rotation=45, ha='right', fontsize=10, fontweight='bold')
ax1.set_ylabel('Contribution to Return (%)', fontsize=12, fontweight='bold')
ax1.set_title('Optimal Portfolio - Return Contribution Waterfall Chart\n(How each asset contributes to total return)', 
             fontsize=14, fontweight='bold', pad=15)
ax1.axhline(y=0, color='black', linestyle='-', linewidth=1.5)
ax1.grid(True, alpha=0.3, axis='y')

# Add value labels
for i, (ticker, contrib) in enumerate(zip(tickers_list, contributions)):
    ax1.text(i, cumulative[i] + contrib/2, f'{contrib:.2f}%', 
            ha='center', va='center', fontsize=9, fontweight='bold',
            bbox=dict(boxstyle='round,pad=0.3', facecolor='white', alpha=0.8))

ax1.text(len(contributions), cumulative[-1]/2, f'{cumulative[-1]:.2f}%', 
        ha='center', va='center', fontsize=11, fontweight='bold',
        bbox=dict(boxstyle='round,pad=0.3', facecolor='yellow', alpha=0.9))

# 2. Risk Contribution Donut Chart
ax2 = fig.add_subplot(gs[1, 0])

risk_contrib_significant = comparison_df[comparison_df['Risk_Contribution_Pct'] > 1.0]
colors_risk = plt.cm.Reds(np.linspace(0.3, 0.9, len(risk_contrib_significant)))

wedges, texts, autotexts = ax2.pie(risk_contrib_significant['Risk_Contribution_Pct'],
                                    labels=risk_contrib_significant['Ticker'],
                                    autopct='%1.1f%%', startangle=90, colors=colors_risk,
                                    wedgeprops=dict(width=0.4, edgecolor='black', linewidth=2),
                                    textprops={'fontsize': 10, 'fontweight': 'bold'})

ax2.set_title('Risk Contribution\nBreakdown (Donut)', fontsize=12, fontweight='bold', pad=10)

# 3. Return vs Risk Contribution Scatter
ax3 = fig.add_subplot(gs[1, 1])

ax3.scatter(comparison_df['Risk_Contribution_Pct'], 
           comparison_df['Return_Contribution_Opt'],
           s=comparison_df['Optimal_Weight']*50, alpha=0.6,
           c=comparison_df['Optimal_Weight'], cmap='viridis',
           edgecolors='black', linewidths=2)

for idx, row in comparison_df.iterrows():
    ax3.annotate(row['Ticker'], 
                (row['Risk_Contribution_Pct'], row['Return_Contribution_Opt']),
                fontsize=9, fontweight='bold', ha='center',
                bbox=dict(boxstyle='round,pad=0.3', facecolor='wheat', alpha=0.6))

ax3.set_xlabel('Risk Contribution (%)', fontsize=11, fontweight='bold')
ax3.set_ylabel('Return Contribution (%)', fontsize=11, fontweight='bold')
ax3.set_title('Return vs Risk Contribution\n(Bubble size = Weight)', 
             fontsize=12, fontweight='bold', pad=10)
ax3.grid(True, alpha=0.3)
ax3.axhline(y=0, color='black', linestyle='--', linewidth=1)
ax3.axvline(x=0, color='black', linestyle='--', linewidth=1)

# 4. Efficiency Metrics Comparison
ax4 = fig.add_subplot(gs[1, 2])

metrics_names = ['Return/Risk\nRatio', 'Sharpe\nRatio', 'Return\nImprovement', 'Risk\nReduction']
equal_metrics_viz = [
    (equal_portfolio_return/equal_portfolio_std) if equal_portfolio_std != 0 else 0,
    equal_portfolio_sharpe,
    0,
    0
]
optimal_metrics_viz = [
    (opt_return/opt_std) if opt_std != 0 else 0,
    opt_sharpe,
    ((opt_return - equal_portfolio_return)/equal_portfolio_return)*100,
    ((equal_portfolio_std - opt_std)/equal_portfolio_std)*100
]

x_pos = np.arange(len(metrics_names))
width = 0.35

bars1 = ax4.bar(x_pos - width/2, equal_metrics_viz, width, 
               label='Equal', alpha=0.8, color='steelblue', edgecolor='black', linewidth=1.5)
bars2 = ax4.bar(x_pos + width/2, optimal_metrics_viz, width, 
               label='Optimal', alpha=0.8, color='coral', edgecolor='black', linewidth=1.5)

ax4.set_xticks(x_pos)
ax4.set_xticklabels(metrics_names, fontsize=9, fontweight='bold')
ax4.set_ylabel('Value', fontsize=11, fontweight='bold')
ax4.set_title('Efficiency Metrics\nComparison', fontsize=12, fontweight='bold', pad=10)
ax4.legend(fontsize=10)
ax4.grid(True, alpha=0.3, axis='y')
ax4.axhline(y=0, color='black', linestyle='-', linewidth=1)

# 5. Cumulative Wealth Growth ($100 Investment)
ax5 = fig.add_subplot(gs[2, :])

wealth_equal = equal_cumulative * 100
wealth_optimal = optimal_cumulative * 100
wealth_best_asset = max([(1 + daily_returns[ticker]).cumprod() * 100 
                         for ticker in daily_returns.columns], key=lambda x: x.iloc[-1])

ax5.semilogy(wealth_equal.index, wealth_equal, 
            label=f'Equal Portfolio (Final: ₹{wealth_equal.iloc[-1]:.2f})', 
            linewidth=3, color='steelblue', alpha=0.9)
ax5.semilogy(wealth_optimal.index, wealth_optimal, 
            label=f'Optimal Portfolio (Final: ₹{wealth_optimal.iloc[-1]:.2f})', 
            linewidth=3, color='coral', alpha=0.9)
ax5.semilogy(wealth_best_asset.index, wealth_best_asset, 
            label=f'Best Single Asset (Final: ₹{wealth_best_asset.iloc[-1]:.2f})', 
            linewidth=2, color='green', alpha=0.7, linestyle='--')

ax5.axhline(y=100, color='black', linestyle='--', linewidth=2, alpha=0.5, label='Initial Investment (₹100)')

ax5.set_xlabel('Date', fontsize=12, fontweight='bold')
ax5.set_ylabel('Portfolio Value (₹) - Log Scale', fontsize=12, fontweight='bold')
ax5.set_title('Cumulative Wealth Growth - Log Scale\n(Starting Investment: ₹100)', 
             fontsize=14, fontweight='bold', pad=15)
ax5.legend(fontsize=11, loc='upper left', framealpha=0.95)
ax5.grid(True, alpha=0.3, which='both')

# 6. Yearly Performance Comparison
ax6 = fig.add_subplot(gs[3, :2])

equal_yearly = equal_daily_returns.resample('YE').apply(lambda x: (1 + x).prod() - 1) * 100
optimal_yearly = optimal_daily_returns.resample('YE').apply(lambda x: (1 + x).prod() - 1) * 100

years = [d.year for d in equal_yearly.index]
x_pos = np.arange(len(years))
width = 0.35

bars1 = ax6.bar(x_pos - width/2, equal_yearly.values, width, 
               label='Equal Portfolio', alpha=0.8, color='steelblue', edgecolor='black', linewidth=1.5)
bars2 = ax6.bar(x_pos + width/2, optimal_yearly.values, width, 
               label='Optimal Portfolio', alpha=0.8, color='coral', edgecolor='black', linewidth=1.5)

ax6.set_xticks(x_pos)
ax6.set_xticklabels(years, fontsize=11, fontweight='bold')
ax6.set_xlabel('Year', fontsize=12, fontweight='bold')
ax6.set_ylabel('Annual Return (%)', fontsize=12, fontweight='bold')
ax6.set_title('Year-by-Year Performance Comparison\n(Calendar Year Returns)', 
             fontsize=13, fontweight='bold', pad=15)
ax6.legend(fontsize=11, loc='upper left')
ax6.grid(True, alpha=0.3, axis='y')
ax6.axhline(y=0, color='black', linestyle='-', linewidth=1.5)

# Add value labels
for bars in [bars1, bars2]:
    for bar in bars:
        height = bar.get_height()
        ax6.text(bar.get_x() + bar.get_width()/2., height,
                f'{height:.1f}%', ha='center', 
                va='bottom' if height > 0 else 'top',
                fontsize=9, fontweight='bold')

# 7. Performance Summary Table
ax7 = fig.add_subplot(gs[3, 2])
ax7.axis('off')

summary_text = f"""
PERFORMANCE SUMMARY
{'='*40}

Final Values (₹100 invested):
  Equal:   ₹{wealth_equal.iloc[-1]:>10.2f}
  Optimal: ₹{wealth_optimal.iloc[-1]:>10.2f}
  Gain:    ₹{wealth_optimal.iloc[-1] - wealth_equal.iloc[-1]:>10.2f}

Annualized Metrics:
  Equal Return:    {equal_portfolio_return*100:>7.2f}%
  Optimal Return:  {opt_return*100:>7.2f}%
  
  Equal Vol:       {equal_portfolio_std*100:>7.2f}%
  Optimal Vol:     {opt_std*100:>7.2f}%
  
  Equal Sharpe:    {equal_portfolio_sharpe:>7.4f}
  Optimal Sharpe:  {opt_sharpe:>7.4f}

Max Drawdown:
  Equal:           {equal_drawdown.min()*100:>7.2f}%
  Optimal:         {optimal_drawdown.min()*100:>7.2f}%

Winner: {'🏆 Optimal' if opt_sharpe > equal_portfolio_sharpe else 'Equal'}
"""

ax7.text(0.1, 0.95, summary_text, transform=ax7.transAxes,
        fontsize=10, verticalalignment='top', family='monospace',
        bbox=dict(boxstyle='round', facecolor='lightyellow', alpha=0.8, pad=1))

plt.suptitle('Portfolio Performance Attribution & Contribution Analysis', 
            fontsize=17, fontweight='bold', y=0.995)
plt.tight_layout()
plt.show()

print("📊 Performance attribution and contribution analysis visualizations displayed above")
```


    
![png](output_45_0.png)
    


    📊 Performance attribution and contribution analysis visualizations displayed above

