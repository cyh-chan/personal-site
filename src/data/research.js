// Research Experience
const data = [
  {
    title: 'Real-Time Vision-Guided State Estimation and Autonomous Navigation in Dynamic Virtual Markets',
    subtitle: 'Independent',
    // url: '',
    highlights: [
      'Developed a closed-loop computer vision and decision-making framework using live screen observations, integrating super-resolution template matching, neural OCR, and real-time DOM event streaming.',
      "Formulated multi-level navigation as a weighted graph optimization problem using Dijkstra's algorithm, integrating spatial calibration, online velocity estimation, and event-driven state transitions.",
      'Designed a robust entity-resolution pipeline combining occlusion-tolerant string matching, semantic constraints, image enhancement, and frame-differenced visual verification under noisy conditions.',
      'Engineered a low-latency, human-in-the-loop architecture incorporating region-based screen capture, motion-aware coordinate updates, and isolated input dispatch for responsive execution.',
    ],
  },
  {
    title: 'Regime-Aware Statistical Learning for Financial Markets',
    subtitle: 'with Dr. Fan Zengyan',
    // url: '',
    highlights: [
      'Developing a regime-aware statistical learning framework to model heterogeneous asset-price responses to macroeconomic shocks under structural breaks and time-varying dependence.',
      'Integrating high-frequency financial data with macroeconomic indicators to characterize nonlinear interactions, evolving dependence structures, and regime-dependent transmission mechanisms.',
      'Investigating adaptive feature representations and statistical learning methods to improve inference and characterize cross-asset heterogeneity under non-stationarity.',
    ],
  },
  {
    title: 'Stratified Non-Attendance Modeling in Clinical Datasets',
    subtitle: 'with Dr. Fan Zengyan',
    // url: '',
    highlights: [
      'Developing a statistical modeling framework integrating survival analysis, generalized linear models, and robust inference to characterize heterogeneous non-attendance mechanisms.',
      'Incorporating heteroscedasticity-consistent covariance estimation, cluster-robust inference, and nonparametric variance decomposition to account for correlated observations and heterogeneous variability.',
      'Investigating demographic, behavioral, and temporal determinants through stratified estimation and model diagnostics, emphasizing robustness across heterogeneous subpopulations.',
    ],
  },
  {
    title: 'Causal Machine Learning for Heterogeneous Treatment Effects',
    subtitle: 'with Dr. Fan Zengyan',
    // url: '',
    highlights: [
      'Developed a causal machine learning framework integrating Double Machine Learning and Causal Forests to estimate heterogeneous treatment effects in high-dimensional observational data.',
      'Implemented cross-validated propensity score estimation, overlap diagnostics, and support trimming to improve estimation stability under limited covariate overlap.',
      'Applied unsupervised clustering to individualized treatment effect estimates to identify latent responder profiles and characterize treatment heterogeneity.',
      'Constructed interpretable treatment assignment strategies using Optimal Policy Trees, integrating heterogeneous effect estimation with policy optimization.',
    ],
  },
  {
    title: 'Multivariate Time Series Forecasting for Equity Price Prediction',
    subtitle: 'with Dr. Zhou Tianyi',
    // url: '',
    highlights: [
      'Benchmarked classical statistical models and deep learning architectures for multivariate financial time series forecasting under non-stationary market conditions.',
      'Evaluated ARIMA, ARIMAX, LSTM, N-HiTS, PatchTST, and StemGNN using walk-forward validation across multiple forecasting horizons.',
      'Analyzed horizon-dependent predictive performance and the contribution of exogenous variables through feature attribution and comparative evaluation.',
      'Demonstrated that parsimonious statistical models outperform complex architectures at shorter horizons, while neural models achieve stronger performance over longer horizons.',
    ],
  },
  {
    title: 'Data-Driven Framework for Enhancing Supply Chain Resilience',
    subtitle: 'with Dr. Liu Ning',
    // url: '',
    highlights: [
      'Developed an end-to-end nonparametric learning framework for stochastic inventory optimization, integrating predictive representation learning with direct replenishment policy optimization.',
      'Formulated a decision-focused learning approach using empirical risk minimization, eliminating explicit demand distribution modeling and conventional predict-then-optimize pipelines.',
      'Applied feature attribution methods to interpret learned decision policies and quantify the influence of operational variables on replenishment decisions.',
      'Demonstrated improved inventory performance and robustness to distributional shift through systematic benchmarking against forecasting-based optimization baselines.',
    ],
  },
];

export default data;
