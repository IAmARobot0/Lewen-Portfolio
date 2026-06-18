/* ================================================================
   main.js — Portfolio interactivity
   You generally do NOT need to edit this file.
   All content is in index.html. All styles are in style.css.
   ================================================================ */


/* ---------------------------------------------------------------
   Tab switching
   --------------------------------------------------------------- */
const tabBtns = document.querySelectorAll('.tab-btn');
const tabPanels = document.querySelectorAll('.tab-panel');

function switchTab(tabId) {
  tabBtns.forEach(btn => {
    btn.classList.toggle('active', btn.dataset.tab === tabId);
  });
  tabPanels.forEach(panel => {
    panel.classList.toggle('active', panel.id === `tab-${tabId}`);
  });
  // Close all expanded cards when switching tabs
  document.querySelectorAll('.project-card.expanded').forEach(card => {
    card.classList.remove('expanded');
  });
  // Scroll to top of content smoothly
  document.querySelector('.tab-content-wrapper')
    .scrollIntoView({ behavior: 'smooth', block: 'start' });
}

tabBtns.forEach(btn => {
  btn.addEventListener('click', () => switchTab(btn.dataset.tab));
});


/* ---------------------------------------------------------------
   Project card expand / collapse
   --------------------------------------------------------------- */
const projectsGrid = document.getElementById('projectsGrid');

if (projectsGrid) {
  projectsGrid.addEventListener('click', (e) => {
    // Don't collapse when clicking links/buttons inside the card
    if (e.target.closest('a') || e.target.closest('button')) return;

    const card = e.target.closest('.project-card');
    if (!card) return;

    const isExpanded = card.classList.contains('expanded');

    // Collapse all cards first
    document.querySelectorAll('.project-card.expanded').forEach(c => {
      c.classList.remove('expanded');
    });

    // Expand the clicked card (unless it was already open)
    if (!isExpanded) {
      card.classList.add('expanded');
      // Smooth scroll so the expanded card is visible
      setTimeout(() => {
        card.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }, 80);
    }
  });
}


/* ---------------------------------------------------------------
   Mobile hamburger menu
   --------------------------------------------------------------- */
const hamburger = document.getElementById('hamburger');
const siteHeader = document.querySelector('.site-header');

if (hamburger) {
  hamburger.addEventListener('click', () => {
    siteHeader.classList.toggle('nav-open');
  });

  // Close menu when a tab is selected on mobile
  document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      siteHeader.classList.remove('nav-open');
    });
  });
}


/* ---------------------------------------------------------------
   Footer year
   --------------------------------------------------------------- */
const yearEl = document.getElementById('footerYear');
if (yearEl) yearEl.textContent = new Date().getFullYear();


/* ---------------------------------------------------------------
   URL hash navigation — allows linking directly to a tab
   e.g. index.html#projects opens the Projects tab
   --------------------------------------------------------------- */
function handleHash() {
  const hash = window.location.hash.replace('#', '');
  const validTabs = ['summary', 'skills', 'projects', 'experience'];
  if (validTabs.includes(hash)) {
    switchTab(hash);
  }
}

window.addEventListener('hashchange', handleHash);
handleHash(); // run on page load
