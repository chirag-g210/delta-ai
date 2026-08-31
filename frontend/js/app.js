/**
 * Delta AI - Multi-Domain Performance Intelligence Platform
 * Interactive Frontend Engine
 */

document.addEventListener('DOMContentLoaded', () => {
  initDomainPlayground();
  initWorkflowPipeline();
  initFaqAccordion();
  initSmoothScroll();
  initMobileMenu();
});

/* ==========================================================================
   Domain Performance Playground Data & Engine
   ========================================================================== */

const DOMAIN_DATA = {
  cloud: {
    id: 'cloud',
    name: 'Cloud & Infrastructure Systems',
    tag: 'DevOps & SRE',
    icon: '⚡',
    healthScore: 72,
    healthLabel: 'Moderate Latency Bottlenecks',
    summary: 'Analyzing distributed microservices cluster, database I/O latency, and memory footprint across 48 compute nodes.',
    telemetry: [
      { label: 'P99 Latency', value: '420ms', status: 'warning', benchmark: '< 150ms' },
      { label: 'CPU Utilization', value: '78.4%', status: 'good', benchmark: '< 85%' },
      { label: 'DB Query Pool Saturation', value: '92.1%', status: 'critical', benchmark: '< 70%' },
      { label: 'Throughput', value: '14,250 req/s', status: 'good', benchmark: '> 10k req/s' }
    ],
    patterns: [
      'Periodic 3.2x latency spikes observed during batch index reconciliation (02:00 - 04:00 UTC).',
      'Database connection queue starvation correlated with un-indexed foreign key queries in the order service.'
    ],
    improvementAreas: [
      {
        title: 'Connection Pool Starvation',
        severity: 'High',
        impact: '38% of API timeouts',
        detail: 'PostgreSQL connection pool max limit hit during peak concurrent transactions.'
      },
      {
        title: 'Unoptimized N+1 Query Cascade',
        severity: 'Medium',
        impact: '180ms P95 overhead',
        detail: 'User profile aggregation making redundant sequential round-trips.'
      }
    ],
    recommendations: [
      {
        action: 'Implement Redis Read-Through Cache Layer',
        expectedGain: '+42% P99 Latency Reduction',
        urgency: 'Immediate',
        effort: 'Low'
      },
      {
        action: 'Index Foreign Keys & Scale Pool to Dynamic Max-50',
        expectedGain: '-85% Queue Starvation Events',
        urgency: 'High',
        effort: 'Medium'
      }
    ]
  },

  business: {
    id: 'business',
    name: 'Enterprise & Business Operations',
    tag: 'Process Intelligence',
    icon: '🏢',
    healthScore: 64,
    healthLabel: 'Workflow Friction Detected',
    summary: 'Evaluating customer onboarding cycle times, invoice reconciliation steps, and operational SLA adherence.',
    telemetry: [
      { label: 'Avg Process Cycle Time', value: '4.8 Days', status: 'warning', benchmark: '< 2.5 Days' },
      { label: 'First Contact Resolution', value: '68.2%', status: 'warning', benchmark: '> 80%' },
      { label: 'Operational SLA Health', value: '88.5%', status: 'good', benchmark: '> 90%' },
      { label: 'Process Rework Rate', value: '16.4%', status: 'critical', benchmark: '< 5%' }
    ],
    patterns: [
      'Document validation stage accounts for 62% of total cycle delay due to manual verification handoffs.',
      'Rework spikes by 24% on Friday submission batches due to incomplete compliance checks.'
    ],
    improvementAreas: [
      {
        title: 'Manual KYC Verification Bottleneck',
        severity: 'High',
        impact: '2.1 Days Delay per Account',
        detail: 'Lack of automated OCR document verification stalling onboarding pipeline.'
      },
      {
        title: 'Inter-Departmental Handoff Lag',
        severity: 'Medium',
        impact: '18% SLA Slippage',
        detail: 'Approval chains requiring 3 redundant manual sign-offs for low-risk tiers.'
      }
    ],
    recommendations: [
      {
        action: 'Deploy Intelligent OCR Document Pre-Validation',
        expectedGain: '-55% Onboarding Turnaround Time',
        urgency: 'Immediate',
        effort: 'Medium'
      },
      {
        action: 'Automate Tier-1 Approval Rules via Policy Engine',
        expectedGain: '+32% Faster SLA Fulfillment',
        urgency: 'Medium',
        effort: 'Low'
      }
    ]
  },

  academic: {
    id: 'academic',
    name: 'Academic & Student Learning',
    tag: 'EdTech & Mastery',
    icon: '🎓',
    healthScore: 79,
    healthLabel: 'Knowledge Decay in Advanced Modules',
    summary: 'Evaluating cohort assessment scores, problem completion velocity, and concept retention decay curves.',
    telemetry: [
      { label: 'Cohort Mastery Rate', value: '76.8%', status: 'good', benchmark: '> 75%' },
      { label: 'Time-to-Solve Efficiency', value: '8.4 min/prob', status: 'warning', benchmark: '< 6.0 min' },
      { label: 'Concept Retention (30d)', value: '61.5%', status: 'critical', benchmark: '> 80%' },
      { label: 'Engagement Consistency', value: '84.0%', status: 'good', benchmark: '> 80%' }
    ],
    patterns: [
      'Steep drop-off in problem solving accuracy observed in Multivariable Calculus subtopics (Module 4 & 5).',
      'Spaced repetition intervals under 48 hours show 2.8x higher concept retention scores.'
    ],
    improvementAreas: [
      {
        title: 'Calculus Integration Gap',
        severity: 'High',
        impact: '28% Failure Rate in Mod 4',
        detail: 'Prerequisite trigonometric substitution foundations are under-reinforced.'
      },
      {
        title: 'Sub-Optimal Study Pacing',
        severity: 'Low',
        impact: 'Higher Cognitive Fatigue',
        detail: 'Students cramming 4 hours before deadlines show 35% worse long-term recall.'
      }
    ],
    recommendations: [
      {
        action: 'Inject Adaptive Micro-Quizzes for Trig Fundamentals',
        expectedGain: '+24% Mod 4 Exam Score Uplift',
        urgency: 'Immediate',
        effort: 'Low'
      },
      {
        action: 'Implement Dynamic Spaced-Repetition Schedule',
        expectedGain: '+38% 30-Day Long-Term Retention',
        urgency: 'High',
        effort: 'Medium'
      }
    ]
  },

  sports: {
    id: 'sports',
    name: 'Athletic & Sports Performance',
    tag: 'Biomechanics & Recovery',
    icon: '🏃',
    healthScore: 88,
    healthLabel: 'High Readiness · Fatigue Spike Risk',
    summary: 'Monitoring athlete biometric telemetry, heart rate variability (HRV), power output, and training load symmetry.',
    telemetry: [
      { label: 'Readiness Index', value: '88/100', status: 'good', benchmark: '> 80' },
      { label: 'HRV Baseline Delta', value: '-12 ms', status: 'warning', benchmark: '± 5 ms' },
      { label: 'Neuromuscular Power', value: '945 W', status: 'good', benchmark: '> 900 W' },
      { label: 'Bilateral Symmetry', value: '91.2%', status: 'critical', benchmark: '> 96%' }
    ],
    patterns: [
      'Left hamstring torque shows 8.8% asymmetry deficit under loads exceeding 85% 1RM.',
      'HRV suppression over last 72 hours signals acute central nervous system fatigue accumulation.'
    ],
    improvementAreas: [
      {
        title: 'Bilateral Load Imbalance',
        severity: 'High',
        impact: 'Increased Strain Injury Risk',
        detail: 'Sub-conscious compensation shifting load to right quadriceps during sprint deceleration.'
      },
      {
        title: 'Incomplete CNS Recovery',
        severity: 'Medium',
        impact: 'Diminishing Anaerobic Output',
        detail: 'Back-to-back high intensity interval sessions without sufficient parasympathetic reset.'
      }
    ],
    recommendations: [
      {
        action: 'Introduce Unilateral Eccentric Hamstring Protocols',
        expectedGain: 'Restore Bilateral Symmetry to > 97%',
        urgency: 'Immediate',
        effort: 'Low'
      },
      {
        action: 'Adjust Volume: 20% Deload on Next High-Velocity Session',
        expectedGain: '+15ms HRV Recovery & Peak Freshness',
        urgency: 'High',
        effort: 'Low'
      }
    ]
  },

  finance: {
    id: 'finance',
    name: 'Financial & Trading Execution',
    tag: 'Market Microstructure',
    icon: '📈',
    healthScore: 81,
    healthLabel: 'Slippage Anomalies During Volatility',
    summary: 'Evaluating execution fill rates, order book latency, venue routing efficiency, and slippage cost analysis.',
    telemetry: [
      { label: 'Execution Fill Rate', value: '97.6%', status: 'good', benchmark: '> 95%' },
      { label: 'Average Slippage', value: '4.8 bps', status: 'warning', benchmark: '< 2.5 bps' },
      { label: 'Order Routing Latency', value: '1.2 ms', status: 'good', benchmark: '< 2.0 ms' },
      { label: 'Adverse Selection Rate', value: '14.2%', status: 'critical', benchmark: '< 8.0%' }
    ],
    patterns: [
      'Slippage increases 3.4x during high-volatility economic data releases across Venue B.',
      'High adverse selection on limit orders indicating latency arbitrage vulnerability.'
    ],
    improvementAreas: [
      {
        title: 'Smart Order Router Sub-Optimization',
        severity: 'High',
        impact: '$42k Monthly Slippage Drag',
        detail: 'Static routing algorithm failing to adjust weights during liquidity shocks.'
      },
      {
        title: 'Toxic Flow Exposure on Passive Fills',
        severity: 'Medium',
        impact: '1.4 bps Markout Decay',
        detail: 'Resting order pegging adjustments lagging fast-market quotes.'
      }
    ],
    recommendations: [
      {
        action: 'Deploy Adaptive Dynamic Routing with Volatility Triggers',
        expectedGain: '-2.1 bps Reduction in Implementation Shortfall',
        urgency: 'Immediate',
        effort: 'Medium'
      },
      {
        action: 'Enable Sub-Millisecond Order Peg Cancellation Safeguards',
        expectedGain: '-40% Adverse Selection Vulnerability',
        urgency: 'High',
        effort: 'Low'
      }
    ]
  }
};

let currentDomain = 'cloud';
let isSimulating = false;

function initDomainPlayground() {
  const domainTabs = document.querySelectorAll('.domain-pill-btn');
  if (!domainTabs.length) return;

  domainTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const domainKey = tab.dataset.domain;
      if (domainKey && DOMAIN_DATA[domainKey]) {
        domainTabs.forEach(t => t.classList.remove('active'));
        tab.classList.add('active');
        currentDomain = domainKey;
        renderPlayground(domainKey, false);
      }
    });
  });

  const analyzeBtn = document.getElementById('runAnalysisBtn');
  if (analyzeBtn) {
    analyzeBtn.addEventListener('click', () => {
      runSimulation();
    });
  }

  // Initial render
  renderPlayground('cloud', false);
}

function renderPlayground(domainKey, isAfterSimulation = false) {
  const data = DOMAIN_DATA[domainKey];
  if (!data) return;

  const titleEl = document.getElementById('sandboxDomainTitle');
  const tagEl = document.getElementById('sandboxDomainTag');
  const descEl = document.getElementById('sandboxDomainDesc');
  const scoreNumberEl = document.getElementById('sandboxScoreNumber');
  const scoreLabelEl = document.getElementById('sandboxScoreLabel');
  const scoreProgressEl = document.getElementById('sandboxScoreProgress');
  const telemetryContainer = document.getElementById('sandboxTelemetryGrid');
  const patternsContainer = document.getElementById('sandboxPatternsList');
  const bottlenecksContainer = document.getElementById('sandboxBottlenecksList');
  const recommendationsContainer = document.getElementById('sandboxRecommendationsList');

  if (titleEl) titleEl.textContent = `${data.icon} ${data.name}`;
  if (tagEl) tagEl.textContent = data.tag;
  if (descEl) descEl.textContent = data.summary;

  if (scoreNumberEl) scoreNumberEl.textContent = data.healthScore;
  if (scoreLabelEl) scoreLabelEl.textContent = data.healthLabel;

  if (scoreProgressEl) {
    const strokeDash = (data.healthScore / 100) * 283;
    scoreProgressEl.style.strokeDasharray = `${strokeDash} 283`;
    if (data.healthScore >= 80) {
      scoreProgressEl.style.stroke = 'var(--success)';
    } else if (data.healthScore >= 65) {
      scoreProgressEl.style.stroke = 'var(--warning)';
    } else {
      scoreProgressEl.style.stroke = 'var(--danger)';
    }
  }

  // Render Telemetry
  if (telemetryContainer) {
    telemetryContainer.innerHTML = data.telemetry.map(item => `
      <div class="telemetry-card ${item.status}">
        <div class="telemetry-head">
          <span class="telemetry-label">${item.label}</span>
          <span class="telemetry-badge ${item.status}">${item.status.toUpperCase()}</span>
        </div>
        <div class="telemetry-val">${item.value}</div>
        <div class="telemetry-benchmark">Target: <strong>${item.benchmark}</strong></div>
      </div>
    `).join('');
  }

  // Render Patterns
  if (patternsContainer) {
    patternsContainer.innerHTML = data.patterns.map(pattern => `
      <div class="pattern-item">
        <span class="pattern-bullet">🔍</span>
        <p>${pattern}</p>
      </div>
    `).join('');
  }

  // Render Bottlenecks / Improvement Areas
  if (bottlenecksContainer) {
    bottlenecksContainer.innerHTML = data.improvementAreas.map(item => `
      <div class="bottleneck-card">
        <div class="bottleneck-top">
          <h4>${item.title}</h4>
          <span class="severity-badge ${item.severity.toLowerCase()}">${item.severity} Priority</span>
        </div>
        <div class="bottleneck-impact"><strong>Impact:</strong> ${item.impact}</div>
        <p class="bottleneck-detail">${item.detail}</p>
      </div>
    `).join('');
  }

  // Render Recommendations
  if (recommendationsContainer) {
    recommendationsContainer.innerHTML = data.recommendations.map(rec => `
      <div class="recommendation-card">
        <div class="rec-header">
          <span class="rec-icon">✨</span>
          <h4>${rec.action}</h4>
        </div>
        <div class="rec-metrics">
          <div class="rec-gain">
            <span class="metric-title">Predicted Outcome</span>
            <span class="metric-highlight">${rec.expectedGain}</span>
          </div>
          <div class="rec-meta">
            <span class="rec-pill">Urgency: <strong>${rec.urgency}</strong></span>
            <span class="rec-pill">Effort: <strong>${rec.effort}</strong></span>
          </div>
        </div>
      </div>
    `).join('');
  }
}

function runSimulation() {
  if (isSimulating) return;
  isSimulating = true;

  const btn = document.getElementById('runAnalysisBtn');
  const stageBadges = document.querySelectorAll('.simulation-step-indicator');
  const resultsWrapper = document.getElementById('sandboxResultsWrapper');

  if (btn) {
    btn.disabled = true;
    btn.innerHTML = `
      <span class="spinner-mini"></span>
      Running Multi-Domain AI Analysis...
    `;
  }

  if (resultsWrapper) {
    resultsWrapper.classList.add('evaluating');
  }

  let step = 0;
  const totalSteps = 5;

  const stepInterval = setInterval(() => {
    stageBadges.forEach((badge, idx) => {
      if (idx === step) {
        badge.classList.add('active');
      } else if (idx < step) {
        badge.classList.remove('active');
        badge.classList.add('completed');
      }
    });

    step++;

    if (step >= totalSteps) {
      clearInterval(stepInterval);
      setTimeout(() => {
        stageBadges.forEach(b => {
          b.classList.remove('active');
          b.classList.remove('completed');
        });

        if (resultsWrapper) {
          resultsWrapper.classList.remove('evaluating');
          resultsWrapper.classList.add('pulse-success');
          setTimeout(() => resultsWrapper.classList.remove('pulse-success'), 1200);
        }

        renderPlayground(currentDomain, true);

        if (btn) {
          btn.disabled = false;
          btn.innerHTML = `
            <span>⚡ Re-Analyze Performance Data</span>
          `;
        }
        isSimulating = false;
      }, 400);
    }
  }, 350);
}

/* ==========================================================================
   5-Stage Workflow Pipeline Interactive Component
   ========================================================================== */

function initWorkflowPipeline() {
  const workflowNodes = document.querySelectorAll('.pipeline-node');
  const workflowDetailBox = document.getElementById('workflowStageDetail');

  const STAGE_DESCRIPTIONS = [
    {
      stage: 'Stage 1 · Data Telemetry Ingestion',
      title: 'Ingest Multi-Domain Performance Data',
      body: 'Connect structured & unstructured performance feeds: API latencies, server metrics, process cycle times, student test scores, biometric streams, or market transactions. Delta AI automatically cleans, standardizes, and normalizes high-velocity data.'
    },
    {
      stage: 'Stage 2 · AI-Based Deep Analysis',
      title: 'Deep Statistical Modeling & Anomaly Detection',
      body: 'Delta AI engines decompose variance, evaluate rolling distributions, and detect subtle anomalies across multivariate dimensions that static thresholds and rule-based dashboards miss.'
    },
    {
      stage: 'Stage 3 · Pattern & Evaluation',
      title: 'Pattern & Performance Evaluation',
      body: 'Evaluates current performance against domain baselines, historical cohorts, and optimal frontiers. Discovers recurring patterns, periodic fatigue, friction cycles, and cascading degradation trends.'
    },
    {
      stage: 'Stage 4 · Improvement Areas',
      title: 'Identification of Improvement Areas',
      body: 'Isolates the exact bottlenecks and root causes dragging down performance. Flags query cascades, process handoff delays, prerequisite knowledge deficits, or biomechanical load asymmetries.'
    },
    {
      stage: 'Stage 5 · Actionable Intelligence',
      title: 'Intelligent Insights & Recommendations',
      body: 'Synthesizes findings into prioritized, prescriptive recommendations with quantified impact predictions (e.g. "+42% latency reduction", "-55% onboarding time"). Provides a concrete roadmap for continuous optimization.'
    }
  ];

  if (!workflowNodes.length || !workflowDetailBox) return;

  workflowNodes.forEach((node, index) => {
    node.addEventListener('mouseenter', () => {
      selectWorkflowStage(index);
    });

    node.addEventListener('click', () => {
      selectWorkflowStage(index);
    });
  });

  function selectWorkflowStage(index) {
    workflowNodes.forEach((n, idx) => {
      if (idx === index) {
        n.classList.add('active');
      } else {
        n.classList.remove('active');
      }
    });

    const info = STAGE_DESCRIPTIONS[index] || STAGE_DESCRIPTIONS[0];
    workflowDetailBox.innerHTML = `
      <div class="stage-detail-content">
        <span class="stage-badge-label">${info.stage}</span>
        <h3>${info.title}</h3>
        <p>${info.body}</p>
      </div>
    `;
  }
}

/* ==========================================================================
   FAQ Accordion
   ========================================================================== */

function initFaqAccordion() {
  const faqItems = document.querySelectorAll('.faq-item');
  faqItems.forEach(item => {
    const question = item.querySelector('.faq-question');
    if (!question) return;

    question.addEventListener('click', () => {
      const isActive = item.classList.contains('active');
      faqItems.forEach(i => i.classList.remove('active'));
      if (!isActive) {
        item.classList.add('active');
      }
    });
  });
}

/* ==========================================================================
   Smooth Scrolling & Nav Highlights
   ========================================================================== */

function initSmoothScroll() {
  const links = document.querySelectorAll('a[href^="#"]');
  links.forEach(link => {
    link.addEventListener('click', (e) => {
      const targetId = link.getAttribute('href');
      if (targetId === '#' || !targetId) return;

      const targetEl = document.querySelector(targetId);
      if (targetEl) {
        e.preventDefault();
        const headerOffset = 80;
        const elementPosition = targetEl.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth'
        });

        // Close mobile nav if open
        const nav = document.querySelector('.primary-nav');
        if (nav && nav.classList.contains('mobile-open')) {
          nav.classList.remove('mobile-open');
        }
      }
    });
  });
}

/* ==========================================================================
   Mobile Menu Toggle
   ========================================================================== */

function initMobileMenu() {
  const menuToggle = document.querySelector('.mobile-menu-toggle');
  const nav = document.querySelector('.primary-nav');

  if (menuToggle && nav) {
    menuToggle.addEventListener('click', () => {
      nav.classList.toggle('mobile-open');
      menuToggle.classList.toggle('is-active');
    });
  }
}
