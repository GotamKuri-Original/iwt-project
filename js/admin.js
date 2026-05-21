/* ===== admin.js — Admin Dashboard Logic ===== */

document.addEventListener('DOMContentLoaded', () => {
  const session = guardPage('admin');
  if (!session) return;

  document.getElementById('userName').textContent = session.name;

  // --- Tab switching ---
  const tabComplaints = document.getElementById('tabComplaints');
  const tabAnalytics = document.getElementById('tabAnalytics');
  const pageComplaints = document.getElementById('pageComplaints');
  const pageAnalytics = document.getElementById('pageAnalytics');

  tabComplaints.addEventListener('click', () => {
    tabComplaints.classList.add('active');
    tabAnalytics.classList.remove('active');
    pageComplaints.style.display = 'block';
    pageAnalytics.style.display = 'none';
    renderComplaints();
  });

  tabAnalytics.addEventListener('click', () => {
    tabAnalytics.classList.add('active');
    tabComplaints.classList.remove('active');
    pageAnalytics.style.display = 'block';
    pageComplaints.style.display = 'none';
    renderAnalytics();
  });

  // --- Render overall stats ---
  function renderStats() {
    const stats = getOverallStats();
    document.getElementById('statTotal').textContent = stats.total;
    document.getElementById('statResolved').textContent = stats.resolved;
    const rate = stats.total > 0 ? Math.round((stats.resolved / stats.total) * 100) : 0;
    document.getElementById('statRate').textContent = rate + '%';

    // Find most problematic category
    const catStats = getCategoryStats();
    let worst = { name: 'None', unresolved: 0 };
    Object.keys(catStats).forEach(key => {
      const s = catStats[key];
      const unresolved = s.total - s.resolved;
      if (unresolved > worst.unresolved) worst = { name: s.name, unresolved };
    });
    document.getElementById('statWorst').textContent = worst.name;
  }

  // --- Complaints table ---
  function renderComplaints() {
    renderStats();

    const complaints = getComplaints()
      .filter(c => c.status !== 'pending') // Admin only sees forwarded+
      .sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));

    const tbody = document.getElementById('complaintsBody');

    if (complaints.length === 0) {
      tbody.innerHTML = '<tr><td colspan="6" style="text-align:center; color:var(--text-muted); padding:40px;">No forwarded complaints yet.</td></tr>';
      return;
    }

    tbody.innerHTML = complaints.map(c => `
      <tr>
        <td style="font-weight:600; font-size:0.82rem;">${c.id}</td>
        <td>
          <span class="badge badge-${c.status === 'in-progress' ? 'in-progress' : c.status}" style="margin-right:6px;">&nbsp;</span>
          ${c.categoryName}
        </td>
        <td>${c.studentEnroll}</td>
        <td>${formatDate(c.timestamp)}</td>
        <td>
          <select class="form-input" style="padding:6px 10px; font-size:0.82rem; width:auto;" onchange="updateStatus('${c.id}', this.value)">
            <option value="forwarded" ${c.status === 'forwarded' ? 'selected' : ''}>Forwarded</option>
            <option value="in-progress" ${c.status === 'in-progress' ? 'selected' : ''}>In Progress</option>
            <option value="resolved" ${c.status === 'resolved' ? 'selected' : ''}>Resolved</option>
          </select>
        </td>
        <td>
          <button class="btn btn-sm btn-secondary" onclick="toggleAdminEmail('${c.id}')">📧 View</button>
        </td>
      </tr>
      <tr class="email-row" id="emailrow-${c.id}" style="display:none;">
        <td colspan="6">
          <div class="email-preview open" style="display:block;">
            <strong>Issue:</strong> ${c.issueText}
            
${c.emailBody}
          </div>
        </td>
      </tr>
    `).join('');
  }

  // Global action handlers
  window.updateStatus = function(id, status) {
    updateComplaint(id, { status: status });
    showToast(`Status updated to ${status.toUpperCase()} ✅`);
    renderComplaints();
  };

  window.toggleAdminEmail = function(id) {
    const row = document.getElementById('emailrow-' + id);
    row.style.display = row.style.display === 'none' ? 'table-row' : 'none';
  };

  // --- Analytics page ---
  function renderAnalytics() {
    renderProgressBars();
    renderHeatMap();
    renderOverviewChart();
  }

  function renderProgressBars() {
    const container = document.getElementById('progressBars');
    const catStats = getCategoryStats();

    container.innerHTML = CATEGORIES.map(cat => {
      const s = catStats[cat.id];
      const pct = s.total > 0 ? Math.round((s.resolved / s.total) * 100) : 0;
      return `
        <div class="progress-bar-wrapper">
          <div class="progress-bar-label">
            <span>${cat.icon} ${cat.name}</span>
            <span>${s.resolved}/${s.total} resolved (${pct}%)</span>
          </div>
          <div class="progress-bar-track">
            <div class="progress-bar-fill" style="width: ${pct}%;"></div>
          </div>
        </div>
      `;
    }).join('');
  }

  function renderHeatMap() {
    const container = document.getElementById('heatMapGrid');
    const heatData = getHeatMapData();

    // Find max for scaling
    const maxUnresolved = Math.max(...heatData.map(d => d.unresolved), 1);

    container.innerHTML = heatData.map(d => {
      const intensity = Math.round((d.unresolved / maxUnresolved) * 5);
      const heatLevel = Math.min(intensity, 5);
      return `
        <div class="heatmap-cell heat-${heatLevel}">
          <span class="count">${d.unresolved}</span>
          ${d.icon} ${d.category}
        </div>
      `;
    }).join('');
  }

  function renderOverviewChart() {
    const ctx = document.getElementById('overviewChart');
    if (!ctx) return;

    const catStats = getCategoryStats();
    const labels = CATEGORIES.map(c => c.name);
    const pending = CATEGORIES.map(c => catStats[c.id].pending);
    const forwarded = CATEGORIES.map(c => catStats[c.id].forwarded);
    const inProgress = CATEGORIES.map(c => catStats[c.id].inProgress);
    const resolved = CATEGORIES.map(c => catStats[c.id].resolved);

    // Destroy existing chart if any
    if (window._overviewChart) window._overviewChart.destroy();

    window._overviewChart = new Chart(ctx.getContext('2d'), {
      type: 'bar',
      data: {
        labels: labels,
        datasets: [
          { label: 'Pending', data: pending, backgroundColor: '#ffa502' },
          { label: 'Forwarded', data: forwarded, backgroundColor: '#3498db' },
          { label: 'In Progress', data: inProgress, backgroundColor: '#a78bfa' },
          { label: 'Resolved', data: resolved, backgroundColor: '#2ed573' }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { position: 'top', labels: { font: { family: 'Inter' } } },
          title: { display: true, text: 'Complaints by Category & Status', font: { family: 'Outfit', size: 16 } }
        },
        scales: {
          x: { stacked: true, grid: { display: false } },
          y: { stacked: true, beginAtZero: true, ticks: { stepSize: 1 } }
        }
      }
    });
  }

  // Logout
  document.getElementById('logoutBtn').addEventListener('click', logout);

  // Initial render
  renderComplaints();
});
