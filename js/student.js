/* ===== student.js — Student Dashboard Logic ===== */

document.addEventListener('DOMContentLoaded', () => {
  // Guard page
  const session = guardPage('student');
  if (!session) return;

  // Fill user info in navbar
  document.getElementById('userEnroll').textContent = session.enrollNo;

  // --- Page tab switching ---
  const tabRaise = document.getElementById('tabRaise');
  const tabTracker = document.getElementById('tabTracker');
  const pageRaise = document.getElementById('pageRaise');
  const pageTracker = document.getElementById('pageTracker');

  tabRaise.addEventListener('click', () => {
    tabRaise.classList.add('active');
    tabTracker.classList.remove('active');
    pageRaise.style.display = 'block';
    pageTracker.style.display = 'none';
  });

  tabTracker.addEventListener('click', () => {
    tabTracker.classList.add('active');
    tabRaise.classList.remove('active');
    pageTracker.style.display = 'block';
    pageRaise.style.display = 'none';
    renderTracker();
  });

  // --- Render category cards ---
  const grid = document.getElementById('categoryGrid');
  CATEGORIES.forEach((cat, i) => {
    const card = document.createElement('div');
    card.className = `category-card animate-in stagger-${i + 1}`;
    card.innerHTML = `
      <span class="icon">${cat.icon}</span>
      <div class="title">${cat.name}</div>
      <div class="desc">${cat.desc}</div>
    `;
    card.addEventListener('click', () => openModal(cat));
    grid.appendChild(card);
  });

  // --- Modal logic ---
  const modalOverlay = document.getElementById('issueModal');
  const modalTitle = document.getElementById('modalTitle');
  const modalIcon = document.getElementById('modalIcon');
  const emailPreview = document.getElementById('emailPreview');
  const issueInput = document.getElementById('issueInput');
  const sendBtn = document.getElementById('sendBtn');
  const closeBtn = document.getElementById('modalClose');

  let currentCategory = null;

  function openModal(cat) {
    currentCategory = cat.id;
    modalTitle.textContent = cat.name;
    modalIcon.textContent = cat.icon;
    issueInput.value = '';

    // Show boilerplate preview
    const template = EMAIL_TEMPLATES[cat.id];
    const preview = template.body
      .replace(/{studentName}/g, session.name)
      .replace(/{enrollNo}/g, session.enrollNo)
      .replace(/{issueText}/g, '[ Your issue will appear here ]');

    emailPreview.textContent = `Subject: ${template.subject}\n\n${preview}`;
    modalOverlay.classList.add('active');
    setTimeout(() => issueInput.focus(), 300);
  }

  function closeModal() {
    modalOverlay.classList.remove('active');
    currentCategory = null;
  }

  closeBtn.addEventListener('click', closeModal);
  modalOverlay.addEventListener('click', (e) => {
    if (e.target === modalOverlay) closeModal();
  });

  // Send complaint
  sendBtn.addEventListener('click', () => {
    const text = issueInput.value.trim();
    if (!text) {
      showToast('Please describe your issue before sending.', 'error');
      return;
    }
    if (text.length < 10) {
      showToast('Please provide more detail (at least 10 characters).', 'error');
      return;
    }

    addComplaint(currentCategory, text, session.enrollNo);
    showToast('Complaint sent to MR/CR successfully! ✉️');
    closeModal();
  });

  // --- Tracker page rendering ---
  function renderTracker() {
    // Overall stats
    const myComplaints = getComplaintsByStudent(session.enrollNo);
    const stats = {
      total: myComplaints.length,
      pending: myComplaints.filter(c => c.status === 'pending').length,
      forwarded: myComplaints.filter(c => c.status === 'forwarded').length,
      inProgress: myComplaints.filter(c => c.status === 'in-progress').length,
      resolved: myComplaints.filter(c => c.status === 'resolved').length
    };

    document.getElementById('statTotal').textContent = stats.total;
    document.getElementById('statPending').textContent = stats.pending;
    document.getElementById('statProgress').textContent = stats.inProgress;
    document.getElementById('statResolved').textContent = stats.resolved;

    // Pie charts
    renderPieCharts();

    // Complaint list
    renderMyComplaints(myComplaints);
  }

  function renderPieCharts() {
    const chartsGrid = document.getElementById('chartsGrid');
    chartsGrid.innerHTML = '';

    const catStats = getCategoryStats();
    CATEGORIES.forEach(cat => {
      const s = catStats[cat.id];
      if (s.total === 0) return; // skip empty categories

      const chartCard = document.createElement('div');
      chartCard.className = 'chart-card';
      chartCard.innerHTML = `
        <h3>${cat.icon} ${cat.name}</h3>
        <canvas id="chart-${cat.id}" width="250" height="250"></canvas>
      `;
      chartsGrid.appendChild(chartCard);

      // Render pie chart
      const ctx = document.getElementById(`chart-${cat.id}`).getContext('2d');
      new Chart(ctx, {
        type: 'pie',
        data: {
          labels: ['Pending', 'Forwarded', 'In Progress', 'Resolved'],
          datasets: [{
            data: [s.pending, s.forwarded, s.inProgress, s.resolved],
            backgroundColor: ['#ffa502', '#3498db', '#a78bfa', '#2ed573'],
            borderWidth: 2,
            borderColor: '#ffffff'
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: true,
          plugins: {
            legend: {
              position: 'bottom',
              labels: { font: { family: 'Inter', size: 11 }, padding: 12 }
            }
          }
        }
      });
    });
  }

  function renderMyComplaints(complaints) {
    const list = document.getElementById('complaintsList');
    if (complaints.length === 0) {
      list.innerHTML = '<p style="text-align:center;color:var(--text-muted);padding:40px;">No complaints raised yet. Go to "Raise Issue" to submit one.</p>';
      return;
    }

    // Sort newest first
    const sorted = [...complaints].sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));

    list.innerHTML = sorted.map(c => `
      <div class="complaint-card">
        <div class="complaint-header">
          <span><strong>${c.categoryName}</strong></span>
          <span class="badge badge-${c.status === 'in-progress' ? 'in-progress' : c.status}">${c.status.toUpperCase()}</span>
        </div>
        <div class="complaint-body">${c.issueText}</div>
        <div class="complaint-meta">Submitted: ${formatDate(c.timestamp)} • ID: ${c.id}</div>
      </div>
    `).join('');
  }

  // Logout
  document.getElementById('logoutBtn').addEventListener('click', logout);
});
