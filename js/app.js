/**
 * Vaultify core – theme, sidebar, modals, toast, global search
 */
(function () {
  'use strict';

  const root = document.documentElement;
  const THEME_KEY = 'vaultify-theme';

  function preferred() {
    const s = localStorage.getItem(THEME_KEY);
    if (s) return s;
    return matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
  }

  function applyTheme(t) {
    root.setAttribute('data-theme', t);
    localStorage.setItem(THEME_KEY, t);
    const sun = document.querySelector('.sun');
    const moon = document.querySelector('.moon');
    if (sun && moon) {
      sun.style.display = t === 'light' ? 'none' : 'block';
      moon.style.display = t === 'light' ? 'block' : 'none';
    }
  }
  applyTheme(preferred());

  const themeBtn = document.getElementById('themeBtn');
  if (themeBtn) {
    themeBtn.addEventListener('click', () => {
      const cur = root.getAttribute('data-theme') || 'dark';
      applyTheme(cur === 'dark' ? 'light' : 'dark');
      toast('Theme updated', 'ok');
    });
  }

  // Sidebar
  const sidebar = document.getElementById('sidebar');
  const sideToggle = document.getElementById('sidebarToggle');
  if (sideToggle && sidebar) {
    sideToggle.addEventListener('click', () => {
      if (window.innerWidth <= 768) sidebar.classList.toggle('open');
      else sidebar.classList.toggle('collapsed');
    });
  }

  // Toast
  window.toast = function (msg, type = 'ok') {
    const el = document.getElementById('toast');
    if (!el) return;
    el.textContent = msg;
    el.className = 'toast show ' + type;
    setTimeout(() => el.classList.remove('show'), 3000);
  };

  // Global search shortcut
  document.addEventListener('keydown', (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
      e.preventDefault();
      const s = document.getElementById('searchInput');
      if (s) s.focus();
    }
    if (e.key === 'Escape') {
      document.querySelectorAll('.modal-bg.open').forEach((m) => m.classList.remove('open'));
      const prev = document.getElementById('previewPanel');
      if (prev) prev.classList.remove('open');
    }
  });

  // Search enter
  const searchInput = document.getElementById('searchInput');
  if (searchInput) {
    searchInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' && searchInput.value.trim()) {
        toast('Searching for “‘ + searchInput.value.trim() + ’”…', 'ok');
      }
    });
  }

  // View toggle (grid / list)
  const viewToggle = document.getElementById('viewToggle');
  const fileGrid = document.getElementById('fileGrid');
  if (viewToggle && fileGrid) {
    viewToggle.addEventListener('click', () => {
      fileGrid.classList.toggle('list-view');
      toast(fileGrid.classList.contains('list-view') ? 'List view' : 'Grid view', 'ok');
    });
  }

  console.log('%cVaultify ready', 'color:#3b82f6;font-weight:bold');
})();
