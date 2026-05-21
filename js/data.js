/* ===== data.js — Central Data Layer ===== */

// 8 complaint categories with icons and descriptions
const CATEGORIES = [
  { id: 'water', name: 'Water Related', icon: '💧', desc: 'Water supply, leakage, or quality issues' },
  { id: 'mess', name: 'Mess Related', icon: '🍽️', desc: 'Food quality, hygiene, or timing issues' },
  { id: 'canteen', name: 'Canteen', icon: '☕', desc: 'Canteen services, pricing, or availability' },
  { id: 'ragging', name: 'Ragging', icon: '🚫', desc: 'Report ragging or harassment incidents' },
  { id: 'teacher', name: 'Teacher Related', icon: '👨‍🏫', desc: 'Teaching quality or faculty conduct' },
  { id: 'grade', name: 'Grade Related', icon: '📊', desc: 'Wrongly shown grades or evaluation issues' },
  { id: 'hostel', name: 'Hostel / Room', icon: '🏠', desc: 'Room maintenance, furniture, or facilities' },
  { id: 'transport', name: 'Road / Transport', icon: '🚌', desc: 'Transportation, road conditions, heavy rain' }
];

// NIT Srinagar officials (hardcoded)
const OFFICIALS = [
  { name: 'Prof. R. K. Sharma', email: 'dean.sw@nitsri.ac.in', role: 'Dean Student Welfare' },
  { name: 'Prof. A. N. Bhat', email: 'dean.academic@nitsri.ac.in', role: 'Dean Academics' },
  { name: 'Dr. S. M. Wani', email: 'hostel.warden@nitsri.ac.in', role: 'Chief Warden' },
  { name: 'Mr. F. A. Khan', email: 'registrar@nitsri.ac.in', role: 'Registrar' },
  { name: 'Dr. N. A. Dar', email: 'hod.cse@nitsri.ac.in', role: 'HoD CSE' },
  { name: 'Prof. M. L. Garg', email: 'director@nitsri.ac.in', role: 'Director' }
];

// Hardcoded credentials for MR/CR and Admin
const MR_CREDENTIALS = { username: 'mr01', password: 'mr@pass123' };
const ADMIN_CREDENTIALS = { username: 'admin', password: 'admin@pass123' };

// Email templates per category
const EMAIL_TEMPLATES = {
  water: {
    subject: '[URGENT] Water Supply Issue — NIT Srinagar',
    body: `Respected Sir/Ma'am,

I, {studentName} (Enrollment: {enrollNo}), am writing to bring to your notice a pressing water-related issue in the campus premises.

ISSUE DETAILS:
{issueText}

This matter requires immediate attention for the well-being of the students. Kindly look into this at the earliest.

Regards,
{studentName}
Enrollment: {enrollNo}
NIT Srinagar`
  },
  mess: {
    subject: '[COMPLAINT] Mess Related Issue — NIT Srinagar',
    body: `Respected Sir/Ma'am,

I, {studentName} (Enrollment: {enrollNo}), would like to report an issue related to the mess services at NIT Srinagar.

ISSUE DETAILS:
{issueText}

I request you to kindly investigate and take necessary corrective action.

Regards,
{studentName}
Enrollment: {enrollNo}
NIT Srinagar`
  },
  canteen: {
    subject: '[COMPLAINT] Canteen Services Issue — NIT Srinagar',
    body: `Respected Sir/Ma'am,

I, {studentName} (Enrollment: {enrollNo}), wish to bring to your attention the following issue regarding canteen services.

ISSUE DETAILS:
{issueText}

Your prompt action on this matter will be highly appreciated.

Regards,
{studentName}
Enrollment: {enrollNo}
NIT Srinagar`
  },
  ragging: {
    subject: '[STRICTLY CONFIDENTIAL] Ragging Complaint — NIT Srinagar',
    body: `Respected Sir/Ma'am,

I, {studentName} (Enrollment: {enrollNo}), am writing to report a serious ragging/harassment incident at NIT Srinagar. This is a strictly confidential complaint.

INCIDENT DETAILS:
{issueText}

I request immediate and confidential action on this matter as per the UGC Anti-Ragging regulations.

Regards,
{studentName}
Enrollment: {enrollNo}
NIT Srinagar`
  },
  teacher: {
    subject: '[FEEDBACK] Teacher Related Concern — NIT Srinagar',
    body: `Respected Sir/Ma'am,

I, {studentName} (Enrollment: {enrollNo}), wish to bring the following teacher-related concern to your notice.

CONCERN DETAILS:
{issueText}

I trust this will be handled with due diligence and confidentiality.

Regards,
{studentName}
Enrollment: {enrollNo}
NIT Srinagar`
  },
  grade: {
    subject: '[URGENT] Grade Discrepancy Report — NIT Srinagar',
    body: `Respected Sir/Ma'am,

I, {studentName} (Enrollment: {enrollNo}), have noticed a discrepancy in my grades/marks as displayed on the portal.

DISCREPANCY DETAILS:
{issueText}

I kindly request a review and correction of the same at the earliest.

Regards,
{studentName}
Enrollment: {enrollNo}
NIT Srinagar`
  },
  hostel: {
    subject: '[COMPLAINT] Hostel/Room Issue — NIT Srinagar',
    body: `Respected Sir/Ma'am,

I, {studentName} (Enrollment: {enrollNo}), am facing the following issue in my hostel/room at NIT Srinagar.

ISSUE DETAILS:
{issueText}

Kindly arrange for the necessary maintenance/repair work at the earliest.

Regards,
{studentName}
Enrollment: {enrollNo}
NIT Srinagar`
  },
  transport: {
    subject: '[COMPLAINT] Road/Transportation Issue — NIT Srinagar',
    body: `Respected Sir/Ma'am,

I, {studentName} (Enrollment: {enrollNo}), wish to report the following road/transportation issue affecting students at NIT Srinagar.

ISSUE DETAILS:
{issueText}

This issue poses safety risks especially during heavy rains. Immediate action is requested.

Regards,
{studentName}
Enrollment: {enrollNo}
NIT Srinagar`
  }
};

/* ===== localStorage CRUD Functions ===== */

function getComplaints() {
  return JSON.parse(localStorage.getItem('grp_complaints') || '[]');
}

function saveComplaints(complaints) {
  localStorage.setItem('grp_complaints', JSON.stringify(complaints));
}

function addComplaint(category, issueText, enrollNo) {
  const complaints = getComplaints();
  const template = EMAIL_TEMPLATES[category];
  const studentName = 'Student ' + enrollNo;

  const fullEmail = template.body
    .replace(/{studentName}/g, studentName)
    .replace(/{enrollNo}/g, enrollNo)
    .replace(/{issueText}/g, issueText);

  const emailSubject = template.subject;

  const complaint = {
    id: 'CMP-' + Date.now(),
    studentEnroll: enrollNo,
    category: category,
    categoryName: CATEGORIES.find(c => c.id === category).name,
    issueText: issueText,
    emailSubject: emailSubject,
    emailBody: fullEmail,
    status: 'pending',         // pending → forwarded → in-progress → resolved
    relevant: null,            // null = not reviewed, true/false = MR decision
    forwardedTo: [],
    timestamp: new Date().toISOString(),
    updatedAt: null
  };

  complaints.push(complaint);
  saveComplaints(complaints);
  return complaint;
}

function getComplaintsByCategory(category) {
  return getComplaints().filter(c => c.category === category);
}

function getComplaintsByStatus(status) {
  return getComplaints().filter(c => c.status === status);
}

function getComplaintsByStudent(enrollNo) {
  return getComplaints().filter(c => c.studentEnroll === enrollNo);
}

function updateComplaint(id, updates) {
  const complaints = getComplaints();
  const idx = complaints.findIndex(c => c.id === id);
  if (idx !== -1) {
    complaints[idx] = { ...complaints[idx], ...updates, updatedAt: new Date().toISOString() };
    saveComplaints(complaints);
    return complaints[idx];
  }
  return null;
}

function forwardComplaint(id) {
  return updateComplaint(id, {
    status: 'forwarded',
    forwardedTo: OFFICIALS.map(o => o.email)
  });
}

function getCategoryStats() {
  const complaints = getComplaints();
  const stats = {};

  CATEGORIES.forEach(cat => {
    const catComplaints = complaints.filter(c => c.category === cat.id);
    stats[cat.id] = {
      name: cat.name,
      icon: cat.icon,
      total: catComplaints.length,
      pending: catComplaints.filter(c => c.status === 'pending').length,
      forwarded: catComplaints.filter(c => c.status === 'forwarded').length,
      inProgress: catComplaints.filter(c => c.status === 'in-progress').length,
      resolved: catComplaints.filter(c => c.status === 'resolved').length
    };
  });

  return stats;
}

function getOverallStats() {
  const complaints = getComplaints();
  return {
    total: complaints.length,
    pending: complaints.filter(c => c.status === 'pending').length,
    forwarded: complaints.filter(c => c.status === 'forwarded').length,
    inProgress: complaints.filter(c => c.status === 'in-progress').length,
    resolved: complaints.filter(c => c.status === 'resolved').length
  };
}

function getHeatMapData() {
  const stats = getCategoryStats();
  return CATEGORIES.map(cat => ({
    category: cat.name,
    icon: cat.icon,
    unresolved: stats[cat.id].total - stats[cat.id].resolved,
    total: stats[cat.id].total
  }));
}

// Seed some demo data for testing
function seedDemoData() {
  if (getComplaints().length > 0) return; // don't overwrite

  const demoIssues = [
    { cat: 'water', text: 'No water supply in Hostel Block-7 since yesterday morning.', enroll: '2024BCSE045' },
    { cat: 'water', text: 'Water leakage in the bathroom of Room 302, Block-3.', enroll: '2024BCSE012' },
    { cat: 'mess', text: 'Found insect in lunch served today. Very unhygienic conditions.', enroll: '2024BCSE078' },
    { cat: 'mess', text: 'Dinner timing is too early at 7PM, most students miss it.', enroll: '2024BCSE045' },
    { cat: 'canteen', text: 'Canteen prices have been hiked without any notice.', enroll: '2024BCSE023' },
    { cat: 'ragging', text: 'Senior students forced juniors to do personal tasks in Block-5.', enroll: '2024BCSE090' },
    { cat: 'teacher', text: 'Prof. in Maths dept does not take doubt sessions despite requests.', enroll: '2024BCSE056' },
    { cat: 'grade', text: 'My DSA marks show 45 but I scored 72 in the exam. Roll no 2024BCSE045.', enroll: '2024BCSE045' },
    { cat: 'hostel', text: 'Broken window in Room 105 Block-2, mosquitoes entering at night.', enroll: '2024BCSE034' },
    { cat: 'hostel', text: 'No hot water in Block-8 geysers for the past week.', enroll: '2024BCSE067' },
    { cat: 'transport', text: 'Bus to Lal Chowk cancelled 3 days in a row due to alleged rain but it was clear.', enroll: '2024BCSE011' },
    { cat: 'transport', text: 'Heavy waterlogging near main gate making it impossible to walk.', enroll: '2024BCSE089' }
  ];

  demoIssues.forEach(d => addComplaint(d.cat, d.text, d.enroll));

  // Mark some as forwarded / resolved for chart variety
  const all = getComplaints();
  if (all.length >= 12) {
    updateComplaint(all[0].id, { status: 'forwarded', forwardedTo: OFFICIALS.map(o => o.email) });
    updateComplaint(all[2].id, { status: 'forwarded', forwardedTo: OFFICIALS.map(o => o.email) });
    updateComplaint(all[4].id, { status: 'in-progress' });
    updateComplaint(all[6].id, { status: 'resolved' });
    updateComplaint(all[8].id, { status: 'resolved' });
    updateComplaint(all[10].id, { status: 'in-progress' });
  }
}

/* ===== Toast Notification Utility ===== */
function showToast(message, type = 'success') {
  let container = document.querySelector('.toast-container');
  if (!container) {
    container = document.createElement('div');
    container.className = 'toast-container';
    document.body.appendChild(container);
  }

  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.textContent = message;
  container.appendChild(toast);

  setTimeout(() => toast.remove(), 3000);
}

/* ===== Time Formatting ===== */
function formatDate(isoString) {
  const d = new Date(isoString);
  return d.toLocaleDateString('en-IN', {
    day: 'numeric', month: 'short', year: 'numeric',
    hour: '2-digit', minute: '2-digit'
  });
}
