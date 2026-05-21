# 🏛️ Complete IWT Project Guide — Grievance Redressal Portal

> This guide explains **every file** in your project, the **IWT concepts** behind them, and prepares you for **viva questions**.

---

# Part 1: Project Overview

## What is this project?

A **Grievance Redressal Portal** for NIT Srinagar — a website where:
1. **Students** log in, pick a complaint category, and submit a complaint
2. **MR/CR** (Mess Representative / Class Representative) reviews complaints and forwards relevant ones to college officials
3. **Admin** (college coordinator) manages all forwarded complaints, updates their status, and views analytics

## How does data work? (No backend!)

Your project has **no server or database**. Everything runs in the browser using:
- **`localStorage`** — stores complaint data (persists even after closing browser)
- **`sessionStorage`** — stores who is currently logged in (clears when tab closes)

This is a **client-side only** application.

---

# Part 2: File-by-File Explanation

---

## 📁 File 1: [style.css](file:///c:/Users/Gotam%20Kuri/IWT%20Project/css/style.css) — The Stylesheet

This is the **single CSS file** that styles the entire project (779 lines).

### Line 1-2: Google Fonts Import
```css
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Outfit:wght@400;500;600;700;800&display=swap');
```
- **What it does**: Loads two fonts from Google's CDN — **Inter** (for body text) and **Outfit** (for headings)
- **Why**: Browser default fonts (Times New Roman, Arial) look outdated. Custom fonts make the site look professional.
- **IWT concept**: External CSS resource loading via `@import`

### Lines 5-32: CSS Custom Properties (Variables)
```css
:root {
  --bg-primary: #f0f2f8;
  --accent-1: #6c63ff;
  --accent-gradient: linear-gradient(135deg, #6c63ff, #00b894);
  --transition: 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  /* ... etc */
}
```
- **What it does**: Defines reusable color/size values in one place
- **`:root`** = the `<html>` element. Variables defined here are available everywhere.
- **`--variable-name`** = CSS custom property. Used later as `var(--variable-name)`
- **Why**: If you want to change the primary color, you change it in ONE place instead of finding every `#6c63ff` in 779 lines.
- **`linear-gradient(135deg, #6c63ff, #00b894)`** = a gradient going from purple to green at 135° angle

> **Teacher might ask**: "What are CSS custom properties?" → Variables defined with `--name` in `:root`, accessed with `var(--name)`. They enable theming and consistency.

### Lines 34-46: CSS Reset & Base Styles
```css
*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
```
- **`*`** = universal selector (selects ALL elements)
- **`*::before, *::after`** = pseudo-elements
- **`box-sizing: border-box`** = padding and border are INCLUDED in the element's width/height (instead of being added outside). This is crucial for layouts.
- **`margin: 0; padding: 0`** = removes default browser spacing (browsers add different margins to `<h1>`, `<p>`, `<body>` etc.)

> **Teacher might ask**: "What is `box-sizing: border-box`?" → It makes `width: 200px` mean the TOTAL width including padding and border, not just the content. Without it, `width: 200px` + `padding: 20px` = 240px actual width.

### Lines 48-52: Typography
```css
h1, h2, h3, h4, h5, h6 {
  font-family: 'Outfit', sans-serif;
  font-weight: 700;
}
```
- All headings use the **Outfit** font, while body text uses **Inter** (set on `body`)
- **`sans-serif`** = fallback font if Outfit fails to load

### Lines 59-62: Custom Scrollbar
```css
::-webkit-scrollbar { width: 6px; }
::-webkit-scrollbar-thumb { background: var(--accent-1); border-radius: 10px; }
```
- Styles the browser scrollbar (only works in Chrome/Edge/Safari — **WebKit browsers**)
- Makes it thin (6px) and purple to match the theme

### Lines 74-115: Navbar Styles
```css
.navbar {
  position: sticky;
  top: 0;
  z-index: 100;
}
```
- **`position: sticky`** = navbar stays at the top when you scroll. It's "stuck" to the viewport.
- **`z-index: 100`** = ensures navbar appears ABOVE other content (higher z-index = closer to the viewer)
- **`display: flex; justify-content: space-between;`** = places brand on the left, user info on the right

> **Teacher might ask**: "Difference between `position: sticky`, `fixed`, `relative`, `absolute`?"
> - **`static`**: default, normal document flow
> - **`relative`**: positioned relative to its normal position
> - **`absolute`**: positioned relative to the nearest positioned ancestor
> - **`fixed`**: positioned relative to the viewport, stays even on scroll
> - **`sticky`**: acts like `relative` until it reaches a scroll threshold, then acts like `fixed`

### Lines 117-165: Button Styles
```css
.btn::after {
  content: '';
  position: absolute;
  inset: 0;
  background: rgba(255,255,255,0.15);
  opacity: 0;
  transition: var(--transition);
}
.btn:hover::after { opacity: 1; }
```
- **`::after`** = a CSS pseudo-element that creates an invisible overlay on the button
- On hover, the overlay becomes visible (opacity 0 → 1), creating a subtle light effect
- **`inset: 0`** = shorthand for `top: 0; right: 0; bottom: 0; left: 0;` (covers the whole button)
- **`rgba(255,255,255,0.15)`** = white with 15% opacity

> **Teacher might ask**: "What are pseudo-elements?" → `::before` and `::after` create virtual elements before/after an element's content. They require `content: ''` to exist. Used for decorative effects without extra HTML.

### Lines 244-293: Category Cards Grid
```css
.category-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
  gap: 20px;
}
```
- **CSS Grid Layout** — the most important layout concept here
- **`repeat(auto-fill, minmax(240px, 1fr))`** = create as many columns as fit, each at least 240px wide, stretching equally (`1fr` = 1 fraction of available space)
- This makes the grid **automatically responsive** — fewer columns on small screens, more on large screens

> **Teacher might ask**: "Difference between Flexbox and Grid?"
> - **Flexbox** = 1-dimensional (row OR column). Good for navbars, button groups.
> - **Grid** = 2-dimensional (rows AND columns). Good for page layouts, card grids.

### Lines 263-273: Card Hover Animation
```css
.category-card::before {
  content: '';
  height: 4px;
  background: var(--accent-gradient);
  transform: scaleX(0);
  transition: var(--transition);
}
.category-card:hover::before { transform: scaleX(1); }
```
- Creates a **gradient line at the top** of each card that grows from 0 to full width on hover
- **`transform: scaleX(0)`** = horizontally scaled to zero (invisible)
- **`transform: scaleX(1)`** = full scale (visible)
- **`transition`** = animates the change smoothly

### Lines 296-325: Modal (Popup)
```css
.modal-overlay {
  position: fixed;
  inset: 0;
  backdrop-filter: blur(4px);
  opacity: 0;
  pointer-events: none;
}
.modal-overlay.active { opacity: 1; pointer-events: all; }
```
- **`position: fixed; inset: 0;`** = covers the entire screen
- **`backdrop-filter: blur(4px)`** = blurs the content behind the overlay (glassmorphism effect)
- **`pointer-events: none`** = when hidden, clicks pass through (as if it doesn't exist)
- Adding `.active` class makes it visible and clickable

### Lines 748-763: Staggered Animations
```css
@keyframes fadeInUp {
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: translateY(0); }
}
.stagger-1 { animation-delay: 0.05s; }
.stagger-2 { animation-delay: 0.1s; }
```
- **`@keyframes`** = defines a CSS animation sequence
- Cards start invisible and 20px below their final position, then fade in and slide up
- Each card has a slightly later delay, creating a **cascading/waterfall** effect

> **Teacher might ask**: "What are CSS animations vs transitions?"
> - **Transition**: animates between two states (e.g., hover → not hover). Needs a trigger.
> - **Animation (`@keyframes`)**: runs automatically, can have multiple steps, can loop.

### Lines 765-778: Responsive Design (Media Queries)
```css
@media (max-width: 768px) {
  .sidebar { display: none; }
  .stats-grid { grid-template-columns: repeat(2, 1fr); }
}
@media (max-width: 480px) {
  .stats-grid { grid-template-columns: 1fr; }
}
```
- **`@media (max-width: 768px)`** = applies styles only when screen width is ≤768px (tablets)
- **`@media (max-width: 480px)`** = for phones
- Hides the sidebar on mobile, changes grid to 2 columns, then 1 column

> **Teacher might ask**: "What is responsive design?" → Designing websites that adapt to different screen sizes using media queries, flexible grids, and fluid images.

---

## 📁 File 2: [data.js](file:///c:/Users/Gotam%20Kuri/IWT%20Project/js/data.js) — Data Layer

This is the **backbone** of the app — all data, constants, and CRUD operations.

### Lines 4-13: Categories Array
```js
const CATEGORIES = [
  { id: 'water', name: 'Water Related', icon: '💧', desc: 'Water supply...' },
  // ... 8 categories
];
```
- **`const`** = constant variable (cannot be reassigned)
- An **array of objects** — each object has `id`, `name`, `icon`, `desc`
- Used everywhere to render category cards, filters, charts

### Lines 16-23: Officials Array
```js
const OFFICIALS = [
  { name: 'Prof. R. K. Sharma', email: 'dean.sw@nitsri.ac.in', role: 'Dean Student Welfare' },
  // ...
];
```
- Hardcoded list of NIT Srinagar officials
- When MR forwards a complaint, it's "sent" to these emails (simulated)

### Lines 26-27: Credentials
```js
const MR_CREDENTIALS = { username: 'mr01', password: 'mr@pass123' };
const ADMIN_CREDENTIALS = { username: 'admin', password: 'admin@pass123' };
```
- Hardcoded login credentials (fine for a demo project — real apps use a server)

### Lines 30-159: Email Templates
```js
const EMAIL_TEMPLATES = {
  water: {
    subject: '[URGENT] Water Supply Issue — NIT Srinagar',
    body: `Respected Sir/Ma'am,\n\nI, {studentName}...`
  },
  // ... one per category
};
```
- **Template literals** (backtick strings `` ` ` ``) — allow multi-line strings and `{placeholder}` patterns
- `{studentName}`, `{enrollNo}`, `{issueText}` are replaced with actual values when generating an email

### Lines 163-169: localStorage CRUD
```js
function getComplaints() {
  return JSON.parse(localStorage.getItem('grp_complaints') || '[]');
}
function saveComplaints(complaints) {
  localStorage.setItem('grp_complaints', JSON.stringify(complaints));
}
```
- **`localStorage`** = browser storage that persists even after closing the browser
- **`localStorage.getItem(key)`** = retrieves data (always returns a string)
- **`localStorage.setItem(key, value)`** = saves data (must be a string)
- **`JSON.stringify()`** = converts a JS object/array → JSON string (for storage)
- **`JSON.parse()`** = converts a JSON string → JS object/array (for use)
- **`|| '[]'`** = if nothing is stored yet, default to an empty array

> **Teacher might ask**: "What is `localStorage`?"
> - Web Storage API that stores key-value pairs in the browser
> - Data persists even after closing the browser (unlike `sessionStorage`)
> - Maximum ~5-10MB per origin
> - Only stores strings (so we use JSON.stringify/parse)
> - Synchronous API (blocks the main thread)

### Lines 171-201: addComplaint Function
```js
function addComplaint(category, issueText, enrollNo) {
  const complaints = getComplaints();
  const complaint = {
    id: 'CMP-' + Date.now(),
    status: 'pending',
    timestamp: new Date().toISOString(),
    // ...
  };
  complaints.push(complaint);
  saveComplaints(complaints);
  return complaint;
}
```
- **`Date.now()`** = milliseconds since Jan 1, 1970 — used as a unique ID
- **`.push()`** = adds to the end of an array
- **Spread operator in `replace`**: `.replace(/{studentName}/g, studentName)` — the `g` flag means replace ALL occurrences, not just the first

### Lines 215-224: updateComplaint Function
```js
function updateComplaint(id, updates) {
  const complaints = getComplaints();
  const idx = complaints.findIndex(c => c.id === id);
  if (idx !== -1) {
    complaints[idx] = { ...complaints[idx], ...updates, updatedAt: new Date().toISOString() };
    saveComplaints(complaints);
  }
}
```
- **`findIndex()`** = finds the position of the matching complaint
- **`{ ...complaints[idx], ...updates }`** = the **spread operator** (`...`) merges objects. Old values are kept, new values from `updates` overwrite matching keys.

> **Teacher might ask**: "What is the spread operator?" → `...` unpacks an array or object. For objects: `{ ...obj1, ...obj2 }` merges them. For arrays: `[...arr1, ...arr2]` concatenates them.

### Lines 233-271: Stats & Heat Map Functions
```js
function getCategoryStats() {
  const complaints = getComplaints();
  CATEGORIES.forEach(cat => {
    const catComplaints = complaints.filter(c => c.category === cat.id);
    // count pending, forwarded, resolved, etc.
  });
}
```
- **`.filter()`** = creates a new array with only elements that pass the test
- **`.forEach()`** = loops through every element (like a `for` loop)
- **Arrow functions** (`=>`) = shorthand for `function()`. Example: `c => c.id === id` is the same as `function(c) { return c.id === id; }`

### Lines 275-305: seedDemoData
```js
function seedDemoData() {
  if (getComplaints().length > 0) return; // don't overwrite existing data
  // ... add 12 demo complaints
}
```
- Runs on first visit only (checks if data already exists)
- Creates realistic demo complaints so the app isn't empty when you first open it

### Lines 308-322: Toast Notification
```js
function showToast(message, type = 'success') {
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.textContent = message;
  container.appendChild(toast);
  setTimeout(() => toast.remove(), 3000);
}
```
- **`document.createElement()`** = creates a new HTML element in JavaScript
- **`appendChild()`** = adds it to the page
- **`setTimeout(fn, 3000)`** = runs the function after 3000ms (3 seconds) — auto-removes the toast

> **Teacher might ask**: "What is the DOM?" → **Document Object Model** — the browser's tree representation of HTML. JavaScript uses the DOM API (`document.getElementById`, `createElement`, `appendChild`, etc.) to read and modify the page dynamically.

---

## 📁 File 3: [auth.js](file:///c:/Users/Gotam%20Kuri/IWT%20Project/js/auth.js) — Authentication

### Lines 4: Regex Pattern
```js
const ENROLLMENT_PATTERN = /^\d{4}[A-Z]{3,5}\d{3}$/;
```
- **Regular Expression (Regex)** that validates enrollment numbers
- **`^`** = start of string
- **`\d{4}`** = exactly 4 digits (year: 2024)
- **`[A-Z]{3,5}`** = 3 to 5 uppercase letters (department: BCSE)
- **`\d{3}`** = exactly 3 digits (roll: 001)
- **`$`** = end of string
- So `2024BCSE045` ✅ matches, but `hello` ❌ doesn't

> **Teacher might ask**: "What are Regular Expressions?" → Patterns used to match/validate strings. Common in form validation. Key symbols: `\d` (digit), `[A-Z]` (uppercase letter), `{n}` (exactly n times), `^` (start), `$` (end).

### Lines 10-75: login Function
```js
function login(role, credentials) {
  if (role === 'student') {
    const expectedPassword = enroll.split('').reverse().join('');
    // ...
    sessionStorage.setItem('grp_session', JSON.stringify({
      role: 'student',
      enrollNo: enroll,
    }));
  }
}
```
- **Password logic for students**: `enroll.split('').reverse().join('')`
  - `split('')` → turns `"2024BCSE045"` into `['2','0','2','4','B','C','S','E','0','4','5']`
  - `reverse()` → reverses the array
  - `join('')` → joins back into `"540ESCB4202"`
- **`sessionStorage`** = like localStorage but clears when the tab/browser closes

> **Teacher might ask**: "Difference between `localStorage` and `sessionStorage`?"
> | Feature | `localStorage` | `sessionStorage` |
> |---------|---------------|-----------------|
> | Persists after closing browser | ✅ Yes | ❌ No |
> | Shared between tabs | ✅ Yes | ❌ No (per tab) |
> | Storage limit | ~5-10MB | ~5-10MB |
> | Use case | Data persistence | Login sessions |

### Lines 97-104: Page Guard
```js
function guardPage(requiredRole) {
  const session = getSession();
  if (!session || session.role !== requiredRole) {
    window.location.href = 'index.html';
    return null;
  }
  return session;
}
```
- Called at the top of every dashboard page
- If the user isn't logged in or has the wrong role → redirects to login page
- **`window.location.href = '...'`** = navigates to another page (like clicking a link)

---

## 📁 File 4: [index.html](file:///c:/Users/Gotam%20Kuri/IWT%20Project/html/index.html) — Login Page

### Lines 1-9: HTML Head
```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="description" content="NIT Srinagar Grievance Redressal Portal...">
  <title>Login — NIT Srinagar Grievance Portal</title>
  <link rel="stylesheet" href="../css/style.css">
</head>
```
- **`<!DOCTYPE html>`** = tells the browser this is HTML5
- **`lang="en"`** = page language is English (accessibility + SEO)
- **`charset="UTF-8"`** = character encoding (supports emojis, special characters)
- **`viewport` meta** = makes the page responsive on mobile devices
  - `width=device-width` = match the screen width
  - `initial-scale=1.0` = no zoom on load
- **`<meta name="description">`** = SEO — search engines show this in results
- **`<link rel="stylesheet">`** = loads the external CSS file
- **`../css/style.css`** = relative path — go UP one folder (`..`), then into `css/`

> **Teacher might ask**: "What does the viewport meta tag do?" → Without it, mobile browsers render the page at desktop width (~980px) and zoom out. With it, the page uses the actual device width, enabling responsive design.

### Lines 22-26: Role Tabs
```html
<div class="tabs" id="roleTabs">
  <button class="tab active" data-role="student">Student</button>
  <button class="tab" data-role="mr">MR / CR</button>
  <button class="tab" data-role="admin">Admin</button>
</div>
```
- **`data-role="student"`** = a **custom data attribute**. HTML5 allows any `data-*` attribute. JavaScript reads it via `element.dataset.role`.
- Only one tab has `active` class at a time (styled differently in CSS)

### Lines 32-47: Student Login Form
```html
<form id="form-student" class="login-form" autocomplete="off">
  <div class="form-group">
    <label class="form-label" for="studentEnroll">Enrollment Number</label>
    <input class="form-input" type="text" id="studentEnroll" placeholder="e.g. 2024BCSE001">
  </div>
  <button type="submit" class="btn btn-primary btn-block btn-lg">🔓 Login as Student</button>
</form>
```
- **`<form>`** = groups inputs; fires `submit` event when button is clicked
- **`for="studentEnroll"`** = links the label to the input (clicking the label focuses the input — accessibility)
- **`autocomplete="off"`** = prevents browser from auto-filling
- **`type="submit"`** = clicking this button triggers the form's `submit` event

### Lines 90-175: Inline JavaScript
```html
<script>
  seedDemoData();
  
  // Tab switching
  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      // switch active tab, show correct form
    });
  });

  // Form submission
  forms.student.addEventListener('submit', (e) => {
    e.preventDefault();
    const result = login('student', { enrollment: ..., password: ... });
    if (result.success) window.location.href = 'student.html';
    else showError(result.message);
  });
</script>
```
- **`addEventListener('click', callback)`** = runs the callback function when the element is clicked
- **`e.preventDefault()`** = stops the form from doing its default behavior (which is reloading the page). We handle submission with JavaScript instead.
- **`document.querySelectorAll()`** = selects all matching elements (returns a NodeList)
- **`document.getElementById()`** = selects one element by its ID

> **Teacher might ask**: "What is `e.preventDefault()`?" → HTML forms, by default, send data to a server and reload the page. `preventDefault()` stops this default action so JavaScript can handle the submission instead (useful for client-side apps).

---

## 📁 File 5: [student.html](file:///c:/Users/Gotam%20Kuri/IWT%20Project/html/student.html) + [student.js](file:///c:/Users/Gotam%20Kuri/IWT%20Project/js/student.js)

### student.html Structure
- **Navbar** with enrollment number + logout button
- **Two tabs**: "Raise Issue" and "Issue Tracker"
- **Category grid** (rendered dynamically by JS)
- **Modal overlay** for submitting complaints
- **Charts grid** and **complaints list** (in tracker tab)

### student.js Key Concepts

#### DOMContentLoaded Event (Line 3)
```js
document.addEventListener('DOMContentLoaded', () => { ... });
```
- Runs the code only AFTER the HTML has fully loaded
- Without this, `document.getElementById(...)` might return `null` because the elements don't exist yet

> **Teacher might ask**: "What is `DOMContentLoaded`?" → An event that fires when the HTML document has been completely parsed and the DOM tree is built. It does NOT wait for images/CSS to load (that's the `load` event).

#### Dynamic Card Rendering (Lines 33-44)
```js
CATEGORIES.forEach((cat, i) => {
  const card = document.createElement('div');
  card.className = `category-card animate-in stagger-${i + 1}`;
  card.innerHTML = `
    <span class="icon">${cat.icon}</span>
    <div class="title">${cat.name}</div>
  `;
  card.addEventListener('click', () => openModal(cat));
  grid.appendChild(card);
});
```
- Creates 8 cards dynamically using JavaScript (not hardcoded in HTML)
- **`innerHTML`** = sets the HTML content inside an element
- **Template literals** (`` `${variable}` ``) = embed variables directly in strings
- Each card gets a click listener to open the complaint modal

#### Chart.js Integration (Lines 126-167)
```js
new Chart(ctx, {
  type: 'pie',
  data: {
    labels: ['Pending', 'Forwarded', 'In Progress', 'Resolved'],
    datasets: [{ data: [s.pending, s.forwarded, s.inProgress, s.resolved] }]
  }
});
```
- **Chart.js** = an external library loaded via CDN (`<script src="https://cdn.jsdelivr.net/npm/chart.js">`)
- **CDN** = Content Delivery Network — serves files from servers worldwide for fast loading
- `type: 'pie'` creates a pie chart; you pass labels and data arrays

---

## 📁 File 6: [mr.html](file:///c:/Users/Gotam%20Kuri/IWT%20Project/html/mr.html) + [mr.js](file:///c:/Users/Gotam%20Kuri/IWT%20Project/js/mr.js)

### Layout: Sidebar + Main Content
```html
<div class="dashboard-layout">
  <aside class="sidebar">...</aside>
  <main class="main-content">...</main>
</div>
```
- **Semantic HTML**: `<aside>` for sidebar, `<main>` for primary content, `<nav>` for navigation
- **`display: flex`** on the parent makes sidebar and main sit side-by-side

> **Teacher might ask**: "What is semantic HTML?" → Using meaningful tags (`<nav>`, `<main>`, `<aside>`, `<article>`, `<header>`, `<footer>`, `<section>`) instead of generic `<div>` for everything. Benefits: accessibility (screen readers), SEO, code readability.

### mr.js: Sidebar Filtering (Lines 11-36)
```js
CATEGORIES.forEach(cat => {
  const btn = document.createElement('button');
  btn.addEventListener('click', () => setFilter(cat.id, btn));
  sidebar.appendChild(btn);
});

function setFilter(filter, btnEl) {
  activeFilter = filter;
  document.querySelectorAll('.sidebar-item').forEach(b => b.classList.remove('active'));
  btnEl.classList.add('active');
  renderComplaints();
}
```
- Clicking a sidebar button stores the active filter and re-renders the complaints list
- **`classList.add/remove`** = adds or removes a CSS class from an element

### mr.js: Global Functions (Lines 108-128)
```js
window.toggleEmail = function(id) { ... };
window.markRelevant = function(id, relevant) { ... };
window.forwardOne = function(id) { ... };
```
- **`window.functionName`** = makes the function globally accessible
- Needed because the HTML is generated with `innerHTML` and uses `onclick="functionName(...)"` attributes
- These are called **inline event handlers** in the generated HTML

---

## 📁 File 7: [admin.html](file:///c:/Users/Gotam%20Kuri/IWT%20Project/html/admin.html) + [admin.js](file:///c:/Users/Gotam%20Kuri/IWT%20Project/js/admin.js)

### Admin sees only forwarded+ complaints (Line 55)
```js
const complaints = getComplaints()
  .filter(c => c.status !== 'pending')  // skip pending ones
  .sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));
```
- **`.sort()`** with comparator — sorts newest first
- **`new Date(b.timestamp) - new Date(a.timestamp)`** = subtracting dates gives milliseconds difference; negative means `b` is newer

### Status Dropdown in Table (Lines 75-79)
```html
<select onchange="updateStatus('${c.id}', this.value)">
  <option value="forwarded" ${c.status === 'forwarded' ? 'selected' : ''}>Forwarded</option>
  <option value="in-progress">In Progress</option>
  <option value="resolved">Resolved</option>
</select>
```
- **Ternary operator**: `condition ? valueIfTrue : valueIfFalse`
- **`this.value`** = the currently selected option's value
- **`onchange`** = fires when the user selects a different option

### Heat Map (Lines 137-154)
```js
const intensity = Math.round((d.unresolved / maxUnresolved) * 5);
```
- Calculates intensity 0-5 based on unresolved count relative to the maximum
- Applies CSS class `heat-0` through `heat-5` (green → red)

### Stacked Bar Chart (Lines 156-194)
```js
window._overviewChart = new Chart(ctx.getContext('2d'), {
  type: 'bar',
  options: {
    scales: {
      x: { stacked: true },
      y: { stacked: true }
# Part 3: IWT Concepts Cheat Sheet

## Core Web Technologies

| Technology | What it does | Simple Example |
|-----------|-------------|----------------|
| **HTML** | Defines the structure and content of web pages (the skeleton) | `<h1>NIT Srinagar Portal</h1>` |
| **CSS** | Handles the styling, design, layout, and animations (the skin and clothes) | `h1 { color: #6c63ff; }` |
| **JavaScript** | Adds interactivity, logic, and dynamic updates (the brain) | `btn.onclick = () => alert('Submitted');` |

## HTML Concepts Used

| Concept | What it does (Plain English) | Basic Example |
|---------|-----------------------------|---------------|
| Semantic elements | Tags that describe the meaning of content (like navigation or sidebar) rather than just container boxes | `<nav>`, `<main>`, `<aside>`, `<form>` |
| Form elements | Interactive inputs, dropdowns, and buttons that allow users to enter and submit data | `<input type="text">`, `<button>` |
| Custom data attributes | Custom tags used to store extra data directly inside HTML elements for JavaScript to use | `data-role="student"` |
| Meta tags | Settings in the background that tell the browser how to display the page or handle text encoding | `<meta name="viewport" content="...">` |
| External resources | Linking styles and scripts from separate files to keep the HTML clean and organized | `<link rel="stylesheet" href="...">` |

## CSS Concepts Used

| Concept | What it does (Plain English) | Basic Example |
|---------|-----------------------------|---------------|
| CSS Variables | Saved style settings (like colors) that can be reused across the stylesheet to easily change themes | `--primary: #6c63ff;` |
| Flexbox | A tool to easily align and space items in a single direction (row or column), like the navbar | `display: flex; justify-content: space-between;` |
| CSS Grid | A layout system for columns and rows, used to organize cards and dashboard layouts | `display: grid; grid-template-columns: 1fr 1fr;` |
| Media Queries | Rules that apply different styles based on screen size, making the page look good on phones and computers | `@media (max-width: 768px) { ... }` |
| Pseudo-elements | Special styling added to elements (like hover effects on card borders) without writing more HTML | `::before`, `::after` |
| Animations | Moving or fading effects that run automatically, like cards sliding up when the page opens | `@keyframes fadeInUp { ... }` |
| Transitions | Smooth delays when style changes happen, like a button color fading in slowly when hovered | `transition: 0.3s ease;` |
| Box Model | How the browser calculates the spacing, borders, and margins around each page element | `box-sizing: border-box;` |
| Positioning | Setting where elements sit on the page (like fixing the navbar to the top when you scroll) | `position: sticky; top: 0;` |
| Selectors | Target rules used to pick which HTML elements to style (like class names or IDs) | `.btn:hover`, `#loginError` |

## JavaScript Concepts Used

| Concept | What it does (Plain English) | Basic Example |
|---------|-----------------------------|---------------|
| DOM manipulation | Changing, adding, or deleting page elements dynamically without reloading the website | `document.createElement('div')` |
| Event handling | Waiting for user actions (like clicks or form submissions) and running code in response | `btn.addEventListener('click', callback)` |
| Arrow functions | A shorter, modern way of writing functions in JavaScript code | `() => { ... }` |
| Template literals | A clean way to create text strings with variables mixed in, using backticks | `` `Hello ${name}` `` |
| Spread operator | A quick way to copy and merge data from one object or list into another | `{ ...obj, ...updates }` |
| Array methods | Built-in actions to filter, sort, loop, or search lists of data | `.filter()`, `.map()`, `.forEach()` |
| localStorage | Storing data in the browser that stays saved even after you close the tab | `localStorage.setItem('key', value)` |
| sessionStorage | Storing data in the browser that gets automatically deleted when you close the tab | `sessionStorage.setItem('session', value)` |
| Regular Expressions | Pattern matching rules used to check if input formats (like enrollment numbers) are valid | `/^\d{4}[A-Z]{3,5}\d{3}$/` |
| Ternary operator | A quick, one-line shortcut for writing standard if-else decisions | `condition ? 'yes' : 'no'` |
| `setTimeout` | Running a specific function or action after a set amount of time has passed | `setTimeout(callback, 3000)` |
| `preventDefault()` | Stopping the default browser behavior, like preventing form submissions from reloading the page | `event.preventDefault()` |

---

# Part 4: Likely Viva Questions & Answers

## General Questions

**Q: What is your project about?**
> It's a Grievance Redressal Portal for NIT Srinagar. Students can raise complaints about 8 categories like mess, water, hostel, etc. The MR/CR reviews and forwards them to officials. The Admin manages everything and views analytics like heat maps and charts.

**Q: What technologies did you use?**
> HTML5 for structure, CSS3 for styling (with custom properties, Flexbox, Grid, and animations), vanilla JavaScript for logic and DOM manipulation, Chart.js library for pie and bar charts, and Web Storage API (localStorage and sessionStorage) for data persistence.

**Q: Why didn't you use a backend/database?**
> The project requirement was focused on front-end web technologies. localStorage simulates a database for demo purposes. In a real production app, I would use a backend (like Node.js/Express) and a database (like MongoDB or MySQL).

**Q: How does the data persist?**
> Complaint data is stored in `localStorage` as a JSON string. It persists across browser sessions. Login state uses `sessionStorage` which clears when the tab is closed for security.

## HTML Questions

**Q: What is the DOCTYPE declaration?**
> `<!DOCTYPE html>` tells the browser to use HTML5 standards mode. Without it, the browser might use "quirks mode" which renders pages differently.

**Q: What is the difference between `<div>` and semantic elements?**
> `<div>` is a generic container with no meaning. Semantic elements like `<nav>`, `<main>`, `<aside>`, `<header>`, `<footer>` describe their purpose. They help screen readers, search engines, and code readability.

**Q: What does `for` attribute do in `<label>`?**
> It links the label to an input with a matching `id`. Clicking the label focuses/activates the linked input. This improves accessibility and usability.

**Q: Explain the `<meta viewport>` tag.**
> `<meta name="viewport" content="width=device-width, initial-scale=1.0">` tells mobile browsers to set the viewport width to the device width and start at 1x zoom. Without it, mobile browsers render at ~980px desktop width and zoom out.

## CSS Questions

**Q: What is the CSS Box Model?**
> Every element is a box with: **content** (text/image) → **padding** (space inside the border) → **border** → **margin** (space outside the border). `box-sizing: border-box` makes padding and border included in the specified width.

**Q: Explain Flexbox.**
> A 1D layout system. Set `display: flex` on a parent container. Children become flex items. Key properties: `justify-content` (main axis alignment), `align-items` (cross axis), `flex-direction` (row/column), `gap` (spacing).

**Q: Explain CSS Grid.**
> A 2D layout system for rows AND columns. `display: grid`, `grid-template-columns`, `grid-template-rows`. `repeat(auto-fill, minmax(240px, 1fr))` creates responsive columns that auto-wrap.

**Q: What are media queries?**
> Conditional CSS rules. `@media (max-width: 768px) { ... }` applies styles only when the condition is true (screen ≤768px wide). Used for responsive design.

**Q: What is `z-index`?**
> Controls stacking order of positioned elements. Higher value = appears on top. Only works on elements with a `position` value other than `static`.

**Q: What is `position: sticky`?**
> Element scrolls normally until it reaches a threshold (e.g., `top: 0`), then it "sticks" to that position. Combination of `relative` and `fixed`. Used for the navbar.

## JavaScript Questions

**Q: What is the DOM?**
> Document Object Model — the browser creates a tree structure from HTML. JavaScript can access and modify this tree using the DOM API (e.g., `document.getElementById()`, `element.innerHTML`, `element.appendChild()`).

**Q: What is an event listener?**
> A function that waits for a specific event (click, submit, keypress, etc.) on an element. Added with `element.addEventListener('event', callbackFunction)`. The callback runs when the event occurs.

**Q: What is event.preventDefault()?**
> Stops the default browser behavior for an event. For forms, the default is to submit data and reload the page. We prevent this to handle submission with JavaScript.

**Q: Difference between `let`, `const`, and `var`?**
> - `var`: function-scoped, can be redeclared, hoisted. Old syntax.
> - `let`: block-scoped, can be reassigned but not redeclared. Modern.
> - `const`: block-scoped, cannot be reassigned. Use for values that shouldn't change.

**Q: What are arrow functions?**
> Shorthand: `(a, b) => a + b` instead of `function(a, b) { return a + b; }`. They also don't bind their own `this` (inherit from parent scope).

**Q: What is JSON?**
> JavaScript Object Notation — a text format for structured data. Looks like `{"key": "value"}`. `JSON.stringify()` converts JS object → string. `JSON.parse()` converts string → JS object. Used for localStorage because it only stores strings.

**Q: How does `Array.filter()` work?**
> Creates a new array with only elements that pass a test function. Example: `[1,2,3,4].filter(n => n > 2)` returns `[3, 4]`.

**Q: How does `Array.map()` work?**
> Creates a new array by transforming each element. Example: `[1,2,3].map(n => n * 2)` returns `[2, 4, 6]`.

**Q: What is the `<canvas>` element?**
> An HTML element for drawing graphics with JavaScript. Chart.js uses it internally. You get a drawing context with `canvas.getContext('2d')` and draw shapes, text, charts on it.

## Architecture Questions

**Q: How does login work without a server?**
> Credentials are hardcoded in JavaScript. For students, the password is the enrollment number reversed. For MR/Admin, usernames and passwords are stored as constants. On successful login, a session object is saved to `sessionStorage`.

**Q: How is authentication state maintained?**
> On login, a JSON session object (role, name, login time) is stored in `sessionStorage`. Each dashboard page calls `guardPage(role)` which checks if a valid session exists with the correct role. If not, it redirects to the login page.

**Q: How does the complaint flow work?**
> Student raises complaint → status = `pending` → MR reviews → MR forwards → status = `forwarded` → Admin sees it → Admin changes status to `in-progress` or `resolved`. Each status change calls `updateComplaint()` which updates localStorage.

**Q: What is a CDN?**
> Content Delivery Network — a network of distributed servers that delivers web content fast. Chart.js is loaded from `cdn.jsdelivr.net` instead of a local file, so it loads quickly from the nearest server.
