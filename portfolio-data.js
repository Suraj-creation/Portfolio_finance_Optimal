// Complete Portfolio Data from MPT_Portfolio_Results.xlsx
// Extracted from Modern Portfolio Theory analysis (2020-2024)
// Analysis conducted on NSE (National Stock Exchange of India) stocks

const PORTFOLIO_DATA = {
    // Meta information
    meta: {
        dataSource: 'MPT_Portfolio_Results.xlsx',
        analysisDate: '2024-12-31',
        startDate: '2020-01-01',
        endDate: '2024-12-31',
        totalObservations: 1237,
        tradingDaysPerYear: 252,
        riskFreeRate: 0.065,  // 6.5% annual (Indian government bonds)
        optimizationMethod: 'SLSQP (Sequential Least Squares Programming)',
        objectiveFunction: 'Maximize Sharpe Ratio'
    },

    // Asset-level statistics (annualized)
    assets: [
        {
            ticker: 'ADANIPORTS.NS',
            name: 'Adani Ports',
            sector: 'Infrastructure',
            meanDaily: 0.001325,
            stdDaily: 0.026122,
            varianceDaily: 0.000682,
            skewness: -0.980107,
            kurtosis: 12.302559,
            meanAnnual: 0.333995,
            stdAnnual: 0.414672,
            varianceAnnual: 0.171953,
            sharpe: 0.648692
        },
        {
            ticker: 'ADANIPOWER.NS',
            name: 'Adani Power',
            sector: 'Power & Utilities',
            meanDaily: 0.002349,
            stdDaily: 0.035431,
            varianceDaily: 0.001255,
            skewness: 0.558274,
            kurtosis: 6.741242,
            meanAnnual: 0.59184,
            stdAnnual: 0.562444,
            varianceAnnual: 0.316343,
            sharpe: 0.936697
        },
        {
            ticker: 'BHARTIARTL.NS',
            name: 'Bharti Airtel',
            sector: 'Telecommunications',
            meanDaily: 0.001204,
            stdDaily: 0.017917,
            varianceDaily: 0.000321,
            skewness: 0.306427,
            kurtosis: 5.486339,
            meanAnnual: 0.303368,
            stdAnnual: 0.284431,
            varianceAnnual: 0.080901,
            sharpe: 0.838052
        },
        {
            ticker: 'M&M.NS',
            name: 'Mahindra & Mahindra',
            sector: 'Automobiles',
            meanDaily: 0.001658,
            stdDaily: 0.021485,
            varianceDaily: 0.000462,
            skewness: 0.530819,
            kurtosis: 6.459251,
            meanAnnual: 0.417898,
            stdAnnual: 0.341068,
            varianceAnnual: 0.116327,
            sharpe: 1.034686
        },
        {
            ticker: 'NTPC.NS',
            name: 'NTPC',
            sector: 'Power & Utilities',
            meanDaily: 0.001159,
            stdDaily: 0.018557,
            varianceDaily: 0.000344,
            skewness: -0.302013,
            kurtosis: 5.806115,
            meanAnnual: 0.29208,
            stdAnnual: 0.294587,
            varianceAnnual: 0.086781,
            sharpe: 0.77084
        },
        {
            ticker: 'SBIN.NS',
            name: 'State Bank of India',
            sector: 'Banking & Financial Services',
            meanDaily: 0.000961,
            stdDaily: 0.020837,
            varianceDaily: 0.000434,
            skewness: -0.348631,
            kurtosis: 7.611061,
            meanAnnual: 0.242219,
            stdAnnual: 0.330772,
            varianceAnnual: 0.109410,
            sharpe: 0.535773
        },
        {
            ticker: 'TATASTEEL.NS',
            name: 'Tata Steel',
            sector: 'Metals & Mining',
            meanDaily: 0.001274,
            stdDaily: 0.023700,
            varianceDaily: 0.000562,
            skewness: -0.114890,
            kurtosis: 3.598363,
            meanAnnual: 0.320977,
            stdAnnual: 0.376219,
            varianceAnnual: 0.141540,
            sharpe: 0.680395
        },
        {
            ticker: 'VEDL.NS',
            name: 'Vedanta',
            sector: 'Metals & Mining',
            meanDaily: 0.001881,
            stdDaily: 0.027705,
            varianceDaily: 0.000768,
            skewness: -0.706570,
            kurtosis: 7.266652,
            meanAnnual: 0.473994,
            stdAnnual: 0.439800,
            varianceAnnual: 0.193424,
            sharpe: 0.929956
        }
    ],

    // Correlation matrix (Pearson correlation coefficients, -1 to +1)
    // Order: ADANIPORTS, ADANIPOWER, BHARTIARTL, M&M, NTPC, SBIN, TATASTEEL, VEDL
    correlationMatrix: [
        [1.000000, 0.497949, 0.325438, 0.346583, 0.422301, 0.480391, 0.395273, 0.361663],
        [0.497949, 1.000000, 0.243963, 0.264754, 0.354927, 0.336948, 0.287192, 0.299514],
        [0.325438, 0.243963, 1.000000, 0.321095, 0.293780, 0.346452, 0.351465, 0.323677],
        [0.346583, 0.264754, 0.321095, 1.000000, 0.344800, 0.427588, 0.381492, 0.304669],
        [0.422301, 0.354927, 0.293780, 0.344800, 1.000000, 0.466841, 0.445119, 0.410390],
        [0.480391, 0.336948, 0.346452, 0.427588, 0.466841, 1.000000, 0.519096, 0.429605],
        [0.395273, 0.287192, 0.351465, 0.381492, 0.445119, 0.519096, 1.000000, 0.610016],
        [0.361663, 0.299514, 0.323677, 0.304669, 0.410390, 0.429605, 0.610016, 1.000000]
    ],

    // Covariance matrix (annualized, daily covariances × 252 trading days)
    covarianceMatrix: [
        [0.171953, 0.116137, 0.038384, 0.049018, 0.051587, 0.065891, 0.061666, 0.065957],
        [0.116137, 0.316343, 0.039028, 0.050788, 0.058807, 0.062686, 0.060770, 0.074089],
        [0.038384, 0.039028, 0.080901, 0.031149, 0.024616, 0.032595, 0.037610, 0.040490],
        [0.049018, 0.050788, 0.031149, 0.116327, 0.034643, 0.048239, 0.048952, 0.045701],
        [0.051587, 0.058807, 0.024616, 0.034643, 0.086781, 0.045490, 0.049332, 0.053170],
        [0.065891, 0.062686, 0.032595, 0.048239, 0.045490, 0.109410, 0.064598, 0.062496],
        [0.061666, 0.060770, 0.037610, 0.048952, 0.049332, 0.064598, 0.141540, 0.100934],
        [0.065957, 0.074089, 0.040490, 0.045701, 0.053170, 0.062496, 0.100934, 0.193424]
    ],

    // Equal-weighted portfolio (12.5% per asset)
    equalWeightedPortfolio: {
        expectedReturn: 0.372046,
        volatility: 0.257583,
        sharpe: 1.19203,
        numberOfAssets: 8,
        weightPerAsset: 0.125,
        weights: [0.125, 0.125, 0.125, 0.125, 0.125, 0.125, 0.125, 0.125],
        returnContributions: [0.041749, 0.073980, 0.037921, 0.052237, 0.036510, 0.030277, 0.040122, 0.059249],
        marginalRisks: [0.301162, 0.377864, 0.157606, 0.206156, 0.196261, 0.238469, 0.274379, 0.308765],
        riskContributionPercent: [0.146148, 0.183370, 0.076483, 0.100043, 0.095242, 0.115725, 0.133151, 0.149838]
    },

    // Optimized portfolio (Maximum Sharpe Ratio)
    optimizedPortfolio: {
        expectedReturn: 0.425781,
        volatility: 0.261913,
        sharpe: 1.377483,
        status: 'SUCCESS',
        improvement: {
            returnAbsolute: 0.053734,
            returnPercent: 14.45,
            volatilityAbsolute: 0.004330,
            volatilityPercent: 1.68,
            sharpeAbsolute: 0.185452,
            sharpePercent: 15.56
        },
        weights: [0.0, 0.17785, 0.229105, 0.34654, 0.058497, 0.0, 0.0, 0.188009],
        returnContributions: [0.0, 0.105258, 0.069503, 0.144818, 0.017086, 0.0, 0.0, 0.089115],
        marginalRisks: [0.236161, 0.382465, 0.173045, 0.256191, 0.164851, 0.189925, 0.222404, 0.296915],
        riskContributionPercent: [0.0, 0.259709, 0.151369, 0.338969, 0.036819, 0.0, 0.0, 0.213134],
        // Weight changes from equal-weighted
        weightChanges: [-0.125, 0.05285, 0.104105, 0.22154, -0.066503, -0.125, -0.125, 0.063009]
    },

    // Efficient frontier points (30 portfolios along the frontier)
    efficientFrontier: [
        { point: 1, return: 0.242219, volatility: 0.330772, sharpe: 0.535773, note: 'Minimum risk point (SBIN only)' },
        { point: 2, return: 0.254275, volatility: 0.287885, sharpe: 0.657467 },
        { point: 3, return: 0.266330, volatility: 0.253752, sharpe: 0.793413 },
        { point: 4, return: 0.278386, volatility: 0.232236, sharpe: 0.918836 },
        { point: 5, return: 0.290442, volatility: 0.224762, sharpe: 1.003027 },
        { point: 6, return: 0.302498, volatility: 0.221382, sharpe: 1.072800 },
        { point: 7, return: 0.314554, volatility: 0.220555, sharpe: 1.131481, note: 'Minimum variance portfolio' },
        { point: 8, return: 0.326610, volatility: 0.221333, sharpe: 1.181975 },
        { point: 9, return: 0.338666, volatility: 0.222932, sharpe: 1.227577 },
        { point: 10, return: 0.350722, volatility: 0.225348, sharpe: 1.267914 },
        { point: 11, return: 0.362778, volatility: 0.228568, sharpe: 1.302799 },
        { point: 12, return: 0.374834, volatility: 0.232799, sharpe: 1.330904 },
        { point: 13, return: 0.386889, volatility: 0.238135, sharpe: 1.351709 },
        { point: 14, return: 0.398945, volatility: 0.244485, sharpe: 1.365915 },
        { point: 15, return: 0.411001, volatility: 0.251787, sharpe: 1.374183 },
        { point: 16, return: 0.423057, volatility: 0.259956, sharpe: 1.377375, note: 'Maximum Sharpe Ratio (frontier point)' },
        { point: 17, return: 0.435113, volatility: 0.268916, sharpe: 1.376313 },
        { point: 18, return: 0.447169, volatility: 0.278593, sharpe: 1.371784 },
        { point: 19, return: 0.459225, volatility: 0.289277, sharpe: 1.362795 },
        { point: 20, return: 0.471281, volatility: 0.301041, sharpe: 1.349588 },
        { point: 21, return: 0.483337, volatility: 0.313763, sharpe: 1.333290 },
        { point: 22, return: 0.495393, volatility: 0.328307, sharpe: 1.310946 },
        { point: 23, return: 0.507448, volatility: 0.346731, sharpe: 1.276055 },
        { point: 24, return: 0.519504, volatility: 0.368555, sharpe: 1.233206 },
        { point: 25, return: 0.531560, volatility: 0.393212, sharpe: 1.186536 },
        { point: 26, return: 0.543616, volatility: 0.420204, sharpe: 1.139009 },
        { point: 27, return: 0.555672, volatility: 0.449113, sharpe: 1.092536 },
        { point: 28, return: 0.567728, volatility: 0.482024, sharpe: 1.042952 },
        { point: 29, return: 0.579784, volatility: 0.520155, sharpe: 0.989674 },
        { point: 30, return: 0.591840, volatility: 0.562444, sharpe: 0.936697, note: 'Maximum return point (ADANIPOWER only)' }
    ],

    // Key portfolio comparisons
    portfolioComparison: {
        equalWeighted: { return: 0.372046, volatility: 0.257583, sharpe: 1.19203 },
        optimizedMaxSharpe: { return: 0.425781, volatility: 0.261913, sharpe: 1.377483 },
        minimumVariance: { return: 0.314554, volatility: 0.220555, sharpe: 1.131481 }
    },

    // Asset rankings
    rankings: {
        bySharpe: [
            { ticker: 'M&M.NS', sharpe: 1.034686, rank: 1 },
            { ticker: 'ADANIPOWER.NS', sharpe: 0.936697, rank: 2 },
            { ticker: 'VEDL.NS', sharpe: 0.929956, rank: 3 },
            { ticker: 'BHARTIARTL.NS', sharpe: 0.838052, rank: 4 },
            { ticker: 'NTPC.NS', sharpe: 0.770840, rank: 5 },
            { ticker: 'TATASTEEL.NS', sharpe: 0.680395, rank: 6 },
            { ticker: 'ADANIPORTS.NS', sharpe: 0.648692, rank: 7 },
            { ticker: 'SBIN.NS', sharpe: 0.535773, rank: 8 }
        ],
        byReturn: [
            { ticker: 'ADANIPOWER.NS', return: 0.591840, rank: 1 },
            { ticker: 'VEDL.NS', return: 0.473994, rank: 2 },
            { ticker: 'M&M.NS', return: 0.417898, rank: 3 },
            { ticker: 'ADANIPORTS.NS', return: 0.333995, rank: 4 },
            { ticker: 'TATASTEEL.NS', return: 0.320977, rank: 5 },
            { ticker: 'BHARTIARTL.NS', return: 0.303368, rank: 6 },
            { ticker: 'NTPC.NS', return: 0.292080, rank: 7 },
            { ticker: 'SBIN.NS', return: 0.242219, rank: 8 }
        ],
        byVolatility: [
            { ticker: 'ADANIPOWER.NS', volatility: 0.562444, rank: 1 },
            { ticker: 'VEDL.NS', volatility: 0.439800, rank: 2 },
            { ticker: 'ADANIPORTS.NS', volatility: 0.414672, rank: 3 },
            { ticker: 'TATASTEEL.NS', volatility: 0.376219, rank: 4 },
            { ticker: 'M&M.NS', volatility: 0.341068, rank: 5 },
            { ticker: 'SBIN.NS', volatility: 0.330772, rank: 6 },
            { ticker: 'NTPC.NS', volatility: 0.294587, rank: 7 },
            { ticker: 'BHARTIARTL.NS', volatility: 0.284431, rank: 8 }
        ]
    },

    // Sector exposure analysis
    sectorAnalysis: {
        equalWeighted: {
            'Infrastructure': 12.5,
            'Power & Utilities': 25.0,
            'Telecommunications': 12.5,
            'Automobiles': 12.5,
            'Banking & Financial Services': 12.5,
            'Metals & Mining': 25.0
        },
        optimized: {
            'Infrastructure': 0.0,
            'Power & Utilities': 23.635,  // 17.785 + 5.850
            'Telecommunications': 22.911,
            'Automobiles': 34.654,
            'Banking & Financial Services': 0.0,
            'Metals & Mining': 18.801  // 18.801 + 0.0
        }
    },

    // Key correlation pairs (highest and lowest)
    keyCorrelations: {
        highest: [
            { pair: 'TATASTEEL.NS - VEDL.NS', correlation: 0.610016, note: 'Both metals sector' },
            { pair: 'SBIN.NS - TATASTEEL.NS', correlation: 0.519096, note: 'Banking exposure to industrials' },
            { pair: 'ADANIPORTS.NS - ADANIPOWER.NS', correlation: 0.497949, note: 'Adani group correlation' },
            { pair: 'ADANIPORTS.NS - SBIN.NS', correlation: 0.480391 },
            { pair: 'NTPC.NS - SBIN.NS', correlation: 0.466841 }
        ],
        lowest: [
            { pair: 'BHARTIARTL.NS - ADANIPOWER.NS', correlation: 0.243963, note: 'Telecom-power low correlation' },
            { pair: 'ADANIPOWER.NS - M&M.NS', correlation: 0.264754 },
            { pair: 'ADANIPOWER.NS - TATASTEEL.NS', correlation: 0.287192 },
            { pair: 'BHARTIARTL.NS - NTPC.NS', correlation: 0.293780 },
            { pair: 'ADANIPOWER.NS - VEDL.NS', correlation: 0.299514 }
        ]
    }
};

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = PORTFOLIO_DATA;
}
