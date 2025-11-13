// Portfolio Optimization Engine
// Implements Modern Portfolio Theory calculations and optimizations

class PortfolioOptimizer {
    constructor() {
        this.assets = [];
        this.covarianceMatrix = [];
        this.expectedReturns = [];
        this.riskFreeRate = 0.065;
        this.constraints = {
            maxWeight: 0.5,
            minWeight: 0.0,
            allowShorting: false
        };
    }

    // Set portfolio data
    setAssets(assets) {
        this.assets = assets;
        this.expectedReturns = assets.map(asset => asset.return);
        this.calculateCovarianceMatrix();
    }

    // Calculate covariance matrix using actual data from MPT_Portfolio_Results.xlsx
    calculateCovarianceMatrix() {
        const n = this.assets.length;
        
        // Actual correlation matrix from Excel (Pearson correlation coefficients)
        const correlations = [
            [1.000000, 0.497949, 0.325438, 0.346583, 0.422301, 0.480391, 0.395273, 0.361663],
            [0.497949, 1.000000, 0.243963, 0.264754, 0.354927, 0.336948, 0.287192, 0.299514],
            [0.325438, 0.243963, 1.000000, 0.321095, 0.293780, 0.346452, 0.351465, 0.323677],
            [0.346583, 0.264754, 0.321095, 1.000000, 0.344800, 0.427588, 0.381492, 0.304669],
            [0.422301, 0.354927, 0.293780, 0.344800, 1.000000, 0.466841, 0.445119, 0.410390],
            [0.480391, 0.336948, 0.346452, 0.427588, 0.466841, 1.000000, 0.519096, 0.429605],
            [0.395273, 0.287192, 0.351465, 0.381492, 0.445119, 0.519096, 1.000000, 0.610016],
            [0.361663, 0.299514, 0.323677, 0.304669, 0.410390, 0.429605, 0.610016, 1.000000]
        ];

        // Use actual annualized covariance matrix from Excel (already calculated)
        // Daily covariances multiplied by 252 trading days
        this.covarianceMatrix = [
            [0.171953, 0.116137, 0.038384, 0.049018, 0.051587, 0.065891, 0.061666, 0.065957],
            [0.116137, 0.316343, 0.039028, 0.050788, 0.058807, 0.062686, 0.060770, 0.074089],
            [0.038384, 0.039028, 0.080901, 0.031149, 0.024616, 0.032595, 0.037610, 0.040490],
            [0.049018, 0.050788, 0.031149, 0.116327, 0.034643, 0.048239, 0.048952, 0.045701],
            [0.051587, 0.058807, 0.024616, 0.034643, 0.086781, 0.045490, 0.049332, 0.053170],
            [0.065891, 0.062686, 0.032595, 0.048239, 0.045490, 0.109410, 0.064598, 0.062496],
            [0.061666, 0.060770, 0.037610, 0.048952, 0.049332, 0.064598, 0.141540, 0.100934],
            [0.065957, 0.074089, 0.040490, 0.045701, 0.053170, 0.062496, 0.100934, 0.193424]
        ];
    }

    // Calculate portfolio expected return
    calculatePortfolioReturn(weights) {
        let portfolioReturn = 0;
        for (let i = 0; i < weights.length; i++) {
            portfolioReturn += weights[i] * this.expectedReturns[i];
        }
        return portfolioReturn;
    }

    // Calculate portfolio variance
    calculatePortfolioVariance(weights) {
        let variance = 0;
        const n = weights.length;
        
        for (let i = 0; i < n; i++) {
            for (let j = 0; j < n; j++) {
                variance += weights[i] * weights[j] * this.covarianceMatrix[i][j];
            }
        }
        return variance;
    }

    // Calculate portfolio standard deviation
    calculatePortfolioStdDev(weights) {
        return Math.sqrt(this.calculatePortfolioVariance(weights));
    }

    // Calculate Sharpe ratio
    calculateSharpeRatio(weights) {
        const portfolioReturn = this.calculatePortfolioReturn(weights);
        const portfolioStdDev = this.calculatePortfolioStdDev(weights);
        return (portfolioReturn - this.riskFreeRate) / portfolioStdDev;
    }

    // Generate random portfolio weights
    generateRandomWeights() {
        const n = this.assets.length;
        const weights = new Array(n).fill(0);
        let remaining = 1.0;
        
        for (let i = 0; i < n - 1; i++) {
            const weight = Math.random() * remaining;
            weights[i] = Math.min(weight, this.constraints.maxWeight);
            remaining -= weights[i];
        }
        weights[n - 1] = Math.min(remaining, this.constraints.maxWeight);
        
        // Normalize to ensure sum = 1
        const sum = weights.reduce((a, b) => a + b, 0);
        return weights.map(w => w / sum);
    }

    // Monte Carlo simulation
    runMonteCarloSimulation(numPortfolios = 2000) {
        const results = [];
        
        for (let i = 0; i < numPortfolios; i++) {
            const weights = this.generateRandomWeights();
            const portfolioReturn = this.calculatePortfolioReturn(weights);
            const portfolioStdDev = this.calculatePortfolioStdDev(weights);
            const sharpeRatio = this.calculateSharpeRatio(weights);
            
            results.push({
                weights: weights,
                return: portfolioReturn,
                volatility: portfolioStdDev,
                sharpe: sharpeRatio
            });
        }
        
        return results;
    }

    // Find maximum Sharpe ratio portfolio
    findMaxSharpePortfolio() {
        // Simplified optimization using grid search
        const numTrials = 1000;
        let bestSharpe = -Infinity;
        let bestWeights = null;
        
        for (let i = 0; i < numTrials; i++) {
            const weights = this.generateRandomWeights();
            const sharpe = this.calculateSharpeRatio(weights);
            
            if (sharpe > bestSharpe) {
                bestSharpe = sharpe;
                bestWeights = weights;
            }
        }
        
        return {
            weights: bestWeights,
            sharpe: bestSharpe,
            return: this.calculatePortfolioReturn(bestWeights),
            volatility: this.calculatePortfolioStdDev(bestWeights)
        };
    }

    // Find minimum variance portfolio
    findMinVariancePortfolio() {
        const numTrials = 1000;
        let minVariance = Infinity;
        let bestWeights = null;
        
        for (let i = 0; i < numTrials; i++) {
            const weights = this.generateRandomWeights();
            const variance = this.calculatePortfolioVariance(weights);
            
            if (variance < minVariance) {
                minVariance = variance;
                bestWeights = weights;
            }
        }
        
        return {
            weights: bestWeights,
            variance: minVariance,
            volatility: Math.sqrt(minVariance),
            return: this.calculatePortfolioReturn(bestWeights),
            sharpe: this.calculateSharpeRatio(bestWeights)
        };
    }

    // Calculate efficient frontier
    calculateEfficientFrontier(targetReturns) {
        const frontier = [];
        
        for (const targetReturn of targetReturns) {
            let minVariance = Infinity;
            let bestWeights = null;
            
            // Try multiple random portfolios to find minimum variance for target return
            for (let i = 0; i < 500; i++) {
                const weights = this.generateRandomWeights();
                const portfolioReturn = this.calculatePortfolioReturn(weights);
                
                // Check if return is close to target
                if (Math.abs(portfolioReturn - targetReturn) < 0.01) {
                    const variance = this.calculatePortfolioVariance(weights);
                    if (variance < minVariance) {
                        minVariance = variance;
                        bestWeights = weights;
                    }
                }
            }
            
            if (bestWeights) {
                frontier.push({
                    return: targetReturn,
                    volatility: Math.sqrt(minVariance),
                    weights: bestWeights
                });
            }
        }
        
        return frontier;
    }

    // Calculate risk contribution for each asset
    calculateRiskContributions(weights) {
        const portfolioStdDev = this.calculatePortfolioStdDev(weights);
        const contributions = [];
        
        for (let i = 0; i < weights.length; i++) {
            let marginalContribution = 0;
            for (let j = 0; j < weights.length; j++) {
                marginalContribution += weights[j] * this.covarianceMatrix[i][j];
            }
            marginalContribution /= portfolioStdDev;
            
            const riskContribution = weights[i] * marginalContribution;
            const percentContribution = riskContribution / portfolioStdDev;
            
            contributions.push({
                asset: this.assets[i],
                weight: weights[i],
                marginalContribution: marginalContribution,
                riskContribution: riskContribution,
                percentContribution: percentContribution
            });
        }
        
        return contributions;
    }

    // Calculate return contribution for each asset
    calculateReturnContributions(weights) {
        const contributions = [];
        
        for (let i = 0; i < weights.length; i++) {
            contributions.push({
                asset: this.assets[i],
                weight: weights[i],
                returnContribution: weights[i] * this.expectedReturns[i]
            });
        }
        
        return contributions;
    }

    // Backtest portfolio performance
    backtestPortfolio(weights, historicalReturns) {
        const results = {
            dailyReturns: [],
            cumulativeReturns: [1.0],
            dates: []
        };
        
        let cumulativeReturn = 1.0;
        
        for (let i = 0; i < historicalReturns.length; i++) {
            const dailyReturn = this.calculatePortfolioReturnForDay(weights, historicalReturns[i]);
            results.dailyReturns.push(dailyReturn);
            
            cumulativeReturn *= (1 + dailyReturn);
            results.cumulativeReturns.push(cumulativeReturn);
            
            // Calculate cumulative return up to this point
            results.dates.push(`Day ${i + 1}`);
        }
        
        // Calculate performance metrics
        const totalReturn = cumulativeReturn - 1;
        const annualizedReturn = Math.pow(cumulativeReturn, 252 / historicalReturns.length) - 1;
        const volatility = this.calculateVolatility(results.dailyReturns) * Math.sqrt(252);
        const sharpeRatio = (annualizedReturn - this.riskFreeRate) / volatility;
        const maxDrawdown = this.calculateMaxDrawdown(results.cumulativeReturns);
        
        return {
            ...results,
            totalReturn,
            annualizedReturn,
            volatility,
            sharpeRatio,
            maxDrawdown
        };
    }

    // Helper method to calculate portfolio return for a single day
    calculatePortfolioReturnForDay(weights, dailyReturns) {
        let portfolioReturn = 0;
        for (let i = 0; i < weights.length; i++) {
            portfolioReturn += weights[i] * dailyReturns[i];
        }
        return portfolioReturn;
    }

    // Calculate volatility of returns
    calculateVolatility(returns) {
        const mean = returns.reduce((sum, r) => sum + r, 0) / returns.length;
        const variance = returns.reduce((sum, r) => sum + Math.pow(r - mean, 2), 0) / returns.length;
        return Math.sqrt(variance);
    }

    // Calculate maximum drawdown
    calculateMaxDrawdown(cumulativeReturns) {
        let maxDrawdown = 0;
        let peak = cumulativeReturns[0];
        
        for (let i = 1; i < cumulativeReturns.length; i++) {
            if (cumulativeReturns[i] > peak) {
                peak = cumulativeReturns[i];
            }
            
            const drawdown = (peak - cumulativeReturns[i]) / peak;
            maxDrawdown = Math.max(maxDrawdown, drawdown);
        }
        
        return maxDrawdown;
    }

    // Generate portfolio insights
    generateInsights() {
        const maxSharpe = this.findMaxSharpePortfolio();
        const minVariance = this.findMinVariancePortfolio();
        const riskContributions = this.calculateRiskContributions(maxSharpe.weights);
        const returnContributions = this.calculateReturnContributions(maxSharpe.weights);
        
        return {
            maxSharpePortfolio: maxSharpe,
            minVariancePortfolio: minVariance,
            riskContributions: riskContributions,
            returnContributions: returnContributions,
            recommendations: this.generateRecommendations(maxSharpe, riskContributions)
        };
    }

    // Generate investment recommendations
    generateRecommendations(portfolio, riskContributions) {
        const recommendations = [];
        
        // Check concentration risk
        const maxWeight = Math.max(...portfolio.weights);
        if (maxWeight > 0.3) {
            recommendations.push({
                type: 'risk',
                message: `High concentration risk detected. Largest position is ${(maxWeight * 100).toFixed(1)}% of portfolio.`,
                action: 'Consider reducing position size or adding more diversification.'
            });
        }
        
        // Check for negative Sharpe ratio assets
        for (let i = 0; i < this.assets.length; i++) {
            if (this.assets[i].sharpe < 0 && portfolio.weights[i] > 0.05) {
                recommendations.push({
                    type: 'warning',
                    message: `${this.assets[i].name} has negative Sharpe ratio but significant allocation.`,
                    action: 'Review the inclusion of this asset in the portfolio.'
                });
            }
        }
        
        // Check portfolio efficiency
        if (portfolio.sharpe < 0.5) {
            recommendations.push({
                type: 'optimization',
                message: 'Portfolio Sharpe ratio is below market average.',
                action: 'Consider alternative asset allocation or risk management strategies.'
            });
        }
        
        return recommendations;
    }
}

// Monte Carlo simulation for stress testing
class MonteCarloSimulator {
    constructor(portfolioOptimizer) {
        this.optimizer = portfolioOptimizer;
    }

    // Run Monte Carlo simulation with different scenarios
    runStressTest(weights, numScenarios = 1000) {
        const scenarios = [];
        
        for (let i = 0; i < numScenarios; i++) {
            // Simulate stressed market conditions
            const stressedReturns = this.simulateStressedReturns();
            const stressedCovariance = this.simulateStressedCovariance();
            
            // Calculate portfolio performance under stress
            const portfolioReturn = this.calculateStressedPortfolioReturn(weights, stressedReturns);
            const portfolioVariance = this.calculateStressedPortfolioVariance(weights, stressedCovariance);
            
            scenarios.push({
                return: portfolioReturn,
                volatility: Math.sqrt(portfolioVariance),
                sharpe: (portfolioReturn - this.optimizer.riskFreeRate) / Math.sqrt(portfolioVariance),
                stressLevel: i / numScenarios // 0 = normal, 1 = extreme stress
            });
        }
        
        return scenarios;
    }

    // Simulate stressed returns (simplified)
    simulateStressedReturns() {
        return this.optimizer.assets.map(asset => {
            const stressFactor = 0.5 + Math.random() * 0.5; // 50-100% of normal return
            return asset.return * stressFactor;
        });
    }

    // Simulate stressed covariance matrix (simplified)
    simulateStressedCovariance() {
        const n = this.optimizer.assets.length;
        const stressedCov = [];
        
        for (let i = 0; i < n; i++) {
            stressedCov[i] = [];
            for (let j = 0; j < n; j++) {
                const stressFactor = 1.0 + Math.random() * 0.5; // 100-150% of normal correlation
                stressedCov[i][j] = this.optimizer.covarianceMatrix[i][j] * stressFactor;
            }
        }
        
        return stressedCov;
    }

    calculateStressedPortfolioReturn(weights, stressedReturns) {
        let portfolioReturn = 0;
        for (let i = 0; i < weights.length; i++) {
            portfolioReturn += weights[i] * stressedReturns[i];
        }
        return portfolioReturn;
    }

    calculateStressedPortfolioVariance(weights, stressedCovariance) {
        let variance = 0;
        const n = weights.length;
        
        for (let i = 0; i < n; i++) {
            for (let j = 0; j < n; j++) {
                variance += weights[i] * weights[j] * stressedCovariance[i][j];
            }
        }
        return variance;
    }
}

// Export for use in main application
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { PortfolioOptimizer, MonteCarloSimulator };
}

// Initialize portfolio optimizer with sample data
const portfolioOptimizer = new PortfolioOptimizer();
portfolioOptimizer.setAssets(portfolioData.assets);

// Make available globally for main.js
window.portfolioOptimizer = portfolioOptimizer;