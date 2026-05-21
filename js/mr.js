/* ===== mr.js — MR/CR Dashboard Logic ===== */

document.addEventListener('DOMContentLoaded', () => {
  const session = guardPage('mr');
  if (!session) return;

  document.getElementById('userName').textContent = session.name;

  let activeFilter = 'all';

  // --- Render sidebar filters ---
  const sidebar = document.getElementById('sidebarFilters');

  // "All" filter
  const allBtn = document.createElement('button');
  allBtn.className = 'sidebar-item active';
  allBtn.innerHTML = '📋 All Categories';
  allBtn.dataset.filter = 'all';
  allBtn.addEventListener('click', () => setFilter('all', allBtn));
  sidebar.appendChild(allBtn);

  CATEGORIES.forEach(cat => {
    const btn = document.createElement('button');
    btn.className = 'sidebar-item';
    btn.innerHTML = `${cat.icon} ${cat.name}`;
    btn.dataset.filter = cat.id;
    btn.addEventListener('click', () => setFilter(cat.id, btn));
    sidebar.appendChild(btn);
  });

  function setFilter(filter, btnEl) {
    activeFilter = filter;
    document.querySelectorAll('.sidebar-item').forEach(b => b.classList.remove('active'));
    btnEl.classList.add('active');
    renderComplaints();
  }

  // --- Render stats ---
  function renderStats() {
    const all = getComplaints();
    document.getElementById('statReceived').textContent = all.length;
    document.getElementById('statForwarded').textContent = all.filter(c => c.status === 'forwarded' || c.status === 'in-progress' || c.status === 'resolved').length;
    document.getElementById('statPendingReview').textContent = all.filter(c => c.status === 'pending').length;
  }

  // --- Render complaints ---
  function renderComplaints() {
    renderStats();

    let complaints = getComplaints();

    // Filter by category
    if (activeFilter !== 'all') {
      complaints = complaints.filter(c => c.category === activeFilter);
    }

    // Sort newest first
    complaints.sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));

    const container = document.getElementById('complaintsContainer');

    if (complaints.length === 0) {
      container.innerHTML = '<p style="text-align:center; color:var(--text-muted); padding:60px 20px;">No complaints found for this category.</p>';
      return;
    }

    container.innerHTML = complaints.map(c => `
      <div class="complaint-card" id="card-${c.id}">
        <div class="complaint-header">
          <div>
            <span class="badge badge-${c.status === 'in-progress' ? 'in-progress' : c.status}">${c.status.toUpperCase()}</span>
            <span style="margin-left:8px; font-weight:600;">${c.categoryName}</span>
          </div>
          <div class="complaint-meta">
            ${c.studentEnroll} • ${formatDate(c.timestamp)}
          </div>
        </div>

        <div class="complaint-body">${c.issueText}</div>

        <button class="btn btn-sm btn-secondary" onclick="toggleEmail('${c.id}')">
          📧 View Full Email
        </button>
        <pre class="email-preview" id="email-${c.id}">${c.emailBody}</pre>

        <div class="complaint-actions" style="margin-top:12px;">
          ${c.status === 'pending' ? `
            <button class="btn btn-sm btn-success" onclick="markRelevant('${c.id}', true)">
              ✅ Mark Relevant
            </button>
            <button class="btn btn-sm btn-danger" onclick="markRelevant('${c.id}', false)">
              ❌ Irrelevant
            </button>
            <button class="btn btn-sm btn-primary" onclick="forwardOne('${c.id}')">
              📤 Forward to Officials
            </button>
          ` : c.status === 'forwarded' ? `
            <span style="color:var(--info); font-size:0.85rem;">✅ Forwarded to ${c.forwardedTo.length} officials</span>
          ` : `
            <span class="badge badge-${c.status === 'in-progress' ? 'in-progress' : c.status}">${c.status.toUpperCase()}</span>
          `}
        </div>
      </div>
    `).join('');
  }

  // --- Actions (global scope) ---
  window.toggleEmail = function(id) {
    const el = document.getElementById('email-' + id);
    el.classList.toggle('open');
  };

  window.markRelevant = function(id, relevant) {
    updateComplaint(id, { relevant: relevant });
    if (!relevant) {
      showToast('Marked as irrelevant', 'warning');
    } else {
      showToast('Marked as relevant ✅');
    }
    renderComplaints();
  };

  window.forwardOne = function(id) {
    forwardComplaint(id);
    const officialNames = OFFICIALS.map(o => o.email).join(', ');
    showToast(`Forwarded to ${OFFICIALS.length} officials! 📤`);
    renderComplaints();
  };

  // --- Forward All Relevant ---
  document.getElementById('forwardAllBtn').addEventListener('click', () => {
    const pending = getComplaintsByStatus('pending').filter(c => c.relevant === true);
    if (pending.length === 0) {
      showToast('No relevant complaints to forward. Mark some as relevant first.', 'warning');
      return;
    }
    pending.forEach(c => forwardComplaint(c.id));
    showToast(`Forwarded ${pending.length} complaints to all officials! 📤`);
    renderComplaints();
  });

  // --- Officials list ---
  const officialsList = document.getElementById('officialsList');
  officialsList.innerHTML = OFFICIALS.map(o => `
    <div style="display:flex; align-items:center; gap:12px; padding:10px 0; border-bottom:1px solid var(--border);">
      <div style="width:40px;height:40px;background:var(--accent-gradient);border-radius:50%;display:flex;align-items:center;justify-content:center;color:white;font-weight:700;font-size:0.85rem;">
        ${o.name.split(' ').map(n => n[0]).join('').slice(0,2)}
      </div>
      <div>
        <div style="font-weight:600;font-size:0.9rem;">${o.name}</div>
        <div style="font-size:0.8rem;color:var(--text-muted);">${o.role} — ${o.email}</div>
      </div>
    </div>
  `).join('');

  // Logout
  document.getElementById('logoutBtn').addEventListener('click', logout);

  // Initial render
  renderComplaints();
});
