import React from 'react';
import styles from './AnalyticsDashboard.module.scss';
import { ShieldCheck, TrendingUp, Cpu, Award } from 'lucide-react';

export const AnalyticsDashboard: React.FC = () => {
  return (
    <div className={`${styles.dashboard} animate-fade-in`}>
      {/* Overview Cards */}
      <div className={styles.statsGrid}>
        <div className={styles.statCard}>
          <div className={styles.statIcon} style={{ color: 'var(--primary-color)' }}>
            <Cpu size={24} />
          </div>
          <div className={styles.statInfo}>
            <span className={styles.statLabel}>Total Components</span>
            <span className={styles.statValue}>21 Components</span>
            <span className={styles.statSubText}>Fully documented</span>
          </div>
        </div>

        <div className={styles.statCard}>
          <div className={styles.statIcon} style={{ color: 'var(--success-color)' }}>
            <ShieldCheck size={24} />
          </div>
          <div className={styles.statInfo}>
            <span className={styles.statLabel}>A11y Rating</span>
            <span className={styles.statValue}>98.6% Passed</span>
            <span className={styles.statSubText}>WCAG 2.1 AA Compliant</span>
          </div>
        </div>

        <div className={styles.statCard}>
          <div className={styles.statIcon} style={{ color: 'var(--secondary-color)' }}>
            <TrendingUp size={24} />
          </div>
          <div className={styles.statInfo}>
            <span className={styles.statLabel}>Team Adoption</span>
            <span className={styles.statValue}>84.2%</span>
            <span className={styles.statSubText}>+12.4% this quarter</span>
          </div>
        </div>

        <div className={styles.statCard}>
          <div className={styles.statIcon} style={{ color: 'var(--info-color)' }}>
            <Award size={24} />
          </div>
          <div className={styles.statInfo}>
            <span className={styles.statLabel}>Core Bundle Size</span>
            <span className={styles.statValue}>18.4 KB</span>
            <span className={styles.statSubText}>Minified + Gzipped</span>
          </div>
        </div>
      </div>

      {/* Charts Section */}
      <div className={styles.chartsGrid}>
        {/* Adoption Trend Line Chart */}
        <div className={styles.chartCard}>
          <h4 className={styles.chartTitle}>Library Adoption Trend</h4>
          <p className={styles.chartDescription}>Cumulative projects using UI Kit (Last 6 Months)</p>
          <div className={styles.svgContainer}>
            <svg viewBox="0 0 500 200" className={styles.trendChart}>
              <defs>
                <linearGradient id="gradientAdoption" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="var(--primary-color)" stopOpacity="0.3" />
                  <stop offset="100%" stopColor="var(--primary-color)" stopOpacity="0.0" />
                </linearGradient>
              </defs>
              
              {/* Grid lines */}
              <line x1="40" y1="20" x2="480" y2="20" className={styles.gridLine} />
              <line x1="40" y1="70" x2="480" y2="70" className={styles.gridLine} />
              <line x1="40" y1="120" x2="480" y2="120" className={styles.gridLine} />
              <line x1="40" y1="170" x2="480" y2="170" className={styles.gridLine} />
              
              {/* Chart Line Path */}
              <path
                d="M 50,170 C 120,165 180,135 230,110 C 290,80 340,50 410,35 C 430,30 450,28 470,25"
                fill="none"
                stroke="var(--primary-color)"
                strokeWidth="4"
                strokeLinecap="round"
                className={styles.chartLine}
              />
              
              {/* Fill Gradient Area */}
              <path
                d="M 50,170 C 120,165 180,135 230,110 C 290,80 340,50 410,35 C 430,30 450,28 470,25 L 470,170 L 50,170 Z"
                fill="url(#gradientAdoption)"
              />
              
              {/* Highlight Data Circles */}
              <circle cx="230" cy="110" r="5" fill="var(--primary-color)" stroke="var(--bg-card)" strokeWidth="2" />
              <circle cx="410" cy="35" r="5" fill="var(--primary-color)" stroke="var(--bg-card)" strokeWidth="2" />
              <circle cx="470" cy="25" r="6" fill="var(--primary-color)" stroke="var(--bg-card)" strokeWidth="2" />

              {/* Labels */}
              <text x="50" y="190" className={styles.chartLabel}>Jan</text>
              <text x="130" y="190" className={styles.chartLabel}>Feb</text>
              <text x="210" y="190" className={styles.chartLabel}>Mar</text>
              <text x="295" y="190" className={styles.chartLabel}>Apr</text>
              <text x="380" y="190" className={styles.chartLabel}>May</text>
              <text x="460" y="190" className={styles.chartLabel}>Jun</text>
            </svg>
          </div>
        </div>

        {/* Accessibility Compliance Score Ring */}
        <div className={styles.chartCard}>
          <h4 className={styles.chartTitle}>Accessibility Breakdown</h4>
          <p className={styles.chartDescription}>Audit ratings by WCAG AA standard checkpoints</p>
          <div className={styles.radialContainer}>
            <div className={styles.radialProgress}>
              <svg viewBox="0 0 120 120" className={styles.ringSvg}>
                <circle cx="60" cy="60" r="50" className={styles.ringTrack} />
                <circle
                  cx="60"
                  cy="60"
                  r="50"
                  className={styles.ringValue}
                  strokeDasharray="314.15"
                  strokeDashoffset="4.39" // 98.6% compliance
                />
              </svg>
              <div className={styles.radialText}>
                <span className={styles.radialPercent}>98.6%</span>
                <span className={styles.radialLabel}>WCAG Score</span>
              </div>
            </div>
            
            <div className={styles.complianceBreakdown}>
              <div className={styles.breakdownItem}>
                <span className={styles.bullet} style={{ backgroundColor: 'var(--success-color)' }} />
                <span className={styles.itemText}>Keyboard Nav: 100%</span>
              </div>
              <div className={styles.breakdownItem}>
                <span className={styles.bullet} style={{ backgroundColor: 'var(--primary-color)' }} />
                <span className={styles.itemText}>Color Contrast: 98%</span>
              </div>
              <div className={styles.breakdownItem}>
                <span className={styles.bullet} style={{ backgroundColor: 'var(--secondary-color)' }} />
                <span className={styles.itemText}>ARIA Attributes: 99%</span>
              </div>
            </div>
          </div>
        </div>

        {/* Most Used Components Bar Chart */}
        <div className={`${styles.chartCard} ${styles.colSpan2}`}>
          <h4 className={styles.chartTitle}>Most Frequently Used Components</h4>
          <p className={styles.chartDescription}>Usage count in products (normalized to 1000 instances)</p>
          <div className={styles.barChartGrid}>
            <div className={styles.barChartItem}>
              <span className={styles.barLabel}>Button</span>
              <div className={styles.barWrapper}>
                <div className={styles.bar} style={{ width: '92%', backgroundColor: 'var(--primary-color)' }}>
                  <span className={styles.barValue}>920</span>
                </div>
              </div>
            </div>
            
            <div className={styles.barChartItem}>
              <span className={styles.barLabel}>Input</span>
              <div className={styles.barWrapper}>
                <div className={styles.bar} style={{ width: '74%', backgroundColor: 'var(--secondary-color)' }}>
                  <span className={styles.barValue}>740</span>
                </div>
              </div>
            </div>

            <div className={styles.barChartItem}>
              <span className={styles.barLabel}>Card</span>
              <div className={styles.barWrapper}>
                <div className={styles.bar} style={{ width: '56%', backgroundColor: 'var(--info-color)' }}>
                  <span className={styles.barValue}>560</span>
                </div>
              </div>
            </div>

            <div className={styles.barChartItem}>
              <span className={styles.barLabel}>Table</span>
              <div className={styles.barWrapper}>
                <div className={styles.bar} style={{ width: '42%', backgroundColor: 'var(--success-color)' }}>
                  <span className={styles.barValue}>420</span>
                </div>
              </div>
            </div>

            <div className={styles.barChartItem}>
              <span className={styles.barLabel}>Modal</span>
              <div className={styles.barWrapper}>
                <div className={styles.bar} style={{ width: '31%', backgroundColor: 'var(--warning-color)' }}>
                  <span className={styles.barValue}>310</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AnalyticsDashboard;
