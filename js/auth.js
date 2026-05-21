/* ===== auth.js — Authentication & Session Management ===== */

// Enrollment pattern: 2024BCSE001 (4-digit year + dept code + 3-digit roll)
const ENROLLMENT_PATTERN = /^\d{4}[A-Z]{3,5}\d{3}$/;

/**
 * Login handler for all three roles.
 * Returns { success: boolean, message: string }
 */
function login(role, credentials) {
  if (role === 'student') {
    const enroll = credentials.enrollment.trim().toUpperCase();
    const password = credentials.password.trim();

    if (!enroll) return { success: false, message: 'Please enter your enrollment number.' };
    if (!ENROLLMENT_PATTERN.test(enroll)) {
      return { success: false, message: 'Invalid enrollment format. Use format like 2024BCSE001.' };
    }
    if (!password) return { success: false, message: 'Please enter your password.' };

    // "esamrath" style: password is the enrollment reversed
    const expectedPassword = enroll.split('').reverse().join('');
    if (password !== expectedPassword) {
      return { success: false, message: 'Incorrect password. (Hint: reverse of enrollment number)' };
    }

    // Success — store session
    sessionStorage.setItem('grp_session', JSON.stringify({
      role: 'student',
      enrollNo: enroll,
      name: 'Student ' + enroll,
      loginTime: new Date().toISOString()
    }));

    return { success: true, message: 'Login successful!' };
  }

  if (role === 'mr') {
    const username = credentials.username.trim();
    const password = credentials.password.trim();

    if (!username || !password) return { success: false, message: 'Please fill in all fields.' };
    if (username !== MR_CREDENTIALS.username || password !== MR_CREDENTIALS.password) {
      return { success: false, message: 'Invalid MR/CR credentials.' };
    }

    sessionStorage.setItem('grp_session', JSON.stringify({
      role: 'mr',
      name: 'MR/CR Representative',
      loginTime: new Date().toISOString()
    }));

    return { success: true, message: 'Login successful!' };
  }

  if (role === 'admin') {
    const username = credentials.username.trim();
    const password = credentials.password.trim();

    if (!username || !password) return { success: false, message: 'Please fill in all fields.' };
    if (username !== ADMIN_CREDENTIALS.username || password !== ADMIN_CREDENTIALS.password) {
      return { success: false, message: 'Invalid Admin credentials.' };
    }

    sessionStorage.setItem('grp_session', JSON.stringify({
      role: 'admin',
      name: 'Coordinator / Admin',
      loginTime: new Date().toISOString()
    }));

    return { success: true, message: 'Login successful!' };
  }

  return { success: false, message: 'Unknown role.' };
}

/**
 * Get current session. Returns null if not logged in.
 */
function getSession() {
  const data = sessionStorage.getItem('grp_session');
  return data ? JSON.parse(data) : null;
}

/**
 * Logout and redirect to login page.
 */
function logout() {
  sessionStorage.removeItem('grp_session');
  window.location.href = 'index.html';
}

/**
 * Guard a page — redirect to login if not authenticated or wrong role.
 * Call this at the top of each dashboard page.
 */
function guardPage(requiredRole) {
  const session = getSession();
  if (!session || session.role !== requiredRole) {
    window.location.href = 'index.html';
    return null;
  }
  return session;
}
