/**
 * @typedef {Object} Position
 * Conforms to https://jsonresume.org/schema/
 *
 * @property {string} name - Name of the company
 * @property {string} position - Position title
 * @property {string} url - Company website
 * @property {string} startDate - Start date in YYYY-MM-DD format
 * @property {string|undefined} endDate - End date in YYYY-MM-DD format
 * @property {string|undefined} summary - Position summary
 * @property {string[]} highlights - Position highlights
 */

const work = [
  {
    name: 'National University of Singapore',
    position: 'Research & Teaching Assistant',
    url: 'https://www.nus.edu.sg/',
    startDate: '2026-10-01',
    endDate: '', // Present
    highlights: [
      'Conducted global-scale maritime research involving the analysis of fuel consumption, emissions, and related datasets.',
      'Performed data preprocessing, cross-source validation, and comparative analyses to assess data consistency, reliability, and temporal trends.',
      'Graded undergraduate assignments for a cohort of over 600 students in Decision Analytics using Spreadsheets and AI.',
    ],
  },
  {
    name: 'Singapore University of Social Sciences',
    position: 'Research Assistant',
    url: 'https://www.suss.edu.sg/',
    startDate: '2025-10-01',
    endDate: '', // Present
    highlights: [
      'Conducted methodological research in statistical inference, causal learning, and computational statistics, with applications in social and behavioral sciences.',
      'Developed statistical modeling approaches addressing heterogeneous treatment effects, robust estimation, and complex dependence structures.',
      'Investigated statistical learning and stochastic models under non-stationarity and model misspecification, emphasizing inferential validity and robustness.',
      'Implemented reproducible computational workflows for statistical estimation, numerical simulation, and empirical model validation.',
    ],
  },
  {
    name: 'Singapore University of Social Sciences',
    position: 'Teaching Assistant',
    url: 'https://www.suss.edu.sg/',
    startDate: '2026-01-01',
    endDate: '', // Present
    highlights: [
      'Tutored undergraduate students across multiple semesters in probability theory, statistical inference, asymptotic theory, and linear regression, emphasizing mathematical reasoning, statistical problem-solving, and model diagnostics.',
    ],
  },
  {
    name: 'A*STAR, Advanced Remanufacturing and Technology Centre',
    position: 'Research Intern',
    url: 'https://www.a-star.edu.sg/artc/RandD-themes/digital-supply-chain',
    startDate: '2024-11-01',
    endDate: '2025-08-31',
    highlights: [
      'Developed an end-to-end nonparametric machine learning framework for inventory optimization under stochastic demand, uncertain lead times, and non-stationary operating conditions.',
      'Integrated predictive representation learning with downstream decision optimization, exploring alternatives to conventional predict-then-optimize approaches.',
      'Applied explainable AI techniques and systematic model benchmarking to evaluate decision quality, model robustness, and sensitivity to distributional shift.',
    ],
  },
  {
    name: 'Zaunkoenig GmbH',
    position: 'Volunteer R&D Engineer',
    url: 'https://zaunkoenig.co/',
    startDate: '2023-11-01',
    endDate: '', // Present
    highlights: [
      'Collaborated with international engineering teams on product prototyping, mechanical design optimization, and technical development, balancing weight reduction, structural integrity, and functional performance.',
    ],
  },
  {
    name: 'Indeed',
    position: 'Finance Operations Analyst',
    url: 'https://indeed.com/',
    startDate: '2021-09-01',
    endDate: '2021-12-31',
    highlights: [
      'Validated and reconciled financial datasets across international operations, identifying discrepancies and maintaining data accuracy and integrity.',
    ],
  },
  {
    name: 'Singapore Armed Forces',
    position: 'Finance Specialist',
    url: 'https://www.mindef.gov.sg/',
    startDate: '2019-08-14',
    endDate: '2021-08-31',
    highlights: [
      'Managed financial operations, budgetary controls, and compliance assessments in accordance with government financial regulations.',
    ],
  },
  {
    name: 'DBS Bank',
    position: 'Wealth Management Intern',
    url: 'https://www.dbs.com.sg/index/default.page',
    startDate: '2018-09-01',
    endDate: '2019-05-31',
    highlights: [
      'Analyzed operational workflows and reviewed financial documentation to support process efficiency, data accuracy, and regulatory compliance.',
    ],
  },
];

export default work;
