/**
 * Drive page – file list, upload modal, folder modal, preview, filters
 */
(function () {
  'use strict';

  const files = [
    { id: 1, name: 'Q4 Product Roadmap', type: 'doc', size: '2.4 MB', modified: '2 hours ago', starred: true },
    { id: 2, name: 'Design Assets', type: 'folder', size: '48 items', modified: 'Yesterday', starred: false },
    { id: 3, name: 'Contract – Acme Corp', type: 'pdf', size: '1.1 MB', modified: 'Yesterday', starred: true },
    { id: 4, name: 'Team Photo – Offsite', type: 'image', size: '4.8 MB', modified: '3 days ago', starred: false },
    { id: 5, name: 'Financial Model 2026', type: 'sheet', size: '890 KB', modified: '4 days ago', starred: false },
    { id: 6, name: 'Marketing', type: 'folder', size: '22 items', modified: '5 days ago', starred: false },
    { id: 7, name: 'API Specification v3', type: 'doc', size: '640 KB', modified: '1 week ago', starred: true },
    { id: 8, name: 'Customer Interview Notes', type: 'doc', size: '320 KB', modified: '1 week ago', starred: false },
    { id: 9, name: 'Brand Guidelines', type: 'pdf', size: '5.2 MB', modified: '2 weeks ago', starred: false },
    { id: 10, name: 'Product Screenshots', type: 'folder', size: '64 items', modified: '2 weeks ago', starred: false },
    { id: 11, name: 'Launch Video Draft', type: 'video', size: '128 MB', modified: '3 weeks ago', starred: false },
    { id: 12, name: 'Onboarding Checklist', type: 'doc', size: '180 KB', modified: '3 weeks ago', starred: false },
    { id: 13, name: 'Legal', type: 'folder', size: '11 items', modified: '1 month ago', starred: false },
    { id: 14, name: 'Invoice Template', type: 'sheet', size: '95 KB', modified: '1 month ago', starred: false },
    { id: 15, name: 'Architecture Diagram', type: 'image', size: '2.1 MB', modified: '1 month ago', starred: true },
  ];

  const icons = {
    folder: '📁', doc: '📄', pdf: '📕', image: '🖼️', sheet: '📊', video: '🎬', other: '📎'
  };

  const grid = document.getElementById('fileGrid');
  let currentFilter = 'all';
  let selectedId = null;

  function render(list) {
    if (!grid) return;
    if (!list.length) {
      grid.innerHTML = '';
      document.getElementById('emptyState')?.classList.remove('hidden');
      return;
    }
    document.getElementById('emptyState')?.classList.add('hidden');
    grid.innerHTML = list.map((f) => `
      <div class="file-card ${selectedId === f.id ? 'selected' : ''}" data-id="${f.id}" data-type="${f.type}">
        <button class="file-star ${f.starred ? 'on' : ''}" data-star="${f.id}" aria-label="Star">★</button>
        <div class="file-icon ${f.type}">${icons[f.type] || icons.other}</div>
        <div class="file-name" title="${f.name}">${f.name}</div>
        <div class="file-meta">${f.size} · ${f.modified}</div>
      </div>
    `).join('');

    grid.querySelectorAll('.file-card').forEach((card) => {
      card.addEventListener('click', (e) => {
        if (e.target.closest('[data-star]')) return;
        const id = +card.dataset.id;
        selectedId = selectedId === id ? null : id;
        render(filtered());
        if (selectedId) openPreview(files.find((x) => x.id === selectedId));
        else closePreview();
      });
    });

    grid.querySelectorAll('[data-star]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const id = +btn.dataset.star;
        const f = files.find((x) => x.id === id);
        if (f) {
          f.starred = !f.starred;
          render(filtered());
          toast(f.starred ? 'Added to Starred' : 'Removed from Starred', 'ok');
        }
      });
    });
  }

  function filtered() {
    if (currentFilter === 'all') return files;
    if (currentFilter === 'folder') return files.filter((f) => f.type === 'folder');
    if (currentFilter === 'doc') return files.filter((f) => f.type === 'doc' || f.type === 'sheet');
    if (currentFilter === 'image') return files.filter((f) => f.type === 'image');
    if (currentFilter === 'pdf') return files.filter((f) => f.type === 'pdf');
    return files;
  }

  // Filters
  document.querySelectorAll('.chip[data-filter]').forEach((chip) => {
    chip.addEventListener('click', () => {
      document.querySelectorAll('.chip[data-filter]').forEach((c) => c.classList.remove('active'));
      chip.classList.add('active');
      currentFilter = chip.dataset.filter;
      render(filtered());
    });
  });

  // Sort
  const sortSelect = document.getElementById('sortSelect');
  if (sortSelect) {
    sortSelect.addEventListener('change', () => {
      const v = sortSelect.value;
      files.sort((a, b) => {
        if (v === 'name') return a.name.localeCompare(b.name);
        if (v === 'size') return a.size.localeCompare(b.size);
        if (v === 'type') return a.type.localeCompare(b.type);
        return 0; // modified kept as-is for demo
      });
      render(filtered());
      toast('Sorted by ' + v, 'ok');
    });
  }

  // Preview
  const panel = document.getElementById('previewPanel');
  function openPreview(f) {
    if (!panel || !f) return;
    document.getElementById('previewTitle').textContent = f.name;
    document.getElementById('previewBody').innerHTML = `
      <div style="text-align:center;padding:20px 0">
        <div style="font-size:3rem;margin-bottom:12px">${icons[f.type] || '📎'}</div>
        <strong>${f.name}</strong>
        <p style="margin-top:8px;color:var(--text-3)">${f.type.toUpperCase()} · ${f.size}</p>
        <p style="margin-top:4px;color:var(--text-3)">Modified ${f.modified}</p>
      </div>
      <p style="margin-top:12px">Version history, comments, and sharing controls would appear here in a full deployment.</p>
    `;
    panel.classList.add('open');
  }
  function closePreview() {
    panel?.classList.remove('open');
    selectedId = null;
  }
  document.getElementById('closePreview')?.addEventListener('click', () => {
    closePreview();
    render(filtered());
  });
  document.getElementById('previewDownload')?.addEventListener('click', () => toast('Download started', 'ok'));
  document.getElementById('previewShare')?.addEventListener('click', () => toast('Share link copied', 'ok'));
  document.getElementById('previewDelete')?.addEventListener('click', () => {
    if (selectedId) {
      const idx = files.findIndex((x) => x.id === selectedId);
      if (idx > -1) files.splice(idx, 1);
      closePreview();
      render(filtered());
      toast('Moved to Trash', 'ok');
    }
  });

  // Upload modal
  const uploadModal = document.getElementById('uploadModal');
  const openUpload = () => uploadModal?.classList.add('open');
  const closeUpload = () => uploadModal?.classList.remove('open');
  document.getElementById('uploadBtn')?.addEventListener('click', openUpload);
  document.getElementById('emptyUpload')?.addEventListener('click', openUpload);
  document.getElementById('closeUpload')?.addEventListener('click', closeUpload);
  document.getElementById('cancelUpload')?.addEventListener('click', closeUpload);
  uploadModal?.addEventListener('click', (e) => { if (e.target === uploadModal) closeUpload(); });

  const dropzone = document.getElementById('dropzone');
  const fileInput = document.getElementById('fileInput');
  dropzone?.addEventListener('click', () => fileInput?.click());
  dropzone?.addEventListener('dragover', (e) => { e.preventDefault(); dropzone.classList.add('drag'); });
  dropzone?.addEventListener('dragleave', () => dropzone.classList.remove('drag'));
  dropzone?.addEventListener('drop', (e) => {
    e.preventDefault();
    dropzone.classList.remove('drag');
    handleFiles(e.dataTransfer.files);
  });
  fileInput?.addEventListener('change', () => handleFiles(fileInput.files));

  function handleFiles(list) {
    if (!list?.length) return;
    const ul = document.getElementById('uploadList');
    if (ul) {
      ul.innerHTML = Array.from(list).map((f) =>
        `<div style="padding:6px 0;font-size:.85rem;color:var(--text-2)">📎 ${f.name} <span style="color:var(--text-3)">(${(f.size/1024).toFixed(1)} KB)</span></div>`
      ).join('');
    }
  }

  document.getElementById('startUpload')?.addEventListener('click', () => {
    closeUpload();
    toast('Files uploaded successfully', 'ok');
    // demo: add a new item
    files.unshift({
      id: Date.now(),
      name: 'New Upload ' + new Date().toLocaleTimeString(),
      type: 'doc',
      size: '420 KB',
      modified: 'Just now',
      starred: false
    });
    render(filtered());
  });

  // New folder modal
  const folderModal = document.getElementById('folderModal');
  const openFolder = () => {
    folderModal?.classList.add('open');
    setTimeout(() => document.getElementById('folderName')?.focus(), 100);
  };
  const closeFolder = () => {
    folderModal?.classList.remove('open');
    const inp = document.getElementById('folderName');
    if (inp) inp.value = '';
  };
  document.getElementById('newFolderBtn')?.addEventListener('click', openFolder);
  document.getElementById('closeFolder')?.addEventListener('click', closeFolder);
  document.getElementById('cancelFolder')?.addEventListener('click', closeFolder);
  folderModal?.addEventListener('click', (e) => { if (e.target === folderModal) closeFolder(); });

  document.getElementById('createFolder')?.addEventListener('click', () => {
    const name = (document.getElementById('folderName')?.value || '').trim() || 'Untitled folder';
    files.unshift({
      id: Date.now(),
      name,
      type: 'folder',
      size: '0 items',
      modified: 'Just now',
      starred: false
    });
    closeFolder();
    render(filtered());
    toast('Folder “‘ + name + ’” created', 'ok');
  });

  // Counter animation
  document.querySelectorAll('.stat-val[data-count]').forEach((el) => {
    const target = parseInt(el.dataset.count, 10);
    let cur = 0;
    const step = Math.ceil(target / 35);
    const t = setInterval(() => {
      cur += step;
      if (cur >= target) { cur = target; clearInterval(t); }
      el.textContent = cur.toLocaleString();
    }, 30);
  });

  render(files);
})();
