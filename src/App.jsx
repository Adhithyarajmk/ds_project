import './App.css'

function App() {
  return (
    <div className="dashboard-shell">
      <aside className="sidebar">
        <div className="sidebar-brand">
          <div className="brand-mark">ART</div>
          <div>
            <strong>Fertility</strong>
            <span>Dashboard</span>
          </div>
        </div>

        <nav className="sidebar-nav">
          <ul>
            <li className="active">Home</li>
            <li>Patient</li>
            <li>
              Department
              <span className="nav-arrow">›</span>
            </li>
            <li>
              Reports
              <span className="nav-arrow">›</span>
            </li>
          </ul>
        </nav>

        <div className="sidebar-divider" />

        <nav className="sidebar-nav">
          <div className="section-title">ART</div>
          <ul>
            <li>Scheduler</li>
            <li>Billing</li>
            <li>Reports</li>
            <li>Systems</li>
          </ul>
        </nav>

        <div className="sidebar-divider" />

        <nav className="sidebar-nav sidebar-bottom">
          <div className="section-title">Task</div>
          <ul>
            <li>Account</li>
          </ul>
        </nav>
      </aside>

      <main className="dashboard-panel">
        <header className="dashboard-header">
          <div>
            <p className="eyebrow">Welcome!</p>
            <h1>Today's Summary</h1>
          </div>
          <div className="user-chip">Mhd Shahal</div>
        </header>

        <div className="top-grid">
          <section className="summary-panel">
            <div className="summary-grid">
              <article className="summary-card coral">
                <span>My Inbox</span>
                <strong>0</strong>
              </article>
              <article className="summary-card green">
                <span>Announcements</span>
                <strong>0</strong>
              </article>
              <article className="summary-card violet">
                <span>Patient Arrivals</span>
                <strong>0</strong>
              </article>
              <article className="summary-card gold">
                <span>User with expired Licences</span>
                <strong>0</strong>
              </article>
            </div>
          </section>

          <section className="chart-card">
            <div className="chart-placeholder">
              <svg viewBox="0 0 360 260" className="chart-svg" preserveAspectRatio="none">
                <path
                  d="M24 214 L88 214 L116 180 L164 168 L212 128 L268 118 L324 72"
                  fill="none"
                  stroke="#111827"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
          </section>
        </div>

        <section className="cryo-section">
          <div className="cryo-heading">
            <h2>Expiring Cryo Notification</h2>
          </div>

          <div className="notification-row">
            <div className="notification-card">
              <div className="notification-title">
                <span className="title-dot embryo" />
                <span>Embryo</span>
              </div>
              <div className="notification-details">
                <div>
                  <span>Due for Annual renewal</span>
                  <strong>62</strong>
                </div>
                <div>
                  <span>Due for Storage Expiry</span>
                  <strong>0</strong>
                </div>
              </div>
            </div>
            <div className="notification-card">
              <div className="notification-title">
                <span className="title-dot sperm" />
                <span>Sperm</span>
              </div>
              <div className="notification-details">
                <div>
                  <span>Due for Annual renewal</span>
                  <strong>13</strong>
                </div>
                <div>
                  <span>Due for Storage Expiry</span>
                  <strong>0</strong>
                </div>
              </div>
            </div>
            <div className="notification-card">
              <div className="notification-title">
                <span className="title-dot oocyte" />
                <span>Oocyte</span>
              </div>
              <div className="notification-details">
                <div>
                  <span>Due for Annual renewal</span>
                  <strong>0</strong>
                </div>
                <div>
                  <span>Due for Storage Expiry</span>
                  <strong>0</strong>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  )
}

export default App
