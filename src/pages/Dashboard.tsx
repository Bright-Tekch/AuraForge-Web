import './Dashboard.css';

const stats = [
  { label: 'Total Earnings', value: '12,450 XLM', icon: '💰' },
  { label: 'Active Commissions', value: '7', icon: '🎨' },
  { label: 'Subscribers', value: '1,420', icon: '👥' },
  { label: 'Avg Rating', value: '4.9', icon: '⭐' },
];

const recentCommissions = [
  { id: 'c1', title: 'Fantasy Dragon Character', client: 'Alex M.', status: 'In Progress', amount: '350 XLM', deadline: '2026-03-25' },
  { id: 'c2', title: 'Cyberpunk City Scene', client: 'Jordan K.', status: 'Review', amount: '520 XLM', deadline: '2026-03-20' },
  { id: 'c3', title: 'Crystal Fox Illustration', client: 'Sam T.', status: 'Completed', amount: '200 XLM', deadline: '2026-03-15' },
  { id: 'c4', title: 'Mech Warrior Design', client: 'Riley P.', status: 'Pending', amount: '480 XLM', deadline: '2026-04-02' },
];

function getStatusClass(status: string) {
  switch (status) {
    case 'In Progress': return 'status-progress';
    case 'Review': return 'status-review';
    case 'Completed': return 'status-completed';
    case 'Pending': return 'status-pending';
    default: return '';
  }
}

export default function Dashboard() {
  return (
    <div className="page-content dashboard-page" id="dashboard-page">
      <div className="container">
        <div className="dashboard-header">
          <div>
            <h1>Creator <span className="gradient-text">Dashboard</span></h1>
            <p>Overview of your AuraForge creator activity</p>
          </div>
          <button className="btn btn-primary" id="dashboard-new-post-btn">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M12 5v14M5 12h14" />
            </svg>
            New Post
          </button>
        </div>

        {/* Stats Grid */}
        <div className="dashboard-stats" id="dashboard-stats">
          {stats.map((stat, i) => (
            <div key={i} className="card dashboard-stat-card">
              <span className="dashboard-stat-icon">{stat.icon}</span>
              <div className="stat-value">{stat.value}</div>
              <div className="stat-label">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Recent Commissions */}
        <section className="section" id="recent-commissions">
          <div className="section-header">
            <h2>Recent Commissions</h2>
          </div>
          <div className="dashboard-table-wrapper">
            <table className="dashboard-table" id="commissions-table">
              <thead>
                <tr>
                  <th>Project</th>
                  <th>Client</th>
                  <th>Status</th>
                  <th>Amount</th>
                  <th>Deadline</th>
                </tr>
              </thead>
              <tbody>
                {recentCommissions.map((c) => (
                  <tr key={c.id}>
                    <td className="table-project">{c.title}</td>
                    <td>{c.client}</td>
                    <td><span className={`table-status ${getStatusClass(c.status)}`}>{c.status}</span></td>
                    <td className="table-amount">{c.amount}</td>
                    <td className="table-date">{c.deadline}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Quick Actions */}
        <section className="section" id="quick-actions">
          <h2>Quick Actions</h2>
          <div className="dashboard-actions">
            <button className="card dashboard-action-card" id="action-upload">
              <span className="dashboard-action-icon">📤</span>
              <span>Upload Artwork</span>
            </button>
            <button className="card dashboard-action-card" id="action-tiers">
              <span className="dashboard-action-icon">💎</span>
              <span>Manage Tiers</span>
            </button>
            <button className="card dashboard-action-card" id="action-withdraw">
              <span className="dashboard-action-icon">🏦</span>
              <span>Withdraw Earnings</span>
            </button>
            <button className="card dashboard-action-card" id="action-analytics">
              <span className="dashboard-action-icon">📊</span>
              <span>View Analytics</span>
            </button>
          </div>
        </section>
      </div>
    </div>
  );
}
