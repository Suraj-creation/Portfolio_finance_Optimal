<p align="center">
  <img src="docs/readme/project-art.webp" alt="Brass locator finding a tangency point on the portfolio frontier" width="220">
</p>

<h1 align="center">NSE Portfolio Optimization</h1>

<p align="center"><strong>Make the assumptions behind a maximum-Sharpe portfolio easy to inspect and reproduce.</strong></p>

An eight-equity Modern Portfolio Theory study with a reproducible notebook, Excel results, and a spreadsheet-inspired web interface. The analysis uses historical National Stock Exchange data from 2020–2024 and compares allocations through the risk–return trade-off.

## Explore the dashboard

[Open the hosted dashboard](https://portfolio-finance-optimal.vercel.app/). Use [analytics](analytics.html) to inspect the risk–return views and [optimization](optimization.html) to explore portfolio settings. For a local copy, run `python -m http.server 8000` from the repository root.

## Reproduce the study

The [notebook](MPT_Portfolio_Optimization.ipynb) traces historical-price preparation and the constrained Sharpe-ratio optimization. The [workbook](MPT_Portfolio_Results.xlsx) contains the saved outputs. [Method notes](MPT_Portfolio_Optimization.md) record the input universe, the annual risk-free rate, and other assumptions. Historical allocations are study results.

## Author

Portfolio optimization analysis and dashboard maintained by [Suraj Kumar](https://github.com/Suraj-creation).
