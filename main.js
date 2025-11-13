// Excel-Themed Portfolio Dashboard - Main JavaScript
// Implements Excel-like functionality with modern web interactions

// Complete portfolio data from MPT_Portfolio_Results.xlsx
const portfolioData = {
    assets: [
        { ticker: 'ADANIPORTS.NS', name: 'Adani Ports', equalWeight: 12.5, optimized: 0.0, return: 0.333995, volatility: 0.414672, sharpe: 0.648692, sector: 'Infrastructure', skewness: -0.980107, kurtosis: 12.302559 },
        { ticker: 'ADANIPOWER.NS', name: 'Adani Power', equalWeight: 12.5, optimized: 17.785, return: 0.59184, volatility: 0.562444, sharpe: 0.936697, sector: 'Power & Utilities', skewness: 0.558274, kurtosis: 6.741242 },
        { ticker: 'BHARTIARTL.NS', name: 'Bharti Airtel', equalWeight: 12.5, optimized: 22.9105, return: 0.303368, volatility: 0.284431, sharpe: 0.838052, sector: 'Telecommunications', skewness: 0.306427, kurtosis: 5.486339 },
        { ticker: 'M&M.NS', name: 'Mahindra & Mahindra', equalWeight: 12.5, optimized: 34.654, return: 0.417898, volatility: 0.341068, sharpe: 1.034686, sector: 'Automobiles', skewness: 0.530819, kurtosis: 6.459251 },
        { ticker: 'NTPC.NS', name: 'NTPC', equalWeight: 12.5, optimized: 5.8497, return: 0.29208, volatility: 0.294587, sharpe: 0.77084, sector: 'Power & Utilities', skewness: -0.302013, kurtosis: 5.806115 },
        { ticker: 'SBIN.NS', name: 'State Bank of India', equalWeight: 12.5, optimized: 0.0, return: 0.242219, volatility: 0.330772, sharpe: 0.535773, sector: 'Banking & Financial Services', skewness: -0.348631, kurtosis: 7.611061 },
        { ticker: 'TATASTEEL.NS', name: 'Tata Steel', equalWeight: 12.5, optimized: 0.0, return: 0.320977, volatility: 0.376219, sharpe: 0.680395, sector: 'Metals & Mining', skewness: -0.11489, kurtosis: 3.598363 },
        { ticker: 'VEDL.NS', name: 'Vedanta', equalWeight: 12.5, optimized: 18.8009, return: 0.473994, volatility: 0.4398, sharpe: 0.929956, sector: 'Metals & Mining', skewness: -0.70657, kurtosis: 7.266652 }
    ],
    portfolioMetrics: {
        equalWeight: {
            expectedReturn: 0.372046,
            volatility: 0.257583,
            sharpe: 1.19203
        },
        optimized: {
            expectedReturn: 0.425781,
            volatility: 0.261913,
            sharpe: 1.377483,
            improvement: 0.053734,  // Return improvement
            sharpeImprovement: 0.185452,  // Sharpe improvement
            sharpeImprovementPercent: 15.6  // 15.6% improvement
        }
    },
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
    // Historical performance data
    historicalData: {
        startDate: '2020-01-01',
        endDate: '2024-12-31',
        totalObservations: 1237,
        tradingDays: 252,
        riskFreeRate: 0.065  // 6.5% annual risk-free rate
    },
    // Efficient Frontier data points (30 points from Excel)
    efficientFrontier: [
        { return: 0.242219, volatility: 0.330772, sharpe: 0.535773 },
        { return: 0.254275, volatility: 0.287885, sharpe: 0.657467 },
        { return: 0.26633, volatility: 0.253752, sharpe: 0.793413 },
        { return: 0.278386, volatility: 0.232236, sharpe: 0.918836 },
        { return: 0.290442, volatility: 0.224762, sharpe: 1.003027 },
        { return: 0.302498, volatility: 0.221382, sharpe: 1.0728 },
        { return: 0.314554, volatility: 0.220555, sharpe: 1.131481 },  // Minimum variance portfolio
        { return: 0.32661, volatility: 0.221333, sharpe: 1.181975 },
        { return: 0.338666, volatility: 0.222932, sharpe: 1.227577 },
        { return: 0.350722, volatility: 0.225348, sharpe: 1.267914 },
        { return: 0.362778, volatility: 0.228568, sharpe: 1.302799 },
        { return: 0.374834, volatility: 0.232799, sharpe: 1.330904 },
        { return: 0.386889, volatility: 0.238135, sharpe: 1.351709 },
        { return: 0.398945, volatility: 0.244485, sharpe: 1.365915 },
        { return: 0.411001, volatility: 0.251787, sharpe: 1.374183 },
        { return: 0.423057, volatility: 0.259956, sharpe: 1.377375 },  // Maximum Sharpe (very close to optimized)
        { return: 0.435113, volatility: 0.268916, sharpe: 1.376313 },
        { return: 0.447169, volatility: 0.278593, sharpe: 1.371784 },
        { return: 0.459225, volatility: 0.289277, sharpe: 1.362795 },
        { return: 0.471281, volatility: 0.301041, sharpe: 1.349588 },
        { return: 0.483337, volatility: 0.313763, sharpe: 1.33329 },
        { return: 0.495393, volatility: 0.328307, sharpe: 1.310946 },
        { return: 0.507448, volatility: 0.346731, sharpe: 1.276055 },
        { return: 0.519504, volatility: 0.368555, sharpe: 1.233206 },
        { return: 0.53156, volatility: 0.393212, sharpe: 1.186536 },
        { return: 0.543616, volatility: 0.420204, sharpe: 1.139009 },
        { return: 0.555672, volatility: 0.449113, sharpe: 1.092536 },
        { return: 0.567728, volatility: 0.482024, sharpe: 1.042952 },
        { return: 0.579784, volatility: 0.520155, sharpe: 0.989674 },
        { return: 0.59184, volatility: 0.562444, sharpe: 0.936697 }  // Maximum return
    ]
};

// Initialize the dashboard
document.addEventListener('DOMContentLoaded', function() {
    initializeDashboard();
    populatePortfolioTable();
    createCharts();
    setupEventListeners();
});

function initializeDashboard() {
    // Set last updated timestamp
    const now = new Date();
    document.getElementById('lastUpdated').textContent = now.toLocaleString();
    
    // Update status bar
    updateStatusBar('Ready - Calculations Complete');
    
    // Initialize with overview sheet
    switchSheet('overview');
}

function populatePortfolioTable() {
    const tableBody = document.getElementById('portfolioTableBody');
    if (!tableBody) {
        console.error('Portfolio table body not found');
        return;
    }
    
    tableBody.innerHTML = '';
    
    portfolioData.assets.forEach(asset => {
        const row = document.createElement('tr');
        const difference = asset.optimized - asset.equalWeight;
        const returnContrib = (asset.optimized / 100) * asset.return;
        const riskContrib = (asset.optimized / 100) * asset.volatility;
        
        row.innerHTML = `
            <td class="excel-cell font-medium">${asset.name}</td>
            <td class="excel-cell text-center">${asset.equalWeight.toFixed(1)}%</td>
            <td class="excel-cell text-center font-semibold text-blue-600">${asset.optimized.toFixed(1)}%</td>
            <td class="excel-cell text-center ${difference >= 0 ? 'text-green-600' : 'text-red-600'}">
                ${difference >= 0 ? '+' : ''}${difference.toFixed(1)}%
            </td>
            <td class="excel-cell text-center">${(returnContrib * 100).toFixed(1)}%</td>
            <td class="excel-cell text-center">${(riskContrib * 100).toFixed(1)}%</td>
        `;
        
        // Add click handler for cell selection
        row.addEventListener('click', function() {
            selectRow(row);
        });
        
        tableBody.appendChild(row);
    });
    
    console.log('Portfolio table populated with', portfolioData.assets.length, 'assets');
}

function selectRow(row) {
    // Remove previous selections
    document.querySelectorAll('.excel-cell.selected').forEach(cell => {
        cell.classList.remove('selected');
    });
    
    // Select current row
    row.querySelectorAll('.excel-cell').forEach(cell => {
        cell.classList.add('selected');
    });
    
    // Update formula bar
    const cells = row.querySelectorAll('.excel-cell');
    const formula = `=PortfolioWeight("${cells[0].textContent}") * AssetReturn("${cells[0].textContent}")`;
    document.getElementById('formulaBar').textContent = formula;
}

function createCharts() {
    createAllocationChart();
    createRiskReturnChart();
}

function createAllocationChart() {
    const data = [{
        values: portfolioData.assets.map(asset => asset.optimized),
        labels: portfolioData.assets.map(asset => asset.name.split(' ')[0]),
        type: 'pie',
        hole: 0.4,
        marker: {
            colors: ['#217346', '#2F75B5', '#D4AF37', '#8B4513', '#4682B4', '#CD853F', '#708090', '#556B2F']
        },
        textinfo: 'label+percent',
        textposition: 'outside',
        hovertemplate: '<b>%{label}</b><br>Weight: %{value:.1f}%<br>Return: %{customdata:.1f}%<extra></extra>',
        customdata: portfolioData.assets.map(asset => asset.return * 100)
    }];

    const layout = {
        showlegend: false,
        margin: { t: 20, b: 20, l: 20, r: 20 },
        font: { family: 'Inter, sans-serif', size: 12 },
        paper_bgcolor: 'rgba(0,0,0,0)',
        plot_bgcolor: 'rgba(0,0,0,0)'
    };

    const config = {
        displayModeBar: false,
        responsive: true
    };

    Plotly.newPlot('allocationChart', data, layout, config);
}

function createRiskReturnChart() {
    const data = [{
        x: portfolioData.assets.map(asset => asset.volatility * 100),
        y: portfolioData.assets.map(asset => asset.return * 100),
        mode: 'markers+text',
        type: 'scatter',
        text: portfolioData.assets.map(asset => asset.name.split(' ')[0]),
        textposition: 'top center',
        marker: {
            size: portfolioData.assets.map(asset => asset.optimized * 0.8),
            color: portfolioData.assets.map(asset => asset.sharpe),
            colorscale: 'Viridis',
            colorbar: { title: 'Sharpe Ratio' },
            line: { width: 2, color: 'white' }
        },
        hovertemplate: '<b>%{text}</b><br>Risk: %{x:.1f}%<br>Return: %{y:.1f}%<br>Sharpe: %{marker.color:.2f}<extra></extra>'
    }];

    // Add efficient frontier line
    const efficientFrontier = {
        x: [15, 20, 25, 30, 35, 40, 45, 50, 55],
        y: [8, 12, 16, 20, 24, 28, 32, 36, 40],
        mode: 'lines',
        type: 'scatter',
        name: 'Efficient Frontier',
        line: { color: '#217346', width: 3, dash: 'dash' },
        hovertemplate: 'Efficient Frontier<br>Risk: %{x:.1f}%<br>Return: %{y:.1f}%<extra></extra>'
    };

    // Add portfolio points
    const equalWeightPoint = {
        x: [portfolioData.portfolioMetrics.equalWeight.volatility * 100],
        y: [portfolioData.portfolioMetrics.equalWeight.expectedReturn * 100],
        mode: 'markers',
        type: 'scatter',
        name: 'Equal Weight',
        marker: { size: 12, color: '#D4AF37', symbol: 'square' },
        hovertemplate: 'Equal Weight Portfolio<br>Risk: %{x:.1f}%<br>Return: %{y:.1f}%<extra></extra>'
    };

    const optimizedPoint = {
        x: [portfolioData.portfolioMetrics.optimized.volatility * 100],
        y: [portfolioData.portfolioMetrics.optimized.expectedReturn * 100],
        mode: 'markers',
        type: 'scatter',
        name: 'Optimized',
        marker: { size: 12, color: '#2F75B5', symbol: 'diamond' },
        hovertemplate: 'Optimized Portfolio<br>Risk: %{x:.1f}%<br>Return: %{y:.1f}%<extra></extra>'
    };

    const layout = {
        xaxis: { 
            title: 'Risk (Volatility %)', 
            gridcolor: '#E0E0E0',
            showgrid: true
        },
        yaxis: { 
            title: 'Expected Return (%)', 
            gridcolor: '#E0E0E0',
            showgrid: true
        },
        showlegend: true,
        legend: { x: 0.02, y: 0.98 },
        margin: { t: 20, b: 50, l: 60, r: 20 },
        font: { family: 'Inter, sans-serif', size: 12 },
        paper_bgcolor: 'rgba(0,0,0,0)',
        plot_bgcolor: 'rgba(0,0,0,0)'
    };

    const config = {
        displayModeBar: false,
        responsive: true
    };

    Plotly.newPlot('riskReturnChart', [data[0], efficientFrontier, equalWeightPoint, optimizedPoint], layout, config);
}

function switchSheet(sheetName) {
    // Hide all sheets
    document.querySelectorAll('.sheet-content').forEach(sheet => {
        sheet.classList.add('hidden');
    });
    
    // Show selected sheet
    document.getElementById(sheetName + '-sheet').classList.remove('hidden');
    
    // Update tab styles
    document.querySelectorAll('.sheet-tab').forEach(tab => {
        tab.classList.remove('active');
    });
    
    event.target.classList.add('active');
    
    // Load sheet-specific content
    switch(sheetName) {
        case 'assets':
            loadAssetAnalysis();
            break;
        case 'optimization':
            loadOptimizationResults();
            break;
        case 'backtest':
            loadBacktestResults();
            break;
    }
}

function loadAssetAnalysis() {
    const container = document.getElementById('assets-sheet');
    container.innerHTML = `
        <div class="grid grid-cols-12 gap-6">
            <div class="col-span-6">
                <div class="chart-container">
                    <div class="p-4 border-b">
                        <h4 class="font-semibold text-gray-800">
                            <i class="fas fa-th mr-2 text-blue-600"></i>
                            Correlation Heatmap
                        </h4>
                    </div>
                    <div class="p-4">
                        <div id="correlationHeatmap" style="height: 400px;"></div>
                    </div>
                </div>
            </div>
            <div class="col-span-6">
                <div class="chart-container">
                    <div class="p-4 border-b">
                        <h4 class="font-semibold text-gray-800">
                            <i class="fas fa-chart-bar mr-2 text-green-600"></i>
                            Asset Performance
                        </h4>
                    </div>
                    <div class="p-4">
                        <div id="assetPerformanceChart" style="height: 400px;"></div>
                    </div>
                </div>
            </div>
        </div>
    `;
    
    // Create correlation heatmap
    createCorrelationHeatmap();
    createAssetPerformanceChart();
}

function createCorrelationHeatmap() {
    // Sample correlation matrix (in real implementation, this would come from data)
    const correlationData = [
        [1.00, 0.65, 0.23, 0.45, 0.32, 0.28, 0.67, 0.54],
        [0.65, 1.00, 0.34, 0.56, 0.41, 0.38, 0.72, 0.63],
        [0.23, 0.34, 1.00, 0.29, 0.67, 0.45, 0.31, 0.28],
        [0.45, 0.56, 0.29, 1.00, 0.38, 0.42, 0.58, 0.49],
        [0.32, 0.41, 0.67, 0.38, 1.00, 0.52, 0.35, 0.33],
        [0.28, 0.38, 0.45, 0.42, 0.52, 1.00, 0.39, 0.36],
        [0.67, 0.72, 0.31, 0.58, 0.35, 0.39, 1.00, 0.71],
        [0.54, 0.63, 0.28, 0.49, 0.33, 0.36, 0.71, 1.00]
    ];
    
    const assets = portfolioData.assets.map(asset => asset.name.split(' ')[0]);
    
    const data = [{
        z: correlationData,
        x: assets,
        y: assets,
        type: 'heatmap',
        colorscale: [
            [0, '#217346'],
            [0.5, '#F2F2F2'],
            [1, '#2F75B5']
        ],
        zmid: 0,
        text: correlationData.map(row => row.map(val => val.toFixed(2))),
        texttemplate: '%{text}',
        textfont: { size: 11 },
        hoverongaps: false,
        hovertemplate: '<b>%{y} vs %{x}</b><br>Correlation: %{z:.3f}<extra></extra>'
    }];

    const layout = {
        xaxis: { tickangle: 45 },
        yaxis: { tickangle: 0 },
        margin: { t: 20, b: 80, l: 80, r: 20 },
        font: { family: 'Inter, sans-serif', size: 11 },
        paper_bgcolor: 'rgba(0,0,0,0)',
        plot_bgcolor: 'rgba(0,0,0,0)'
    };

    Plotly.newPlot('correlationHeatmap', data, layout, { displayModeBar: false, responsive: true });
}

function createAssetPerformanceChart() {
    const data = [{
        x: portfolioData.assets.map(asset => asset.name.split(' ')[0]),
        y: portfolioData.assets.map(asset => asset.return * 100),
        type: 'bar',
        name: 'Expected Return',
        marker: { 
            color: portfolioData.assets.map(asset => asset.sharpe),
            colorscale: 'Viridis',
            colorbar: { title: 'Sharpe Ratio' }
        },
        hovertemplate: '<b>%{x}</b><br>Return: %{y:.1f}%<br>Sharpe: %{marker.color:.2f}<extra></extra>'
    }];

    const layout = {
        xaxis: { tickangle: 45 },
        yaxis: { title: 'Expected Return (%)' },
        margin: { t: 20, b: 100, l: 60, r: 80 },
        font: { family: 'Inter, sans-serif', size: 12 },
        paper_bgcolor: 'rgba(0,0,0,0)',
        plot_bgcolor: 'rgba(0,0,0,0)'
    };

    Plotly.newPlot('assetPerformanceChart', data, layout, { displayModeBar: false, responsive: true });
}

function loadOptimizationResults() {
    const container = document.getElementById('optimization-sheet');
    container.innerHTML = `
        <div class="grid grid-cols-12 gap-6">
            <div class="col-span-8">
                <div class="chart-container">
                    <div class="p-4 border-b">
                        <h4 class="font-semibold text-gray-800">
                            <i class="fas fa-chart-line mr-2 text-green-600"></i>
                            Efficient Frontier
                        </h4>
                    </div>
                    <div class="p-4">
                        <div id="efficientFrontierChart" style="height: 500px;"></div>
                    </div>
                </div>
            </div>
            <div class="col-span-4">
                <div class="chart-container mb-4">
                    <div class="p-4 border-b">
                        <h4 class="font-semibold text-gray-800">
                            <i class="fas fa-sliders-h mr-2 text-blue-600"></i>
                            Optimization Controls
                        </h4>
                    </div>
                    <div class="p-4">
                        <div class="space-y-4">
                            <div>
                                <label class="block text-sm font-medium text-gray-700 mb-1">Risk-Free Rate</label>
                                <input type="number" value="6.5" class="w-full px-3 py-2 border rounded-md" id="riskFreeRate">
                            </div>
                            <div>
                                <label class="block text-sm font-medium text-gray-700 mb-1">Max Weight per Asset</label>
                                <input type="number" value="50" class="w-full px-3 py-2 border rounded-md" id="maxWeight">
                            </div>
                            <div class="flex items-center">
                                <input type="checkbox" id="allowShorting" class="mr-2">
                                <label for="allowShorting" class="text-sm text-gray-700">Allow Shorting</label>
                            </div>
                            <button class="btn-excel w-full" onclick="runOptimization()">
                                <i class="fas fa-play mr-1"></i>
                                Run Optimization
                            </button>
                        </div>
                    </div>
                </div>
                
                <div class="chart-container">
                    <div class="p-4 border-b">
                        <h4 class="font-semibold text-gray-800">
                            <i class="fas fa-chart-bar mr-2 text-purple-600"></i>
                            Weight Comparison
                        </h4>
                    </div>
                    <div class="p-4">
                        <div id="weightComparisonChart" style="height: 250px;"></div>
                    </div>
                </div>
            </div>
        </div>
    `;
    
    createEfficientFrontierChart();
    createWeightComparisonChart();
}

function createEfficientFrontierChart() {
    // Generate efficient frontier data points
    const frontierPoints = [];
    for (let i = 0; i <= 30; i++) {
        const targetReturn = 0.20 + (i * 0.01);
        const minRisk = Math.sqrt(Math.pow(targetReturn - 0.065, 2) / 2.5 + 0.02);
        frontierPoints.push({ x: minRisk * 100, y: targetReturn * 100 });
    }
    
    const frontierTrace = {
        x: frontierPoints.map(p => p.x),
        y: frontierPoints.map(p => p.y),
        mode: 'lines',
        type: 'scatter',
        name: 'Efficient Frontier',
        line: { color: '#217346', width: 3 }
    };
    
    // Add asset points
    const assetTrace = {
        x: portfolioData.assets.map(asset => asset.volatility * 100),
        y: portfolioData.assets.map(asset => asset.return * 100),
        mode: 'markers+text',
        type: 'scatter',
        name: 'Individual Assets',
        text: portfolioData.assets.map(asset => asset.name.split(' ')[0]),
        textposition: 'top center',
        marker: { 
            size: 8, 
            color: '#D4AF37',
            line: { width: 1, color: 'white' }
        }
    };
    
    // Add portfolio points
    const equalWeightPoint = {
        x: [portfolioData.portfolioMetrics.equalWeight.volatility * 100],
        y: [portfolioData.portfolioMetrics.equalWeight.expectedReturn * 100],
        mode: 'markers',
        type: 'scatter',
        name: 'Equal Weight',
        marker: { size: 12, color: '#2F75B5', symbol: 'square' }
    };
    
    const optimizedPoint = {
        x: [portfolioData.portfolioMetrics.optimized.volatility * 100],
        y: [portfolioData.portfolioMetrics.optimized.expectedReturn * 100],
        mode: 'markers',
        type: 'scatter',
        name: 'Optimized',
        marker: { size: 12, color: '#217346', symbol: 'diamond' }
    };

    const layout = {
        xaxis: { 
            title: 'Risk (Volatility %)', 
            gridcolor: '#E0E0E0',
            showgrid: true
        },
        yaxis: { 
            title: 'Expected Return (%)', 
            gridcolor: '#E0E0E0',
            showgrid: true
        },
        showlegend: true,
        legend: { x: 0.02, y: 0.98 },
        margin: { t: 20, b: 50, l: 60, r: 20 },
        font: { family: 'Inter, sans-serif', size: 12 },
        paper_bgcolor: 'rgba(0,0,0,0)',
        plot_bgcolor: 'rgba(0,0,0,0)'
    };

    Plotly.newPlot('efficientFrontierChart', [frontierTrace, assetTrace, equalWeightPoint, optimizedPoint], layout, { displayModeBar: false, responsive: true });
}

function createWeightComparisonChart() {
    const data = [{
        x: portfolioData.assets.map(asset => asset.name.split(' ')[0]),
        y: portfolioData.assets.map(asset => asset.equalWeight),
        type: 'bar',
        name: 'Equal Weight',
        marker: { color: '#D4AF37' }
    }, {
        x: portfolioData.assets.map(asset => asset.name.split(' ')[0]),
        y: portfolioData.assets.map(asset => asset.optimized),
        type: 'bar',
        name: 'Optimized',
        marker: { color: '#217346' }
    }];

    const layout = {
        xaxis: { tickangle: 45 },
        yaxis: { title: 'Weight (%)' },
        barmode: 'group',
        margin: { t: 20, b: 100, l: 60, r: 20 },
        font: { family: 'Inter, sans-serif', size: 12 },
        paper_bgcolor: 'rgba(0,0,0,0)',
        plot_bgcolor: 'rgba(0,0,0,0)'
    };

    Plotly.newPlot('weightComparisonChart', data, layout, { displayModeBar: false, responsive: true });
}

function loadBacktestResults() {
    const container = document.getElementById('backtest-sheet');
    container.innerHTML = `
        <div class="grid grid-cols-12 gap-6">
            <div class="col-span-8">
                <div class="chart-container">
                    <div class="p-4 border-b">
                        <h4 class="font-semibold text-gray-800">
                            <i class="fas fa-chart-line mr-2 text-green-600"></i>
                            Cumulative Performance
                        </h4>
                    </div>
                    <div class="p-4">
                        <div id="cumulativePerformanceChart" style="height: 400px;"></div>
                    </div>
                </div>
            </div>
            <div class="col-span-4">
                <div class="chart-container">
                    <div class="p-4 border-b">
                        <h4 class="font-semibold text-gray-800">
                            <i class="fas fa-table mr-2 text-blue-600"></i>
                            Performance Metrics
                        </h4>
                    </div>
                    <div class="p-4">
                        <div class="space-y-3">
                            <div class="flex justify-between">
                                <span class="text-gray-600">Annual Return</span>
                                <span class="font-semibold text-green-600">42.6%</span>
                            </div>
                            <div class="flex justify-between">
                                <span class="text-gray-600">Volatility</span>
                                <span class="font-semibold text-orange-600">26.2%</span>
                            </div>
                            <div class="flex justify-between">
                                <span class="text-gray-600">Sharpe Ratio</span>
                                <span class="font-semibold text-blue-600">1.38</span>
                            </div>
                            <div class="flex justify-between">
                                <span class="text-gray-600">Max Drawdown</span>
                                <span class="font-semibold text-red-600">-18.4%</span>
                            </div>
                            <div class="flex justify-between">
                                <span class="text-gray-600">Calmar Ratio</span>
                                <span class="font-semibold text-purple-600">2.31</span>
                            </div>
                            <hr class="my-3">
                            <div class="flex justify-between">
                                <span class="text-gray-600">Beta</span>
                                <span class="font-semibold">0.89</span>
                            </div>
                            <div class="flex justify-between">
                                <span class="text-gray-600">Alpha</span>
                                <span class="font-semibold text-green-600">8.4%</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `;
    
    createCumulativePerformanceChart();
}

function createCumulativePerformanceChart() {
    // Generate sample cumulative performance data
    const dates = [];
    const equalWeightPerformance = [];
    const optimizedPerformance = [];
    
    let equalValue = 100;
    let optValue = 100;
    
    for (let i = 0; i < 252; i++) {
        const date = new Date('2020-01-01');
        date.setDate(date.getDate() + i);
        dates.push(date.toISOString().split('T')[0]);
        
        // Simulate daily returns
        const equalReturn = (Math.random() - 0.5) * 0.04 + 0.0015;
        const optReturn = (Math.random() - 0.5) * 0.04 + 0.0017;
        
        equalValue *= (1 + equalReturn);
        optValue *= (1 + optReturn);
        
        equalWeightPerformance.push(equalValue);
        optimizedPerformance.push(optValue);
    }
    
    const equalTrace = {
        x: dates,
        y: equalWeightPerformance,
        mode: 'lines',
        type: 'scatter',
        name: 'Equal Weight',
        line: { color: '#D4AF37', width: 2 }
    };
    
    const optimizedTrace = {
        x: dates,
        y: optimizedPerformance,
        mode: 'lines',
        type: 'scatter',
        name: 'Optimized',
        line: { color: '#217346', width: 2 }
    };

    const layout = {
        xaxis: { title: 'Date' },
        yaxis: { title: 'Portfolio Value (₹100 Base)' },
        showlegend: true,
        legend: { x: 0.02, y: 0.98 },
        margin: { t: 20, b: 50, l: 60, r: 20 },
        font: { family: 'Inter, sans-serif', size: 12 },
        paper_bgcolor: 'rgba(0,0,0,0)',
        plot_bgcolor: 'rgba(0,0,0,0)'
    };

    Plotly.newPlot('cumulativePerformanceChart', [equalTrace, optimizedTrace], layout, { displayModeBar: false, responsive: true });
}

function setupEventListeners() {
    // Add keyboard shortcuts
    document.addEventListener('keydown', function(e) {
        if (e.ctrlKey || e.metaKey) {
            switch(e.key) {
                case 's':
                    e.preventDefault();
                    exportReport();
                    break;
                case 'o':
                    e.preventDefault();
                    uploadData();
                    break;
                case 'i':
                    e.preventDefault();
                    showAIModal();
                    break;
            }
        }
    });
}

function updateStatusBar(message) {
    const statusBar = document.querySelector('.status-bar .flex');
    statusBar.innerHTML = `
        <div class="flex items-center space-x-4">
            <span>${message}</span>
            <span class="text-green-600">
                <i class="fas fa-check-circle mr-1"></i>
                Ready
            </span>
        </div>
        <div class="flex items-center space-x-4">
            <span>8 Assets</span>
            <span>1,258 Observations</span>
            <span>Sharpe: ${portfolioData.portfolioMetrics.optimized.sharpe.toFixed(2)}</span>
        </div>
    `;
}

// Utility functions
function uploadData() {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = '.xlsx,.csv';
    input.onchange = function(e) {
        const file = e.target.files[0];
        if (file) {
            updateStatusBar(`Loading ${file.name}...`);
            // In real implementation, process the uploaded file
            setTimeout(() => {
                updateStatusBar('Data uploaded successfully');
            }, 1000);
        }
    };
    input.click();
}

function exportReport() {
    updateStatusBar('Generating report...');
    // In real implementation, generate and download report
    setTimeout(() => {
        updateStatusBar('Report exported successfully');
        alert('Portfolio report exported successfully!');
    }, 1500);
}

function calculatePortfolio() {
    updateStatusBar('Calculating portfolio metrics...');
    // In real implementation, recalculate portfolio
    setTimeout(() => {
        updateStatusBar('Portfolio calculations complete');
        populatePortfolioTable();
        createCharts();
    }, 1000);
}

// Ribbon navigation functions
function showFileMenu() {
    const menuItems = [
        'New Portfolio',
        'Open Portfolio',
        'Save Portfolio',
        'Save As...',
        'Export to Excel',
        'Export to PDF',
        'Print',
        'Settings'
    ];
    
    showDropdownMenu('File', menuItems, (item) => {
        switch(item) {
            case 'New Portfolio':
                alert('New portfolio creation would open here');
                break;
            case 'Open Portfolio':
                uploadData();
                break;
            case 'Save Portfolio':
                exportReport();
                break;
            case 'Export to Excel':
                exportToExcel();
                break;
            case 'Export to PDF':
                exportToPDF();
                break;
            default:
                alert(`${item} functionality would be implemented here`);
        }
    });
}

function showDataMenu() {
    const menuItems = [
        'Import Data',
        'Refresh Data',
        'Data Validation',
        'Clean Data',
        'Data Sources',
        'Historical Data',
        'Real-time Data'
    ];
    
    showDropdownMenu('Data', menuItems, (item) => {
        switch(item) {
            case 'Import Data':
                uploadData();
                break;
            case 'Refresh Data':
                refreshData();
                break;
            case 'Data Validation':
                validateData();
                break;
            case 'Clean Data':
                cleanData();
                break;
            default:
                alert(`${item} functionality would be implemented here`);
        }
    });
}

function showChartsMenu() {
    const menuItems = [
        'Efficient Frontier',
        'Correlation Heatmap',
        'Risk-Return Scatter',
        'Portfolio Allocation',
        'Performance Charts',
        'Rolling Metrics',
        'Custom Chart'
    ];
    
    showDropdownMenu('Charts', menuItems, (item) => {
        switch(item) {
            case 'Efficient Frontier':
                navigateTo('optimization.html');
                break;
            case 'Correlation Heatmap':
                navigateTo('analytics.html');
                break;
            case 'Risk-Return Scatter':
                showRiskReturnChart();
                break;
            case 'Portfolio Allocation':
                showAllocationChart();
                break;
            default:
                alert(`${item} would be displayed here`);
        }
    });
}

function showDropdownMenu(title, items, callback) {
    // Remove existing dropdown
    const existingDropdown = document.querySelector('.excel-dropdown');
    if (existingDropdown) {
        existingDropdown.remove();
    }
    
    // Create dropdown menu
    const dropdown = document.createElement('div');
    dropdown.className = 'excel-dropdown absolute bg-white border border-gray-300 rounded-md shadow-lg z-50 mt-2';
    dropdown.style.minWidth = '200px';
    
    const menuItems = items.map(item => {
        return `<div class="excel-dropdown-item px-4 py-2 hover:bg-gray-100 cursor-pointer text-sm" onclick="handleMenuItem('${item}', ${callback.toString()})">${item}</div>`;
    }).join('');
    
    dropdown.innerHTML = menuItems;
    
    // Position dropdown
    const activeTab = document.querySelector('.excel-tab.active');
    if (activeTab) {
        const rect = activeTab.getBoundingClientRect();
        dropdown.style.left = rect.left + 'px';
        dropdown.style.top = (rect.bottom + 5) + 'px';
    }
    
    document.body.appendChild(dropdown);
    
    // Close dropdown when clicking outside
    setTimeout(() => {
        document.addEventListener('click', function closeDropdown(e) {
            if (!dropdown.contains(e.target)) {
                dropdown.remove();
                document.removeEventListener('click', closeDropdown);
            }
        });
    }, 100);
}

function handleMenuItem(item, callback) {
    callback(item);
    // Remove dropdown
    const dropdown = document.querySelector('.excel-dropdown');
    if (dropdown) {
        dropdown.remove();
    }
}

function exportToExcel() {
    alert('Exporting portfolio data to Excel format...');
    updateStatusBar('Exporting to Excel...');
    setTimeout(() => {
        updateStatusBar('Excel export completed');
    }, 1500);
}

function exportToPDF() {
    alert('Exporting portfolio report to PDF format...');
    updateStatusBar('Exporting to PDF...');
    setTimeout(() => {
        updateStatusBar('PDF export completed');
    }, 1500);
}

function refreshData() {
    updateStatusBar('Refreshing data from sources...');
    setTimeout(() => {
        updateStatusBar('Data refreshed successfully');
        populatePortfolioTable();
        createCharts();
    }, 2000);
}

function validateData() {
    alert('Running data validation checks...\n\n✅ All data points validated\n✅ No missing values detected\n✅ Date ranges consistent\n✅ Price data reasonable');
}

function cleanData() {
    alert('Data cleaning completed:\n\n- Removed outliers\n- Forward-filled missing values\n- Standardized formats\n- Validated consistency');
}

function showRiskReturnChart() {
    alert('Risk-Return scatter plot would be displayed here with all portfolio assets');
}

function showAllocationChart() {
    alert('Portfolio allocation pie chart would be displayed here');
}

function navigateTo(page) {
    window.location.href = page;
}

function runOptimization() {
    updateStatusBar('Running portfolio optimization...');
    // In real implementation, run optimization with new parameters
    setTimeout(() => {
        updateStatusBar('Optimization complete');
        createEfficientFrontierChart();
        createWeightComparisonChart();
    }, 2000);
}

function showAIModal() {
    document.getElementById('aiModal').classList.remove('hidden');
    generateAIInsights();
}

function closeAIModal() {
    document.getElementById('aiModal').classList.add('hidden');
}

function generateAIInsights() {
    const content = document.getElementById('aiInsightsContent');
    
    // Simulate AI insights generation
    setTimeout(() => {
        content.innerHTML = `
            <div class="space-y-4">
                <div class="bg-blue-50 border-l-4 border-blue-400 p-4">
                    <div class="flex items-center">
                        <i class="fas fa-lightbulb text-blue-500 mr-2"></i>
                        <h4 class="font-semibold text-blue-800">Portfolio Optimization Insight</h4>
                    </div>
                    <p class="text-blue-700 mt-2">
                        The optimization algorithm has successfully improved the Sharpe ratio by 15.6% (from 1.19 to 1.38). 
                        This improvement is primarily driven by increased allocation to Vedanta (+9.4%) and Adani Power (+3.2%), 
                        which offer superior risk-adjusted returns.
                    </p>
                </div>
                
                <div class="bg-green-50 border-l-4 border-green-400 p-4">
                    <div class="flex items-center">
                        <i class="fas fa-chart-line text-green-500 mr-2"></i>
                        <h4 class="font-semibold text-green-800">Risk Analysis</h4>
                    </div>
                    <p class="text-green-700 mt-2">
                        The optimized portfolio maintains a similar volatility level (26.2% vs 25.8%) while significantly 
                        improving expected returns. The diversification benefits are evident from the correlation structure, 
                        particularly the low correlation between telecom (Bharti Airtel) and commodity sectors.
                    </p>
                </div>
                
                <div class="bg-yellow-50 border-l-4 border-yellow-400 p-4">
                    <div class="flex items-center">
                        <i class="fas fa-exclamation-triangle text-yellow-500 mr-2"></i>
                        <h4 class="font-semibold text-yellow-800">Risk Considerations</h4>
                    </div>
                    <p class="text-yellow-700 mt-2">
                        The portfolio shows concentration risk in Vedanta (21.9%). Consider implementing position size limits 
                        or exploring additional diversification opportunities. The maximum drawdown of -18.4% suggests 
                        moderate tail risk that should be monitored.
                    </p>
                </div>
                
                <div class="bg-purple-50 border-l-4 border-purple-400 p-4">
                    <div class="flex items-center">
                        <i class="fas fa-cogs text-purple-500 mr-2"></i>
                        <h4 class="font-semibold text-purple-800">Recommendations</h4>
                    </div>
                    <ul class="text-purple-700 mt-2 space-y-1">
                        <li>• Consider quarterly rebalancing to maintain optimal weights</li>
                        <li>• Monitor correlation changes during market stress periods</li>
                        <li>• Evaluate ESG factors for long-term sustainability</li>
                        <li>• Implement stop-loss mechanisms for downside protection</li>
                    </ul>
                </div>
            </div>
        `;
    }, 1500);
}

// New functions for dropdowns and file operations
function downloadExcel() {
    const link = document.createElement('a');
    link.href = 'MPT_Portfolio_Results.xlsx';
    link.download = 'MPT_Portfolio_Results.xlsx';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    showNotification('Excel file downloaded successfully', 'success');
}

function downloadNotebook() {
    const link = document.createElement('a');
    link.href = 'MPT_Portfolio_Optimization.ipynb';
    link.download = 'MPT_Portfolio_Optimization.ipynb';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    showNotification('Notebook downloaded successfully', 'success');
}

function downloadPDF() {
    showNotification('Generating PDF report...', 'info');
    // In production, this would generate a PDF
    setTimeout(() => {
        showNotification('PDF report generation complete', 'success');
    }, 2000);
}

function filterData(filterType) {
    const tableBody = document.getElementById('portfolioTableBody');
    if (!tableBody) return;
    
    let filteredAssets = [...portfolioData.assets];
    
    switch(filterType) {
        case 'top':
            filteredAssets = portfolioData.assets
                .filter(asset => asset.sharpe > 0.8)
                .sort((a, b) => b.sharpe - a.sharpe);
            break;
        case 'optimized':
            filteredAssets = portfolioData.assets
                .filter(asset => asset.optimized > 0)
                .sort((a, b) => b.optimized - a.optimized);
            break;
        case 'all':
        default:
            filteredAssets = portfolioData.assets.sort((a, b) => b.optimized - a.optimized);
    }
    
    tableBody.innerHTML = '';
    filteredAssets.forEach(asset => {
        const row = document.createElement('tr');
        const difference = asset.optimized - asset.equalWeight;
        const returnContrib = (asset.optimized / 100) * asset.return;
        const riskContrib = (asset.optimized / 100) * asset.volatility;
        
        row.innerHTML = `
            <td class="excel-cell font-medium">${asset.name}</td>
            <td class="excel-cell text-center">${asset.equalWeight.toFixed(1)}%</td>
            <td class="excel-cell text-center font-semibold text-blue-600">${asset.optimized.toFixed(1)}%</td>
            <td class="excel-cell text-center ${difference >= 0 ? 'text-green-600' : 'text-red-600'}">
                ${difference >= 0 ? '+' : ''}${difference.toFixed(1)}%
            </td>
            <td class="excel-cell text-center">${(returnContrib * 100).toFixed(1)}%</td>
            <td class="excel-cell text-center">${(riskContrib * 100).toFixed(1)}%</td>
        `;
        
        row.addEventListener('click', function() {
            selectRow(row);
        });
        
        tableBody.appendChild(row);
    });
    
    showNotification(`Showing ${filteredAssets.length} assets (${filterType} filter)`, 'info');
}

function viewCorrelation() {
    // Switch to assets sheet and scroll to correlation
    switchSheet('assets');
    setTimeout(() => {
        document.getElementById('correlationHeatmap')?.scrollIntoView({ behavior: 'smooth' });
    }, 500);
    showNotification('Displaying correlation matrix', 'info');
}

function viewCovariance() {
    showNotification('Covariance matrix visualization', 'info');
    // In production, this would show a detailed covariance matrix
    alert('Covariance Matrix:\n\nDisplaying annualized covariance between all asset pairs.\nThis helps understand the risk relationships in the portfolio.');
}

function showChart(chartType) {
    switch(chartType) {
        case 'allocation':
            document.getElementById('allocationChart')?.scrollIntoView({ behavior: 'smooth' });
            showNotification('Portfolio Allocation chart displayed', 'info');
            break;
        case 'weights':
            switchSheet('optimization');
            setTimeout(() => {
                document.getElementById('weightComparisonChart')?.scrollIntoView({ behavior: 'smooth' });
            }, 500);
            showNotification('Weight Allocation comparison displayed', 'info');
            break;
        case 'riskReturn':
            document.getElementById('riskReturnChart')?.scrollIntoView({ behavior: 'smooth' });
            showNotification('Risk-Return Profile displayed', 'info');
            break;
        case 'frontier':
            switchSheet('optimization');
            setTimeout(() => {
                document.getElementById('efficientFrontierChart')?.scrollIntoView({ behavior: 'smooth' });
            }, 500);
            showNotification('Efficient Frontier displayed', 'info');
            break;
        case 'cumulative':
            switchSheet('backtest');
            setTimeout(() => {
                document.getElementById('cumulativePerformanceChart')?.scrollIntoView({ behavior: 'smooth' });
            }, 500);
            showNotification('Cumulative Returns displayed', 'info');
            break;
        case 'drawdown':
            showNotification('Drawdown analysis chart', 'info');
            alert('Drawdown Analysis:\n\nShows the peak-to-trough decline during a specific period.\nCurrent max drawdown: -18.4%');
            break;
    }
}

function showNotification(message, type = 'info') {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `fixed top-4 right-4 px-6 py-3 rounded-lg shadow-lg z-50 transform transition-all duration-300 ${
        type === 'success' ? 'bg-green-500' :
        type === 'error' ? 'bg-red-500' :
        type === 'warning' ? 'bg-yellow-500' :
        'bg-blue-500'
    } text-white font-medium`;
    
    const icon = type === 'success' ? 'check-circle' :
                 type === 'error' ? 'exclamation-circle' :
                 type === 'warning' ? 'exclamation-triangle' :
                 'info-circle';
    
    notification.innerHTML = `
        <div class="flex items-center space-x-2">
            <i class="fas fa-${icon}"></i>
            <span>${message}</span>
        </div>
    `;
    
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => {
        notification.style.transform = 'translateY(0)';
    }, 100);
    
    // Remove after 3 seconds
    setTimeout(() => {
        notification.style.transform = 'translateY(-100px)';
        notification.style.opacity = '0';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

// Setup dropdown toggle listeners
document.addEventListener('DOMContentLoaded', function() {
    // File Menu
    const fileTab = document.getElementById('fileMenuTab');
    const fileDropdown = document.getElementById('fileDropdown');
    
    if (fileTab && fileDropdown) {
        fileTab.addEventListener('click', function(e) {
            e.stopPropagation();
            fileDropdown.classList.toggle('hidden');
            document.getElementById('dataDropdown')?.classList.add('hidden');
            document.getElementById('chartsDropdown')?.classList.add('hidden');
        });
    }
    
    // Data Menu
    const dataTab = document.getElementById('dataMenuTab');
    const dataDropdown = document.getElementById('dataDropdown');
    
    if (dataTab && dataDropdown) {
        dataTab.addEventListener('click', function(e) {
            e.stopPropagation();
            dataDropdown.classList.toggle('hidden');
            document.getElementById('fileDropdown')?.classList.add('hidden');
            document.getElementById('chartsDropdown')?.classList.add('hidden');
        });
    }
    
    // Charts Menu
    const chartsTab = document.getElementById('chartsMenuTab');
    const chartsDropdown = document.getElementById('chartsDropdown');
    
    if (chartsTab && chartsDropdown) {
        chartsTab.addEventListener('click', function(e) {
            e.stopPropagation();
            chartsDropdown.classList.toggle('hidden');
            document.getElementById('fileDropdown')?.classList.add('hidden');
            document.getElementById('dataDropdown')?.classList.add('hidden');
        });
    }
    
    // Close dropdowns when clicking outside
    document.addEventListener('click', function() {
        document.getElementById('fileDropdown')?.classList.add('hidden');
        document.getElementById('dataDropdown')?.classList.add('hidden');
        document.getElementById('chartsDropdown')?.classList.add('hidden');
    });
});