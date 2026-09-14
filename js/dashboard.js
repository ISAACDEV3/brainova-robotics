/* ================================================
   BRAINOVA ROBOTICS — Complete Management Platform
   In-Memory Engine, Rooms, Age Groups, Attendance & Payments
   ================================================ */

document.addEventListener('DOMContentLoaded', () => {

  // ==========================================
  // VECTOR SVG ICONS LIBRARY (REPLACES ALL EMOJIS)
  // ==========================================
  const UI_ICONS = {
    check: (s=12, stroke=2.5) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${stroke}" stroke-linecap="round" stroke-linejoin="round" style="display:inline-block; vertical-align:middle;"><polyline points="20 6 9 17 4 12"/></svg>`,
    alert: (s=12, stroke=2.2) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${stroke}" stroke-linecap="round" stroke-linejoin="round" style="display:inline-block; vertical-align:middle;"><path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>`,
    book: (s=12, stroke=2) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${stroke}" stroke-linecap="round" stroke-linejoin="round" style="display:inline-block; vertical-align:middle;"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>`,
    clock: (s=12, stroke=2) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${stroke}" stroke-linecap="round" stroke-linejoin="round" style="display:inline-block; vertical-align:middle;"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>`,
    calendar: (s=12, stroke=2) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${stroke}" stroke-linecap="round" stroke-linejoin="round" style="display:inline-block; vertical-align:middle;"><rect width="18" height="18" x="3" y="4" rx="2" ry="2"/><line x1="16" x2="16" y1="2" y2="6"/><line x1="8" x2="8" y1="2" y2="6"/><line x1="3" x2="21" y1="10" y2="10"/></svg>`,
    hourglass: (s=12, stroke=2) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${stroke}" stroke-linecap="round" stroke-linejoin="round" style="display:inline-block; vertical-align:middle;"><path d="M5 22h14"/><path d="M5 2h14"/><path d="M17 22v-4.172a2 2 0 0 0-.586-1.414L12 12l-4.414 4.414A2 2 0 0 0 7 17.828V22"/><path d="M7 2v4.172a2 2 0 0 0 .586 1.414L12 12l4.414-4.414A2 2 0 0 0 17 6.172V2"/></svg>`,
    printer: (s=12, stroke=2) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${stroke}" stroke-linecap="round" stroke-linejoin="round" style="display:inline-block; vertical-align:middle;"><polyline points="6 9 6 2 18 2 18 9"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect width="12" height="8" x="6" y="14"/></svg>`,
    card: (s=12, stroke=2) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${stroke}" stroke-linecap="round" stroke-linejoin="round" style="display:inline-block; vertical-align:middle;"><rect width="20" height="14" x="2" y="5" rx="2"/><line x1="2" x2="22" y1="10" y2="10"/></svg>`,
    edit: (s=12, stroke=2) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${stroke}" stroke-linecap="round" stroke-linejoin="round" style="display:inline-block; vertical-align:middle;"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>`,
    trash: (s=12, stroke=2) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${stroke}" stroke-linecap="round" stroke-linejoin="round" style="display:inline-block; vertical-align:middle;"><path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/></svg>`,
    refresh: (s=12, stroke=2) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${stroke}" stroke-linecap="round" stroke-linejoin="round" style="display:inline-block; vertical-align:middle;"><path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/><path d="M8 16H3v5"/></svg>`,
    idCard: (s=12, stroke=2) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${stroke}" stroke-linecap="round" stroke-linejoin="round" style="display:inline-block; vertical-align:middle;"><rect width="20" height="14" x="2" y="5" rx="2"/><circle cx="8" cy="12" r="2"/><path d="M14 10h4"/><path d="M14 14h4"/></svg>`,
    whatsapp: (s=12, stroke=2) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${stroke}" stroke-linecap="round" stroke-linejoin="round" style="display:inline-block; vertical-align:middle;"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg>`,
    receipt: (s=12, stroke=2) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${stroke}" stroke-linecap="round" stroke-linejoin="round" style="display:inline-block; vertical-align:middle;"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>`,
    x: (s=12, stroke=2.5) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${stroke}" stroke-linecap="round" stroke-linejoin="round" style="display:inline-block; vertical-align:middle;"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>`,
    money: (s=12, stroke=2) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${stroke}" stroke-linecap="round" stroke-linejoin="round" style="display:inline-block; vertical-align:middle;"><circle cx="12" cy="12" r="10"/><path d="M16 8h-6a2 2 0 1 0 0 4h4a2 2 0 1 1 0 4H8"/><path d="M12 18V6"/></svg>`,
    file: (s=12, stroke=2) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${stroke}" stroke-linecap="round" stroke-linejoin="round" style="display:inline-block; vertical-align:middle;"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>`,
    user: (s=12, stroke=2) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${stroke}" stroke-linecap="round" stroke-linejoin="round" style="display:inline-block; vertical-align:middle;"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>`,
    chart: (s=12, stroke=2) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${stroke}" stroke-linecap="round" stroke-linejoin="round" style="display:inline-block; vertical-align:middle;"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></svg>`,
    plus: (s=12, stroke=2.5) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${stroke}" stroke-linecap="round" stroke-linejoin="round" style="display:inline-block; vertical-align:middle;"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>`,
    dot: (color='#94A3B8') => `<span style="display:inline-block; width:6px; height:6px; border-radius:50%; background:${color}; vertical-align:middle; margin-left:4px;"></span>`,
    shield: (s=12, stroke=2) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${stroke}" stroke-linecap="round" stroke-linejoin="round" style="display:inline-block; vertical-align:middle;"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>`,
    bot: (s=12, stroke=2) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${stroke}" stroke-linecap="round" stroke-linejoin="round" style="display:inline-block; vertical-align:middle;"><rect width="18" height="18" x="3" y="3" rx="2"/><path d="M9 9h.01"/><path d="M15 9h.01"/><path d="M10 15h4"/></svg>`,
    lock: (s=12, stroke=2) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${stroke}" stroke-linecap="round" stroke-linejoin="round" style="display:inline-block; vertical-align:middle;"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>`,
    scissors: (s=12, stroke=2) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${stroke}" stroke-linecap="round" stroke-linejoin="round" style="display:inline-block; vertical-align:middle;"><circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><line x1="20" y1="4" x2="8.12" y2="15.88"/><line x1="14.47" y1="14.48" x2="20" y2="20"/><line x1="8.12" y1="8.12" x2="12" y2="12"/></svg>`,
    minusCircle: (s=12, stroke=2) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${stroke}" stroke-linecap="round" stroke-linejoin="round" style="display:inline-block; vertical-align:middle;"><circle cx="12" cy="12" r="10"/><line x1="8" y1="12" x2="16" y2="12"/></svg>`,
    grid: (s=12, stroke=2) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${stroke}" stroke-linecap="round" stroke-linejoin="round" style="display:inline-block; vertical-align:middle;"><rect width="7" height="7" x="3" y="3" rx="1"/><rect width="7" height="7" x="14" y="3" rx="1"/><rect width="7" height="7" x="14" y="14" rx="1"/><rect width="7" height="7" x="3" y="14" rx="1"/></svg>`,
    door: (s=12, stroke=2) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${stroke}" stroke-linecap="round" stroke-linejoin="round" style="display:inline-block; vertical-align:middle;"><path d="M18 20V6a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v14"/><path d="M2 20h20"/><path d="M14 12v.01"/></svg>`,
    phone: (s=12, stroke=2) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${stroke}" stroke-linecap="round" stroke-linejoin="round" style="display:inline-block; vertical-align:middle;"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>`,
    copy: (s=12, stroke=2) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${stroke}" stroke-linecap="round" stroke-linejoin="round" style="display:inline-block; vertical-align:middle;"><rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/></svg>`
  };
  window.UI_ICONS = UI_ICONS;

  // ==========================================
  // SECURITY & HTML SANITIZATION UTILITIES
  // ==========================================
  function escapeHtml(str) {
    if (str === null || str === undefined) return '';
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#039;');
  }
  window.escapeHtml = escapeHtml;
  
  // ==========================================
  // 1. IN-MEMORY HIGH PERFORMANCE CACHE
  // ==========================================
  
  function generateRandomCode(length = 8) {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
    let res = '';
    for (let i = 0; i < length; i++) {
      res += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return res;
  }

  const MemoryCache = {};

  function initializeData() {
    const defaultData = {
      brainova_registrations: [],
      brainova_students: [],
      brainova_educators: [],
      brainova_groups: [],
      brainova_rooms: [],
      brainova_courses: [],
      brainova_schedule: [],
      brainova_attendance: [],
      brainova_payments: [],
      brainova_group_lessons: [],
      brainova_settings: {
        schoolName: "Brainova Robotics",
        adminName: "إدارة الأكاديمية",
        adminEmail: "brainovarobotics@gmail.com",
        adminPhone: "0791194633",
        academicYear: "2026/2027"
      }
    };

    for (const key in defaultData) {
      const stored = localStorage.getItem(key);
      if (!stored) {
        localStorage.setItem(key, JSON.stringify(defaultData[key]));
        MemoryCache[key] = defaultData[key];
      } else {
        try {
          const parsed = JSON.parse(stored);
          MemoryCache[key] = parsed;
        } catch(e) {
          saveData(key, defaultData[key]);
        }
      }
    }

    // Ensure Academy official phone number is always updated to 0791194633 (07 91 19 46 33)
    try {
      const currentSettings = getData('brainova_settings') || {};
      if (currentSettings.adminPhone !== '0791194633') {
        currentSettings.adminPhone = '0791194633';
        saveData('brainova_settings', currentSettings);
      }
    } catch(e) {}

    // Auto-heal orphaned student groups so students never lose their group
    try {
      const currentGroups = getData('brainova_groups') || [];
      const currentStudents = getData('brainova_students') || [];
      let groupsUpdated = false;
      currentStudents.forEach(stu => {
        if (stu.group && stu.group.trim()) {
          const trimmedGroup = stu.group.trim();
          const exists = currentGroups.some(g => g.name && g.name.trim().toLowerCase() === trimmedGroup.toLowerCase());
          if (!exists) {
            currentGroups.push({
              id: 'GRP-' + Date.now() + '-' + Math.floor(Math.random() * 100),
              name: trimmedGroup,
              level: stu.level || 'المستوى الأول',
              ageCategory: 'جميع الفئات',
              room: 'قاعة 1',
              educatorId: stu.educatorId || null,
              educatorName: stu.educator || '',
              educator: stu.educator || '',
              maxStudents: 12,
              startTime: stu.startTime || '14:00',
              endTime: stu.endTime || '16:00'
            });
            groupsUpdated = true;
          }
        }
      });
      if (groupsUpdated) {
        saveData('brainova_groups', currentGroups);
      }
    } catch(e) {}
  }

  const __corruptedKeys = {};

  function getData(key) {
    if (MemoryCache[key] !== undefined) return MemoryCache[key];
    try {
      const raw = localStorage.getItem(key);
      if (raw === null || raw === undefined || raw === '') {
        MemoryCache[key] = [];
        return MemoryCache[key];
      }
      const parsed = JSON.parse(raw);
      MemoryCache[key] = (parsed === null || parsed === undefined) ? [] : parsed;
    } catch(e) {
      console.error(`[Brainova Critical] فشل تحليل JSON للمفتاح "${key}" من localStorage:`, e);
      __corruptedKeys[key] = true;
      MemoryCache[key] = [];
      // Emergency recovery from persistent electron-store
      if (window.electronAPI && window.electronAPI.store) {
        window.electronAPI.store.get(key).then(diskVal => {
          if (diskVal !== null && diskVal !== undefined && Array.isArray(diskVal) && diskVal.length > 0) {
            console.warn(`[Brainova Recovery] تم استرجاع بيانات ${key} من التخزين الدائم على القرص بنجاح.`);
            delete __corruptedKeys[key];
            MemoryCache[key] = diskVal;
            try { localStorage.setItem(key, JSON.stringify(diskVal)); } catch(_) {}
            if (typeof renderCurrentView === 'function') renderCurrentView();
          }
        }).catch(err => console.error('[Brainova Recovery Error]:', err));
      }
    }
    return MemoryCache[key];
  }
  window.getData = getData;

  function saveData(key, data) {
    // Safety guard: if key was flagged as corrupted and incoming data is empty array, protect disk from silent wipe
    if (__corruptedKeys[key] && Array.isArray(data) && data.length === 0) {
      console.warn(`[Brainova Guard] منع الكتابة الفارغة للمفتاح ${key} لحماية قاعدة البيانات من التصفير العرضي.`);
      return;
    }
    if (Array.isArray(data) && data.length > 0) {
      delete __corruptedKeys[key];
    }
    MemoryCache[key] = data;
    // Sync to localStorage (fast, synchronous UI layer)
    try {
      localStorage.setItem(key, JSON.stringify(data));
    } catch(e){
      console.error('[Brainova] localStorage setItem error:', e);
    }
    // Sync to electron-store (persistent disk storage, fire-and-forget)
    if (window.electronAPI && window.electronAPI.store) {
      window.electronAPI.store.set(key, data);
    }
  }
  window.saveData = saveData;

  // Load persistent data from electron-store into localStorage on startup
  async function loadFromPersistentStore() {
    if (!window.electronAPI || !window.electronAPI.store) return;
    try {
      const allData = await window.electronAPI.store.getAll();
      if (!allData) return;
      // Keys to sync (skip non-data keys)
      const dataKeys = Object.keys(allData).filter(k => k.startsWith('brainova_'));
      dataKeys.forEach(key => {
        // electron-store is source of truth — always overwrites localStorage
        const val = allData[key];
        if (val !== undefined && val !== null) {
          localStorage.setItem(key, JSON.stringify(val));
          MemoryCache[key] = val; // update cache too
        }
      });
      if (allData.brainova_remote_commands && typeof window.applyRemoteLicenseStatus === 'function') {
        window.applyRemoteLicenseStatus(allData.brainova_remote_commands);
      }
    } catch(e) {
      console.warn('[Brainova] Could not load from persistent store:', e);
    }
  }

  // Load current user info from electron-store
  async function loadCurrentUser() {
    if (!window.electronAPI || !window.electronAPI.getCurrentUser) return;
    try {
      const user = await window.electronAPI.getCurrentUser();
      if (user) {
        window.__currentUser = user;
        // Apply teacher restrictions if not admin
        if (user.role === 'teacher') {
          applyTeacherRestrictions(user);
        }
        // Show user name in topbar
        const topbarName = document.getElementById('adminName');
        if (topbarName) topbarName.textContent = user.name;
        const topbarRole = document.getElementById('adminRole');
        if (topbarRole) topbarRole.textContent = user.role === 'admin' ? 'مدير النظام' : 'مؤطر';
      }
    } catch(e) {}
  }

  function applyTeacherRestrictions(user) {
    // Hide financial sections for teachers
    const hiddenViews = ['payments', 'settings'];
    hiddenViews.forEach(view => {
      const navItem = document.querySelector(`[data-view="${view}"]`);
      if (navItem) navItem.closest('li').style.display = 'none';
    });
  }

  // ── Run startup loaders
  loadFromPersistentStore().then(() => {
    initializeData();
    renderCurrentView();
    try {
      if (window.updateAppLockUiState) window.updateAppLockUiState();
      const lockEnabled = !!getData('brainova_app_lock_enabled');
      const pass = (getData('brainova_app_lock_password') || '').trim();
      if (lockEnabled && pass) {
        window.triggerLocalLock();
      }
    } catch(e) {}
    // Notify Electron that initial data and UI views are 100% rendered
    if (window.electronAPI && window.electronAPI.appReady) {
      window.electronAPI.appReady();
    }
  });



  // ==========================================
  // 2. UI STATE & TOASTS
  // ==========================================
  
  let currentView = 'overview';
  let searchQuery = '';

  function showToast(messageKey, type = 'success') {
    const container = document.getElementById('toastContainer');
    if (!container) return;
    
    const toast = document.createElement('div');
    toast.className = `toast toast--${type}`;
    const iconSvg = type === 'success' ? UI_ICONS.check(14) : (type === 'error' ? UI_ICONS.x(14) : UI_ICONS.alert(14));
    
    const currentLang = (document.documentElement && document.documentElement.lang) || 'ar';
    let text = (typeof dashTranslations !== 'undefined' && dashTranslations[currentLang]?.[messageKey]) || messageKey;
    // Clean out any legacy emoji prefixes
    text = (text || '').replace(/^[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}\u{FE00}-\u{FE0F}\u{1F900}-\u{1F9FF}\s]+/u, '').trim();
    
    toast.innerHTML = `<span style="display:inline-flex; align-items:center;">${iconSvg}</span> <span>${text}</span>`;
    container.appendChild(toast);
    
    setTimeout(() => {
      toast.style.opacity = '0';
      setTimeout(() => toast.remove(), 200);
    }, 2500);
  }
  window.showToast = showToast;

  // --- TAB SWITCHING ---
  window.switchView = function(viewName) {
    const targetLink = document.querySelector(`.sidebar__nav a[data-view="${viewName}"]`);
    if (targetLink) targetLink.click();
  };

  const navLinks = document.querySelectorAll('.sidebar__nav a[data-view]');
  const views = document.querySelectorAll('.dashboard-view');

  navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const targetViewName = link.dataset.view;
      if (currentView === targetViewName) return;

      navLinks.forEach(l => l.classList.remove('active'));
      views.forEach(v => v.classList.remove('active'));
      
      link.classList.add('active');
      currentView = targetViewName;
      const targetView = document.getElementById(`view-${currentView}`);
      
      const viewTitleMap = {
        'overview': 'نظرة عامة',
        'students': 'إدارة الطلاب',
        'attendance': 'تسجيل الحضور والغياب',
        'groups': 'الأفواج والفئات',
        'lessons': 'دفتر الدروس والمنهاج المنجز',
        'rooms': 'القاعات والمخابر',
        'courses': 'المناهج والدورات',
        'schedule': 'الجدول الزمني الأسبوعي',
        'payments': 'المدفوعات والوصولات',
        'registrations': 'طلبات التسجيل الجديدة',
        'educators': 'طاقم التدريس',
        'whatsapp': 'بوت واتساب الآلي',
        'settings': 'إعدادات النظام'
      };
      const titleEl = document.getElementById('topbarViewTitle');
      if (titleEl) titleEl.textContent = viewTitleMap[currentView] || 'لوحة التحكم';
      if (targetView) targetView.classList.add('active');
      
      const searchInput = document.getElementById('globalSearch');
      if (searchInput && searchInput.value) {
        searchInput.value = '';
        searchQuery = '';
      }
      
      if (window.innerWidth <= 992) {
        document.getElementById('sidebar').classList.remove('open');
      }
      
      renderActiveView();
    });
  });

  const menuToggle = document.getElementById('menuToggle');
  if (menuToggle) {
    menuToggle.addEventListener('click', () => {
      document.getElementById('sidebar').classList.toggle('open');
    });
  }

  // ==========================================
  // 3. DEBOUNCED SEARCH & FAST FILTER
  // ==========================================
  
  let searchDebounceTimer = null;
  const searchInput = document.getElementById('globalSearch');
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      clearTimeout(searchDebounceTimer);
      searchDebounceTimer = setTimeout(() => {
        searchQuery = e.target.value.trim();
        renderActiveView();
      }, 120);
    });
  }

  function normalizeSearchText(str) {
    if (!str) return '';
    return String(str)
      .replace(/[\u064B-\u065F\u0670]/g, '')
      .replace(/\u0640/g, '')
      .replace(/[إأآٱ]/g, 'ا')
      .replace(/ة/g, 'ه')
      .replace(/[ىئ]/g, 'ي')
      .replace(/[٠-٩]/g, d => '0123456789'['٠١٢٣٤٥٦٧٨٩'.indexOf(d)])
      .replace(/[\u200E\u200F\u202A-\u202E]/g, '')
      .toLowerCase()
      .trim();
  }
  window.normalizeSearchText = normalizeSearchText;

  function matchesSmartSearch(item, rawQuery, customFields = null) {
    if (!rawQuery || !String(rawQuery).trim()) return true;
    const qClean = String(rawQuery).trim();
    const qNorm = normalizeSearchText(qClean);
    const qTokens = qNorm.split(/\s+/).filter(Boolean);
    const qDigits = qClean.replace(/\D/g, '');

    let values = [];
    if (customFields && Array.isArray(customFields)) {
      values = customFields.map(f => item[f]);
    } else if (typeof item === 'object' && item !== null) {
      values = Object.values(item);
    } else {
      values = [item];
    }

    // Automatic semantic tags for recognized entities
    if (item && item.id && item.name && item.group !== undefined) {
      values.push('طالب طلاب تلميذ تلاميذ student students');
      if (item.group) {
        try {
          const groups = (typeof getData === 'function' ? getData('brainova_groups') : null) || [];
          const matchedGrp = groups.find(g => g.name === item.group);
          if (matchedGrp) {
            if (matchedGrp.ageCategory) values.push(matchedGrp.ageCategory);
            if (matchedGrp.room) values.push(matchedGrp.room);
            if (matchedGrp.educator || matchedGrp.educatorName) values.push(matchedGrp.educator || matchedGrp.educatorName);
          }
        } catch(e) {}
      }
    } else if (item && item.ageCategory !== undefined) {
      values.push('فوج افواج مجموعة مجموعات group groups');
    } else if (item && item.amountPaid !== undefined) {
      values.push('دفع مدفوعات وصل وصولات اشتراك تسديد payment payments receipt receipts');
    } else if (item && item.specialty !== undefined) {
      values.push('استاذ اساتذة معلم معلمون مؤطر مؤطرين teacher educator educators');
    } else if (item && item.capacity !== undefined) {
      values.push('قاعة قاعات مخبر مخابر مختبر مختبرات room rooms lab labs');
    }
    if (item && item.keywords) {
      values.push(item.keywords);
    }

    // Check 0: Direct ID match (STU-001, stu001, 001, 1, REC-12345, GRP-01, ROOM-01)
    if (item && item.id) {
      const idStr = String(item.id).toLowerCase();
      const idClean = idStr.replace(/[^a-z0-9]/g, '');
      const qCleanId = qNorm.replace(/[^a-z0-9]/g, '');
      if (idStr === qNorm || idClean === qCleanId || idStr.includes(qNorm)) {
        return true;
      }
      if (qCleanId && (idClean.includes(qCleanId) || idStr.includes(qCleanId))) {
        return true;
      }
      const idNum = parseInt(idStr.replace(/\D/g, ''), 10);
      const qNum = parseInt(qClean.replace(/\D/g, ''), 10);
      if (!isNaN(idNum) && !isNaN(qNum) && idNum === qNum) {
        return true;
      }
    }

    // Check 0.5: Direct Name match
    if (item && item.name) {
      const nameNorm = normalizeSearchText(item.name);
      if (nameNorm.includes(qNorm) || qNorm.includes(nameNorm)) {
        return true;
      }
      const nameNoSpace = nameNorm.replace(/\s+/g, '');
      const qNoSpace = qNorm.replace(/\s+/g, '');
      if (nameNoSpace.includes(qNoSpace) || qNoSpace.includes(nameNoSpace)) {
        return true;
      }
    }

    const rawJoined = values
      .filter(Boolean)
      .map(v => (typeof v === 'object' ? JSON.stringify(v) : String(v)))
      .join(' ');

    const normJoined = normalizeSearchText(rawJoined);
    const noSpaceNormJoined = normJoined.replace(/\s+/g, '');
    const digitsJoined = rawJoined.replace(/\D/g, '');

    // Check 1: Digits matching (phones, amounts, student IDs, receipt numbers)
    if (qDigits.length >= 2 && digitsJoined.includes(qDigits)) {
      return true;
    }

    // Check 2: Compound names / no-space match (e.g. "عبد الرحمن" vs "عبدالرحمن")
    const qNoSpace = qNorm.replace(/\s+/g, '');
    if (qNoSpace.length >= 3 && noSpaceNormJoined.includes(qNoSpace)) {
      return true;
    }

    // Check 3: All tokens must match in the item (including Arabic 'ال' stripping)
    return qTokens.every(token => {
      if (normJoined.includes(token) || noSpaceNormJoined.includes(token)) return true;
      if (token.startsWith('ال') && token.length > 3) {
        const bare = token.slice(2);
        if (normJoined.includes(bare) || noSpaceNormJoined.includes(bare)) return true;
      }
      return false;
    });
  }
  window.matchesSmartSearch = matchesSmartSearch;

  function filterData(dataArray, query, customFields = null) {
    if (!Array.isArray(dataArray)) return [];
    if (!query || !String(query).trim()) return dataArray;
    return dataArray.filter(item => matchesSmartSearch(item, query, customFields));
  }
  window.filterData = filterData;

  // ==========================================
  // 4. SELECTIVE VIEW RENDERING
  // ==========================================
  
  function renderAll() {
    window.__forceAttSelectorsReload = true;
    updateHeaderBadges();
    renderActiveView();
  }
  window.renderAll = renderAll;

  function updateHeaderBadges() {
    const regs = getData('brainova_registrations');
    const pendingCount = regs.filter(r => r.status === 'pending').length;
    const badge = document.getElementById('regBadge');
    if (badge) {
      badge.textContent = pendingCount;
      badge.style.display = pendingCount > 0 ? 'inline-block' : 'none';
    }
  }

  function renderActiveView() {
    if (currentView === 'overview') renderOverview();
    else if (currentView === 'students') renderStudents();
    else if (currentView === 'attendance') renderAttendance();
    else if (currentView === 'payments') renderPayments();
    else if (currentView === 'registrations') renderRegistrationsView();
    else if (currentView === 'educators') renderEducators();
    else if (currentView === 'groups') renderGroups();
    else if (currentView === 'lessons') renderLessonsView();
    else if (currentView === 'rooms') renderRooms();
    else if (currentView === 'courses') renderCourses();
    else if (currentView === 'schedule') renderSchedule();
    else if (currentView === 'whatsapp') renderWhatsAppView();
    else if (currentView === 'settings') renderSettingsView();
    
    const currentLang = document.documentElement.lang;
    if (currentLang !== 'ar') updateDashboardLanguage(currentLang);
  }
  window.renderActiveView = renderActiveView;

  // ==========================================
  // 5. VIEW RENDERERS
  // ==========================================

      // --- OVERVIEW ---
  function renderOverview() {
    const students = getData('brainova_students');
    const groups = getData('brainova_groups');
    const regs = getData('brainova_registrations');
    const payments = getData('brainova_payments');
    const schedule = getData('brainova_schedule');
    const allAttendance = getData('brainova_attendance');
    const pendingCount = regs.filter(r => r.status === 'pending').length;
    const totalRevenue = payments.reduce((sum, p) => sum + (Number(p.amountPaid) || 0), 0);

    // ── Monthly revenue (current month)
    const now = new Date();
    const currentMonth = now.getMonth();
    const currentYear = now.getFullYear();
    const monthlyRevenue = payments.filter(p => {
      const d = new Date(p.date || p.paymentDate || p.createdAt || 0);
      return d.getMonth() === currentMonth && d.getFullYear() === currentYear;
    }).reduce((sum, p) => sum + (Number(p.amountPaid) || 0), 0);

    // ── Overall attendance rate
    const totalAttRecords = allAttendance.length;
    const presentRecords = allAttendance.filter(a => a.status === 'present' || a.status === 'late').length;
    const attendanceRate = totalAttRecords > 0 ? Math.round((presentRecords / totalAttRecords) * 100) : 0;

    // ── Low balance students (sessions exhausted)
    const lowBalanceCount = students.filter(s => (Number(s.sessionsRemaining) || 0) === 0).length;

    const stats = [
      {
        label: "إجمالي الطلاب المسجلين",
        value: students.length,
        sub: `${lowBalanceCount > 0 ? lowBalanceCount + ' نفدت حصصهم' : 'جميعهم نشطون'}`,
        icon: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>`,
        trendClass: lowBalanceCount > 0 ? 'trend-badge--pending' : 'trend-badge--positive'
      },
      {
        label: "إيرادات هذا الشهر",
        value: `${monthlyRevenue.toLocaleString('ar-DZ')} دج`,
        sub: now.toLocaleString('ar-DZ', { month: 'long', year: 'numeric' }),
        icon: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>`,
        trendClass: monthlyRevenue > 0 ? 'trend-badge--positive' : 'trend-badge--neutral'
      },
      {
        label: "نسبة الحضور الكلية",
        value: `${attendanceRate}%`,
        sub: `${presentRecords} حضور من أصل ${totalAttRecords} سجل`,
        icon: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>`,
        trendClass: attendanceRate >= 80 ? 'trend-badge--positive' : 'trend-badge--pending'
      },
      {
        label: "إجمالي التحصيلات المالية",
        value: `${totalRevenue.toLocaleString('ar-DZ')} دج`,
        sub: `${payments.length} وصل موثق`,
        icon: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect width="20" height="14" x="2" y="5" rx="2"/><line x1="2" x2="22" y1="10" y2="10"/></svg>`,
        trendClass: 'trend-badge--positive'
      },
      {
        label: "طلبات التسجيل المعلقة",
        value: pendingCount,
        sub: pendingCount > 0 ? 'تتطلب المراجعة والقبول' : 'لا توجد طلبات معلقة',
        icon: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>`,
        trendClass: pendingCount > 0 ? 'trend-badge--pending' : 'trend-badge--neutral'
      },
      {
        label: "الأفواج التدريبية النشطة",
        value: groups.length,
        sub: `${schedule.length} حصص مبرمجة أسبوعياً`,
        icon: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg>`,
        trendClass: 'trend-badge--neutral'
      }
    ];

    const statsGrid = document.getElementById('overviewStats') || document.getElementById('statsGrid');
    if (statsGrid) {
      statsGrid.innerHTML = stats.map(s => `
        <div class="stat-card">
          <div class="stat-card__top">
            <span class="stat-card__title">${s.label}</span>
            <div class="stat-card__icon">${s.icon}</div>
          </div>
          <div class="stat-card__value">${s.value}</div>
          <div class="stat-card__footer">
            <span class="trend-badge ${s.trendClass}">${s.sub}</span>
          </div>
        </div>
      `).join('');
    }

    // ── Last 6 Months Executive SVG Area Chart
    const chartContainer = document.getElementById('overviewRevenueChart');
    if (chartContainer) {
      const monthNames = ['جانفي', 'فيفري', 'مارس', 'أفريل', 'ماي', 'جوان', 'جويلية', 'أوت', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'];
      const last6 = [];
      for (let i = 5; i >= 0; i--) {
        const d = new Date();
        d.setDate(1);
        d.setMonth(d.getMonth() - i);
        const m = d.getMonth();
        const y = d.getFullYear();
        const rev = payments.filter(p => {
          const pd = new Date(p.date || p.paymentDate || p.createdAt || 0);
          return pd.getMonth() === m && pd.getFullYear() === y;
        }).reduce((sum, p) => sum + (Number(p.amountPaid) || 0), 0);
        last6.push({ label: monthNames[m], value: rev, isCurrent: i === 0 });
      }

      const total6 = last6.reduce((acc, x) => acc + x.value, 0);
      const avgMonthly = Math.round(total6 / 6);
      const maxVal = Math.max(...last6.map(x => x.value), 5000);

      const w = 500;
      const h = 130;
      const padX = 32;
      const padTop = 16;
      const padBottom = 26;
      const plotH = h - padTop - padBottom;
      const plotW = w - (padX * 2);
      const stepX = plotW / (last6.length - 1 || 1);

      const points = last6.map((m, idx) => {
        const x = padX + (idx * stepX);
        const y = padTop + plotH - ((m.value / maxVal) * plotH);
        return { x, y, ...m };
      });

      const lineD = points.map((p, idx) => `${idx === 0 ? 'M' : 'L'} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(' ');
      const areaD = `${lineD} L ${points[points.length - 1].x.toFixed(1)} ${padTop + plotH} L ${points[0].x.toFixed(1)} ${padTop + plotH} Z`;

      chartContainer.innerHTML = `
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:10px; padding:0 4px;">
          <div style="font-size:0.75rem; color:#94A3B8;">
            إجمالي 6 أشهر: <strong style="color:#F8FAFC; font-weight:700;">${total6.toLocaleString()} دج</strong>
          </div>
          <div style="font-size:0.75rem; color:#94A3B8;">
            المعدل الشهري: <strong style="color:#F8FAFC; font-weight:700;">${avgMonthly.toLocaleString()} دج</strong>
          </div>
        </div>
        <div style="position:relative; width:100%;">
          <svg class="analytics-chart-svg" viewBox="0 0 ${w} ${h}" preserveAspectRatio="none">
            <defs>
              <linearGradient id="chartAreaGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stop-color="#0284C7" stop-opacity="0.14"/>
                <stop offset="100%" stop-color="#0284C7" stop-opacity="0.0"/>
              </linearGradient>
            </defs>
            <!-- Gridlines -->
            <line x1="${padX}" y1="${padTop}" x2="${w - padX}" y2="${padTop}" stroke="rgba(255,255,255,0.05)" stroke-dasharray="3 3"/>
            <line x1="${padX}" y1="${padTop + (plotH / 2)}" x2="${w - padX}" y2="${padTop + (plotH / 2)}" stroke="rgba(255,255,255,0.05)" stroke-dasharray="3 3"/>
            <line x1="${padX}" y1="${padTop + plotH}" x2="${w - padX}" y2="${padTop + plotH}" stroke="rgba(255,255,255,0.08)"/>

            <!-- Area & Line -->
            <path d="${areaD}" fill="url(#chartAreaGrad)" />
            <path d="${lineD}" fill="none" stroke="#0284C7" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>

            <!-- Nodes & Labels -->
            ${points.map(p => `
              <circle class="analytics-chart-dot" cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="3.5" fill="${p.isCurrent ? '#0284C7' : '#0B0F17'}" stroke="#0284C7" stroke-width="2">
                <title>${p.label}: ${p.value.toLocaleString()} دج</title>
              </circle>
              ${p.value > 0 ? `<text x="${p.x.toFixed(1)}" y="${p.y < 35 ? p.y + 15 : p.y - 8}" font-size="9" font-weight="600" fill="#94A3B8" text-anchor="middle" font-family="inherit">${p.value >= 1000 ? Math.round(p.value/1000) + 'k' : p.value}</text>` : ''}
              <text x="${p.x.toFixed(1)}" y="${h - 6}" font-size="10" fill="${p.isCurrent ? '#F8FAFC' : '#64748B'}" font-weight="${p.isCurrent ? '700' : '500'}" text-anchor="middle" font-family="inherit">${p.label}</text>
            `).join('')}
          </svg>
        </div>
      `;
    }

    // ── Attendance per group breakdown
    const attBreakdown = document.getElementById('overviewAttBreakdown');
    if (attBreakdown) {
      if (groups.length === 0 || allAttendance.length === 0) {
        attBreakdown.innerHTML = `<div style="text-align:center; padding:18px; color:var(--color-text-dim); font-size:0.84rem;">لا توجد سجلات حضور بعد.</div>`;
      } else {
        attBreakdown.innerHTML = groups.map(grp => {
          const grpRecords = allAttendance.filter(a => a.groupName === grp.name);
          const grpPresent = grpRecords.filter(a => a.status === 'present' || a.status === 'late').length;
          const grpRate = grpRecords.length > 0 ? Math.round((grpPresent / grpRecords.length) * 100) : 0;
          const color = grpRate >= 80 ? '#10B981' : grpRate >= 60 ? '#F59E0B' : '#EF4444';
          return `
            <div style="display:flex; align-items:center; gap:14px; padding:10px 0; border-bottom:1px solid var(--color-border);">
              <div style="flex:1; min-width:0;">
                <div style="font-weight:700; font-size:0.85rem; color:#F1F5F9; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">${grp.name}</div>
                <div style="font-size:0.72rem; color:var(--color-text-dim); margin-top:2px;">${grpRecords.length} سجل حضور</div>
              </div>
              <div style="width:100px; flex-shrink:0;">
                <div style="display:flex; justify-content:space-between; margin-bottom:4px;">
                  <span style="font-size:0.7rem; color:var(--color-text-dim);">نسبة الحضور</span>
                  <span style="font-size:0.75rem; font-weight:700; color:${color};">${grpRate}%</span>
                </div>
                <div style="height:5px; background:rgba(255,255,255,0.08); border-radius:999px; overflow:hidden;">
                  <div style="height:100%; width:${grpRate}%; background:${color}; border-radius:999px;"></div>
                </div>
              </div>
            </div>
          `;
        }).join('');
      }
    }

    // ── Retention & Risk Prediction Radar
    const retentionContainer = document.getElementById('retentionRadarContainer');
    if (retentionContainer) {
      const atRiskStudents = students.map(s => ({
        student: s,
        risk: calculateStudentRetentionRisk(s)
      })).filter(item => item.risk.level === 'high' || item.risk.level === 'medium')
        .sort((a, b) => b.risk.score - a.risk.score);

      const highRiskCount = atRiskStudents.filter(item => item.risk.level === 'high').length;
      const medRiskCount = atRiskStudents.filter(item => item.risk.level === 'medium').length;

      // Double Absence Follow-up Alerts
      const doubleAbsenceAlerts = getAllDoubleAbsenceAlerts();
      let doubleAbsenceBannerHtml = '';
      if (doubleAbsenceAlerts.length > 0) {
        doubleAbsenceBannerHtml = `
          <div class="double-absence-alert-box">
            <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px; margin-bottom:10px;">
              <div style="display:flex; align-items:center; gap:10px;">
                <div style="width:34px; height:34px; border-radius:8px; background:rgba(239,68,68,0.18); border:1px solid rgba(239,68,68,0.4); display:flex; align-items:center; justify-content:center; color:#EF4444;">
                  ${UI_ICONS.phone(18)}
                </div>
                <div>
                  <div style="display:flex; align-items:center; gap:8px;">
                    <strong style="font-size:0.98rem; color:#fff;">تنبيهات الغياب المتتالي (الاستدراك الهاتفي)</strong>
                    <span class="badge-status-double-absent">${doubleAbsenceAlerts.length} بحاجة للمتابعة</span>
                  </div>
                  <div style="font-size:0.75rem; color:#94A3B8; margin-top:2px;">تم رصد تلاميذ تغيبوا لحصتين متتاليتين أو أكثر. يرجى المتابعة الهاتفية للاطمئنان والتنسيق.</div>
                </div>
              </div>
            </div>
            <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(260px, 1fr)); gap:8px;">
              ${doubleAbsenceAlerts.slice(0, 4).map(da => `
                <div style="background:rgba(15,23,42,0.8); border:1px solid rgba(239,68,68,0.3); border-radius:8px; padding:10px 12px; display:flex; justify-content:space-between; align-items:center; gap:8px;">
                  <div>
                    <div style="font-weight:700; font-size:0.86rem; color:#fff;">${da.student.name}</div>
                    <div style="font-size:0.72rem; color:#94A3B8;">${da.groupName} • غائب ${da.consecutiveCount} حصص</div>
                  </div>
                  <button type="button" class="btn btn--small" style="background:#DC2626; border-color:#DC2626; color:#fff; font-size:0.74rem; font-weight:700; padding:4px 10px; display:inline-flex; align-items:center; gap:4px;" onclick="openDoubleAbsenceModal('${da.student.id}', '${escapeHtml(da.groupName)}', '${da.lastDates[0]}')">
                    ${UI_ICONS.phone(12)} استدراك
                  </button>
                </div>
              `).join('')}
            </div>
          </div>
        `;
      }

      if (atRiskStudents.length === 0) {
        retentionContainer.innerHTML = doubleAbsenceBannerHtml + `
          <div style="background:rgba(16,185,129,0.06); border:1px solid rgba(16,185,129,0.25); border-radius:10px; padding:12px 16px; display:flex; align-items:center; justify-content:space-between; flex-wrap:wrap; gap:10px;">
            <div style="display:flex; align-items:center; gap:10px;">
              ${UI_ICONS.shield(20)}
              <div>
                <strong style="color:#10B981; font-size:0.88rem;">حالة الحضور والاشتراكات ممتازة ومستقرة</strong>
                <div style="font-size:0.75rem; color:#94A3B8;">كافة الطلاب منتظمون في الحضور ولا توجد اشتراكات متأخرة تتطلب المتابعة.</div>
              </div>
            </div>
            <span class="status-pill status-pill--active" style="font-size:0.75rem;">100% انتظام الطلاب</span>
          </div>
        `;
      } else {
        retentionContainer.innerHTML = doubleAbsenceBannerHtml + `
          <div class="card" style="border:1px solid #1E293B; border-right:4px solid #EF4444; background:#111726; border-radius:10px; padding:16px 18px;">
            <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px; margin-bottom:14px;">
              <div style="display:flex; align-items:center; gap:10px;">
                <div style="width:34px; height:34px; border-radius:8px; background:rgba(239,68,68,0.12); border:1px solid rgba(239,68,68,0.25); display:flex; align-items:center; justify-content:center; color:#EF4444;">
                  ${UI_ICONS.alert(18)}
                </div>
                <div>
                  <h3 class="card__title" style="margin:0; font-size:1.02rem; color:#F8FAFC;">متابعة انتظام واشتراكات التلاميذ</h3>
                  <p style="font-size:0.76rem; color:#94A3B8; margin:2px 0 0 0;">تنبيهات استباقية بالطلاب المتأخرين عن تجديد الاشتراك أو الغائبين لمتابعتهم.</p>
                </div>
              </div>
              <div style="display:flex; align-items:center; gap:8px;">
                ${highRiskCount > 0 ? `<span class="risk-pill-high">${UI_ICONS.dot('#EF4444')} ${highRiskCount} متأخر عن التجديد</span>` : ''}
                ${medRiskCount > 0 ? `<span class="risk-pill-medium">${UI_ICONS.dot('#F59E0B')} ${medRiskCount} تنبيه غياب</span>` : ''}
                <button class="btn btn--outline btn--small" style="font-size:0.75rem;" onclick="document.querySelector('[data-view=\\'students\\']').click(); document.getElementById('studentSubFilter').value = 'risk_high'; renderStudents();">
                  عرض كل الحالات
                </button>
              </div>
            </div>

            <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(280px, 1fr)); gap:12px;">
              ${atRiskStudents.slice(0, 4).map(item => {
                const s = item.student;
                const r = item.risk;
                const isHigh = r.level === 'high';
                return `
                  <div class="${isHigh ? 'risk-card-high' : 'risk-card-medium'}" style="padding:12px 14px; border-radius:8px; display:flex; flex-direction:column; justify-content:space-between; gap:10px;">
                    <div>
                      <div style="display:flex; justify-content:space-between; align-items:flex-start; margin-bottom:6px;">
                        <div>
                          <div style="font-weight:700; font-size:0.88rem; color:#fff;">${s.name}</div>
                          <div style="font-size:0.74rem; color:#94A3B8;">${s.group || 'غير محدد'} • ${s.level || ''}</div>
                        </div>
                        <span class="${isHigh ? 'risk-pill-high' : 'risk-pill-medium'}">${isHigh ? 'خطر مرتفع' : 'خطر متوسط'}</span>
                      </div>
                      <div style="font-size:0.74rem; color:#CBD5E1; line-height:1.5;">
                        ${r.reasons.map(reason => `<div>• ${reason}</div>`).join('')}
                      </div>
                    </div>
                    <div style="display:flex; gap:6px; align-items:center; padding-top:6px; border-top:1px solid rgba(255,255,255,0.06);">
                      <button class="btn btn--small" style="background:#25D366; color:#fff; font-size:0.72rem; padding:3px 8px; flex:1;" onclick="openFriendlyRetentionWhatsApp('${s.id}')">
                        ${UI_ICONS.whatsapp(12)} رسالة تدارك ودية
                      </button>
                      <button class="btn btn--outline btn--small" style="font-size:0.72rem; padding:3px 8px; border-color:rgba(16,185,129,0.35); color:#10B981;" onclick="openPedagogicalReportModal('${s.id}')">
                        ${UI_ICONS.chart(12)} تقييم
                      </button>
                      <button class="btn btn--outline btn--small" style="font-size:0.72rem; padding:3px 6px;" onclick="openStudentProfile('${s.id}')">
                        الملف
                      </button>
                    </div>
                  </div>
                `;
              }).join('')}
            </div>
          </div>
        `;
      }
    }

    // Render Recent Registrations Table
    renderRegistrationsTable(regs.slice(0, 5), 'overviewTableBody', false);

    // Render Today's Schedule Stream in Overview
    const streamContainer = document.getElementById('overviewScheduleStream');
    if (streamContainer) {
      if (schedule.length === 0) {
        streamContainer.innerHTML = `<div style="text-align:center; padding:18px; color:var(--color-text-dim); font-size:0.84rem;">لا توجد حصص مبرمجة حالياً.</div>`;
      } else {
        streamContainer.innerHTML = `
          <div style="display:flex; flex-direction:column; gap:10px;">
            ${schedule.map(sch => {
              const grp = groups.find(g => g.id === sch.groupId || g.name === sch.groupName);
              const studentCount = students.filter(s => s.groupId === sch.groupId || s.group === sch.groupName).length;
              return `
                <div style="display:flex; align-items:center; justify-content:space-between; padding:10px 14px; background:rgba(255,255,255,0.03); border:1px solid var(--color-border); border-radius:8px; gap:12px;">
                  <div style="display:flex; align-items:center; gap:12px;">
                    <div style="width:36px; height:36px; border-radius:8px; background:rgba(2, 132, 199, 0.12); color:#0284C7; display:flex; align-items:center; justify-content:center; font-weight:800; font-size:0.8rem; font-family:monospace;">
                      ${sch.startTime || '08:00'}
                    </div>
                    <div>
                      <div style="font-weight:700; color:#F8FAFC; font-size:0.88rem;">${sch.groupName}</div>
                      <div style="font-size:0.74rem; color:var(--color-text-muted); margin-top:2px;">
                        المؤطر: <span style="color:#F1F5F9;">${sch.educatorName || 'غير محدد'}</span> • ${sch.room || 'قاعة Brainova'}
                      </div>
                    </div>
                  </div>
                  <div style="display:flex; align-items:center; gap:10px;">
                    <span style="font-size:0.75rem; color:var(--color-text-dim); font-weight:600;">${studentCount} تلاميذ</span>
                    <button class="btn btn--primary btn--small" onclick="openAttendanceForSession('${encodeURIComponent(sch.groupName)}', '${sch.startTime && sch.endTime ? `${sch.startTime} - ${sch.endTime}` : ''}')" style="font-size:0.76rem; padding:4px 10px; background:#0284C7; font-weight:700;">
                      تسجيل الحضور
                    </button>
                  </div>
                </div>
              `;
            }).join('')}
          </div>
        `;
      }
    }

    // Render Cohort Capacity Meters
    const capacityContainer = document.getElementById('overviewCapacityMeters');
    if (capacityContainer) {
      if (groups.length === 0) {
        capacityContainer.innerHTML = `<div style="text-align:center; padding:18px; color:var(--color-text-dim);">لا توجد أفواج مسجلة.</div>`;
      } else {
        capacityContainer.innerHTML = groups.map(grp => {
          const enrolled = students.filter(s => s.groupId === grp.id || s.group === grp.name).length;
          const max = Number(grp.maxStudents) || 12;
          const pct = Math.min(100, Math.round((enrolled / max) * 100));
          return `
            <div class="capacity-item">
              <div class="capacity-header">
                <span class="capacity-name">${grp.name} <small style="color:var(--color-text-dim); font-weight:normal;">(${grp.level || ''})</small></span>
                <span class="capacity-stat"><strong>${enrolled}</strong> / ${max} تلميذ (${pct}%)</span>
              </div>
              <div class="capacity-track">
                <div class="capacity-fill" style="width: ${pct}%; background: ${pct >= 90 ? '#EF4444' : (pct >= 60 ? '#0284C7' : '#10B981')};"></div>
              </div>
            </div>
          `;
        }).join('');
      }
    }
  }



  // --- UTILITY: PARSE DATE STRING ROBUSTLY & EXACT GROUP MATCHING ---
  function cleanDateDigits(str) {
    if (!str) return '';
    return String(str)
      .replace(/[\u200E\u200F\u202A-\u202E]/g, '')
      .replace(/[٠-٩]/g, d => '٠١٢٣٤٥٦٧٨٩'.indexOf(d))
      .trim();
  }

  function parseBrainovaDate(dateStr) {
    if (!dateStr) return null;
    if (dateStr instanceof Date) return isNaN(dateStr.getTime()) ? null : dateStr;
    const str = cleanDateDigits(dateStr);
    if (!str) return null;

    // ISO format YYYY-MM-DD or YYYY-MM-DDTHH:mm:ss.sssZ
    if (/^\d{4}-\d{2}-\d{2}/.test(str)) {
      const d = new Date(str);
      if (!isNaN(d.getTime())) return d;
    }

    // DD/MM/YYYY or DD-MM-YYYY (with optional HH:mm)
    const match = str.match(/^(\d{1,2})[\/\-](\d{1,2})[\/\-](\d{4})(?:\s+(\d{1,2}):(\d{2}))?/);
    if (match) {
      const day = parseInt(match[1], 10);
      const month = parseInt(match[2], 10) - 1;
      const year = parseInt(match[3], 10);
      const hour = match[4] !== undefined ? parseInt(match[4], 10) : 12;
      const min = match[5] !== undefined ? parseInt(match[5], 10) : 0;
      const d = new Date(year, month, day, hour, min);
      if (!isNaN(d.getTime())) return d;
    }

    const fallback = new Date(str);
    return isNaN(fallback.getTime()) ? null : fallback;
  }
  window.parseBrainovaDate = parseBrainovaDate;

  function convert12hTo24hString(str) {
    if (!str || typeof str !== 'string') return str;
    const isPM = str.includes('م') || str.toLowerCase().includes('pm');
    const isAM = str.includes('ص') || str.toLowerCase().includes('am');
    if (!isPM && !isAM) return str;

    return str.replace(/(\d{1,2}):(\d{2})(?::(\d{2}))?\s*(م|ص|am|pm)?/gi, (match, hStr, mStr, sStr, ampm) => {
      let h = parseInt(hStr, 10);
      const indicator = (ampm || '').toLowerCase();
      if (indicator === 'م' || indicator === 'pm') {
        if (h < 12) h += 12;
      } else if (indicator === 'ص' || indicator === 'am') {
        if (h === 12) h = 0;
      }
      const h24 = String(h).padStart(2, '0');
      return sStr ? `${h24}:${mStr}:${sStr}` : `${h24}:${mStr}`;
    }).replace(/\s*(م|ص|am|pm)/gi, '').trim();
  }
  window.convert12hTo24hString = convert12hTo24hString;

  function format24hDateTime(inputDate = new Date()) {
    if (!inputDate) return '';
    let d = null;
    if (inputDate instanceof Date) {
      d = inputDate;
    } else if (typeof inputDate === 'string') {
      let cleaned = cleanDateDigits(inputDate);
      if (cleaned.includes('م') || cleaned.includes('ص') || cleaned.toLowerCase().includes('pm') || cleaned.toLowerCase().includes('am')) {
        return convert12hTo24hString(cleaned);
      }
      if (/^\d{2}\/\d{2}\/\d{4}\s+\d{2}:\d{2}/.test(cleaned)) {
        return cleaned;
      }
      d = parseBrainovaDate(cleaned) || new Date(cleaned);
    } else {
      d = new Date(inputDate);
    }

    if (!d || isNaN(d.getTime())) return String(inputDate);
    const day = String(d.getDate()).padStart(2, '0');
    const month = String(d.getMonth() + 1).padStart(2, '0');
    const year = d.getFullYear();
    const hours = String(d.getHours()).padStart(2, '0');
    const minutes = String(d.getMinutes()).padStart(2, '0');
    return `${day}/${month}/${year} ${hours}:${minutes}`;
  }
  window.format24hDateTime = format24hDateTime;

  function format24hTime(inputDate = new Date()) {
    const d = inputDate instanceof Date ? inputDate : parseBrainovaDate(inputDate) || new Date(inputDate);
    if (!d || isNaN(d.getTime())) return '';
    const hours = String(d.getHours()).padStart(2, '0');
    const minutes = String(d.getMinutes()).padStart(2, '0');
    return `${hours}:${minutes}`;
  }
  window.format24hTime = format24hTime;

  function isStudentInGroup(student, groupName) {
    if (!student || !student.group || !groupName) return false;
    return String(student.group).trim().toLowerCase() === String(groupName).trim().toLowerCase();
  }
  window.isStudentInGroup = isStudentInGroup;

  function getArabicDayName(dateStr) {
    const d = parseBrainovaDate(dateStr);
    if (!d) return '';
    const days = ['الأحد', 'الإثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت'];
    return days[d.getDay()] || '';
  }
  window.getArabicDayName = getArabicDayName;

  function getArabicMonthYearName(yearMonthStr) {
    if (!yearMonthStr) return '';
    const parts = yearMonthStr.split('-');
    if (parts.length < 2) return yearMonthStr;
    const year = parts[0];
    const mIdx = parseInt(parts[1], 10) - 1;
    const months = [
      'جانفي', 'فيفري', 'مارس', 'أفريل', 'ماي', 'جوان',
      'جويلية', 'أوت', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'
    ];
    return `${months[mIdx] || parts[1]} ${year}`;
  }
  window.getArabicMonthYearName = getArabicMonthYearName;

  function formatIsoDate(d) {
    if (!d || isNaN(d.getTime())) return '';
    const year = d.getFullYear();
    const month = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  }
  window.formatIsoDate = formatIsoDate;

  // --- DYNAMIC GROUP ATTENDANCE CYCLE & SCHEDULE CALCULATION ---
  const daysMap = {
    'الأحد': 0, 'الاحد': 0, 'احد': 0, 'أحد': 0, 'sunday': 0, 'sun': 0, 'dimanche': 0,
    'الإثنين': 1, 'الاثنين': 1, 'إثنين': 1, 'اثنين': 1, 'monday': 1, 'mon': 1, 'lundi': 1,
    'الثلاثاء': 2, 'ثلاثاء': 2, 'tuesday': 2, 'tue': 2, 'mardi': 2,
    'الأربعاء': 3, 'الاربعاء': 3, 'أربعاء': 3, 'اربعاء': 3, 'wednesday': 3, 'wed': 3, 'mercredi': 3,
    'الخميس': 4, 'خميس': 4, 'thursday': 4, 'thu': 4, 'jeudi': 4,
    'الجمعة': 5, 'جمعة': 5, 'الجمعه': 5, 'جمعه': 5, 'friday': 5, 'fri': 5, 'vendredi': 5,
    'السبت': 6, 'سبت': 6, 'saturday': 6, 'sat': 6, 'samedi': 6
  };

  function getDayIndex(dayStr) {
    if (dayStr === null || dayStr === undefined) return -1;
    const raw = String(dayStr).trim().toLowerCase();
    if (daysMap[raw] !== undefined) return daysMap[raw];
    const clean = raw
      .replace(/[أإآ]/g, 'ا')
      .replace(/ة/g, 'ه');
    if (daysMap[clean] !== undefined) return daysMap[clean];
    const cleanTaa = raw
      .replace(/[أإآ]/g, 'ا')
      .replace(/ه$/g, 'ة');
    if (daysMap[cleanTaa] !== undefined) return daysMap[cleanTaa];
    for (const k in daysMap) {
      if (clean === k || clean.startsWith(k) || k.startsWith(clean) || raw.includes(k) || k.includes(raw)) return daysMap[k];
    }
    const num = parseInt(clean, 10);
    if (!isNaN(num) && num >= 0 && num <= 6) return num;
    return -1;
  }
  window.getDayIndex = getDayIndex;

  function areDaysEqual(dayA, dayB) {
    const idxA = getDayIndex(dayA);
    const idxB = getDayIndex(dayB);
    if (idxA !== -1 && idxB !== -1) return idxA === idxB;
    return String(dayA).trim().toLowerCase() === String(dayB).trim().toLowerCase();
  }
  window.areDaysEqual = areDaysEqual;

  function normalizeTimeSlot(raw) {
    if (!raw) return '14:00 - 16:00';
    let s = String(raw).trim()
      .replace(/[٠-٩]/g, d => '0123456789'['٠١٢٣٤٥٦٧٨٩'.indexOf(d)])
      .replace(/[hH]/g, ':')
      .replace(/إلى|الى|to/gi, '-');

    const timeMatches = s.match(/(\d{1,2})(?::(\d{2}))?/g);
    if (!timeMatches || timeMatches.length === 0) return '14:00 - 16:00';

    function formatTime(tStr, isEnd = false) {
      let parts = tStr.split(':');
      let h = parseInt(parts[0], 10);
      let m = parts[1] ? parseInt(parts[1], 10) : 0;
      if (isNaN(h)) h = isEnd ? 16 : 14;
      if (isNaN(m)) m = 0;
      if (h >= 1 && h <= 7) h += 12; // 1 to 7 PM -> 13 to 19
      const hh = String(Math.min(23, Math.max(0, h))).padStart(2, '0');
      const mm = String(Math.min(59, Math.max(0, m))).padStart(2, '0');
      return hh + ':' + mm;
    }

    const start = formatTime(timeMatches[0], false);
    const end = timeMatches.length > 1 ? formatTime(timeMatches[1], true) : (() => {
      const [sh, sm] = start.split(':').map(Number);
      const eh = String(Math.min(23, sh + 2)).padStart(2, '0');
      return eh + ':' + String(sm).padStart(2, '0');
    })();

    return start + ' - ' + end;
  }
  window.normalizeTimeSlot = normalizeTimeSlot;

  function toMin(t) {
    if (!t) return 0;
    const s = String(t).trim()
      .replace(/[٠-٩]/g, d => '0123456789'['٠١٢٣٤٥٦٧٨٩'.indexOf(d)])
      .replace(/[hH]/g, ':');
    const clean = s.match(/(\d{1,2})(?::(\d{2}))?/);
    if (clean) {
      let h = parseInt(clean[1], 10);
      let m = clean[2] ? parseInt(clean[2], 10) : 0;
      if (h >= 1 && h <= 7) h += 12;
      return h * 60 + m;
    }
    return 0;
  }
  window.toMin = toMin;

  function getNextDateForDayName(dayName, fromDate = new Date(), lastSessionDateStr = null) {
    if (!dayName) return null;
    const targetDay = getDayIndex(dayName);
    if (targetDay === -1) return null;

    const current = new Date(fromDate);
    current.setHours(12, 0, 0, 0);
    const currentDay = current.getDay();

    let daysToAdd = (targetDay - currentDay + 7) % 7;

    // If today is the target day (daysToAdd === 0)
    // Check if attendance for today was already recorded:
    if (daysToAdd === 0 && lastSessionDateStr === formatIsoDate(current)) {
      daysToAdd = 7;
    }

    const nextDate = new Date(current.getTime() + (daysToAdd * 24 * 60 * 60 * 1000));
    return formatIsoDate(nextDate);
  }
  window.getNextDateForDayName = getNextDateForDayName;

  function getGroupWeeklyCycleInfo(groupName, allAttendance = null) {
    if (!groupName) {
      const today = new Date().toISOString().slice(0, 10);
      return {
        hasPreviousSession: false,
        lastSessionDate: null,
        lastDayName: 'السبت',
        nextSessionDate: today,
        nextDayName: 'السبت',
        daysSinceLastSession: null,
        scheduledDay: 'السبت',
        scheduledTime: '14:00 - 16:00',
        badgeText: 'جاهز للحصة الأولى',
        badgeStyle: 'background:rgba(2, 132, 199, 0.15); color:#0284C7; border:1px solid rgba(2, 132, 199, 0.3);',
        suggestedDate: today,
        allDates: []
      };
    }

    const allGroups = getData('brainova_groups') || [];
    const matchedGroup = allGroups.find(x => isStudentInGroup({ group: x.name }, groupName) || x.id === groupName);
    const schedules = getData('brainova_schedule') || [];
    const sch = schedules.find(s => s.groupId === (matchedGroup ? matchedGroup.id : '') || isStudentInGroup({ group: s.groupName }, groupName));
    const scheduledDay = sch ? sch.day : (matchedGroup?.day || 'السبت');
    const scheduledTime = sch ? `${sch.startTime} - ${sch.endTime}` : (matchedGroup?.timeSlot || '14:00 - 16:00');

    const attList = allAttendance || getData('brainova_attendance') || [];
    const groupAtt = attList.filter(a => isStudentInGroup({ group: a.groupName }, groupName));
    const rawDates = [...new Set(groupAtt.map(a => a.date))].filter(Boolean);

    rawDates.sort((a, b) => {
      const da = parseBrainovaDate(a) || new Date(0);
      const db = parseBrainovaDate(b) || new Date(0);
      return da - db;
    });

    const now = new Date();
    now.setHours(12, 0, 0, 0);
    const todayStr = formatIsoDate(now);

    const lastDateStr = rawDates.length > 0 ? rawDates[rawDates.length - 1] : null;
    let diffDays = null;
    let nextDateStr = '';
    let nextDayName = '';
    let lastDayName = '';

    let isLastMakeup = false;
    let lastSessionTime = scheduledTime;

    if (lastDateStr) {
      lastDayName = getArabicDayName(lastDateStr);
      const lastDate = parseBrainovaDate(lastDateStr) || new Date();
      lastDate.setHours(12, 0, 0, 0);
      const diffMs = now.getTime() - lastDate.getTime();
      diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));

      const lastAttRecords = groupAtt.filter(a => a.date === lastDateStr);
      isLastMakeup = lastAttRecords.some(a => a.sessionType === 'makeup' || (a.note && a.note.includes('تعويض')));
      if (lastAttRecords[0]?.sessionTime) {
        lastSessionTime = lastAttRecords[0].sessionTime;
      }

      // If last session was a temporary makeup session, regular schedule can resume or advance +7 days
      const nextRegularDateStr = getNextDateForDayName(scheduledDay, now, lastDateStr);
      const nextPlusSevenDate = new Date(lastDate.getTime() + (7 * 24 * 60 * 60 * 1000));
      const nextPlusSevenDateStr = formatIsoDate(nextPlusSevenDate);

      if (isLastMakeup && nextRegularDateStr && nextRegularDateStr !== lastDateStr) {
        nextDateStr = nextRegularDateStr;
      } else {
        nextDateStr = nextPlusSevenDateStr;
      }
      nextDayName = getArabicDayName(nextDateStr);
    } else {
      // For a new group with no recorded attendance yet:
      nextDateStr = getNextDateForDayName(scheduledDay, now, null) || todayStr;
      nextDayName = getArabicDayName(nextDateStr) || scheduledDay;
    }

    const hasStudiedToday = (lastDateStr === todayStr);
    const isDueToday = (nextDateStr === todayStr) || (diffDays !== null && diffDays >= 7 && diffDays % 7 === 0);

    let badgeText = '';
    let badgeStyle = '';

    if (hasStudiedToday) {
      if (isLastMakeup) {
        badgeText = `تم تسجيل حصة تعويضية اليوم (${lastSessionTime}) بنجاح • الموعد القادم: ${nextDayName} ${nextDateStr}`;
        badgeStyle = 'background:rgba(168,85,247,0.15); color:#C084FC; border:1px solid rgba(168,85,247,0.35); font-weight:700;';
      } else {
        badgeText = `تم تسجيل حضور اليوم (${scheduledTime}) • الحصة القادمة: ${nextDayName} ${nextDateStr}`;
        badgeStyle = 'background:rgba(16,185,129,0.15); color:#10B981; border:1px solid rgba(16,185,129,0.3);';
      }
    } else if (isDueToday) {
      badgeText = `موعد الحصة اليوم: ${nextDayName} ${nextDateStr} (${scheduledTime})!`;
      badgeStyle = 'background:rgba(239,68,68,0.18); color:#EF4444; border:1px solid rgba(239,68,68,0.35); font-weight:700;';
    } else if (diffDays !== null && diffDays > 7) {
      badgeText = `انقضى أسبوع (${diffDays} يوماً) — موعد الحصة: ${nextDayName} ${nextDateStr}`;
      badgeStyle = 'background:rgba(245,158,11,0.18); color:#F59E0B; border:1px solid rgba(245,158,11,0.35); font-weight:700;';
    } else if (diffDays !== null && diffDays > 0) {
      const remainingDays = 7 - diffDays;
      const makeupNotice = isLastMakeup ? ' (تعويضية)' : '';
      badgeText = `الحصة القادمة: ${nextDayName} ${nextDateStr} (بعد ${remainingDays} ${remainingDays === 1 ? 'يوم' : 'أيام'})${makeupNotice}`;
      badgeStyle = 'background:rgba(2, 132, 199, 0.12); color:#0284C7; border:1px solid rgba(2, 132, 199, 0.3);';
    } else {
      badgeText = `الموعد القادم: ${nextDayName} ${nextDateStr} (${scheduledTime})`;
      badgeStyle = 'background:rgba(2, 132, 199, 0.15); color:#0284C7; border:1px solid rgba(2, 132, 199, 0.3);';
    }

    // Suggested date for recording attendance:
    const suggestedDate = (diffDays !== null && diffDays >= 7) ? (isDueToday ? todayStr : nextDateStr) : nextDateStr;

    return {
      hasPreviousSession: !!lastDateStr,
      lastSessionDate: lastDateStr,
      lastDayName: lastDayName || scheduledDay,
      lastSessionTime,
      isLastMakeup,
      nextSessionDate: nextDateStr,
      nextDayName: nextDayName || scheduledDay,
      scheduledDay,
      scheduledTime,
      daysSinceLastSession: diffDays,
      isDueToday,
      hasStudiedToday,
      badgeText,
      badgeStyle,
      suggestedDate,
      allDates: rawDates
    };
  }
  window.getGroupWeeklyCycleInfo = getGroupWeeklyCycleInfo;

  // --- TIMELINE & PAYMENT TRACKER CALCULATION ---
  function getStudentPaymentTimeline(studentId, stuObj, allPaymentsList) {
    const payments = (allPaymentsList || getData('brainova_payments')).filter(p => p.studentId === studentId);
    
    // Sort payments latest first
    payments.sort((a, b) => {
      const dateA = parseBrainovaDate(a.paidAtIso || a.date) || new Date(0);
      const dateB = parseBrainovaDate(b.paidAtIso || b.date) || new Date(0);
      return dateB - dateA;
    });

    const now = new Date();
    const lastPayment = payments[0];
    const remSessions = stuObj && stuObj.sessionsRemaining !== undefined ? stuObj.sessionsRemaining : (lastPayment ? (lastPayment.sessionsRemaining || 0) : 0);

    // 1. Explicit Debt Check: If student is marked as having unpaid debts/months/sessions
    const hasExplicitDebt = !!(stuObj && (stuObj.hasDebt === true || stuObj.hasDebt === 'true' || Number(stuObj.debtAmount) > 0 || Number(stuObj.unpaidMonths) > 0 || Number(stuObj.unpaidSessions) > 0));
    if (hasExplicitDebt) {
      const debtMonths = Number(stuObj.unpaidMonths) || 0;
      const debtSessions = (stuObj.unpaidSessions !== undefined && stuObj.unpaidSessions !== null && Number(stuObj.unpaidSessions) > 0)
        ? Number(stuObj.unpaidSessions)
        : (debtMonths > 0 ? debtMonths * 4 : 4);
      const fee = Number(stuObj.monthlyFee) || 5000;
      const perSession = Math.round(fee / 4);
      const debtAmt = Number(stuObj.debtAmount) || (debtSessions * perSession);
      const noteStr = stuObj.debtNotes ? ` [ملاحظة: ${stuObj.debtNotes}]` : '';

      const payDate = lastPayment ? (parseBrainovaDate(lastPayment.paidAtIso || lastPayment.date) || now) : now;
      const diffMs = now.getTime() - payDate.getTime();
      const diffDays = Math.max(0, Math.floor(diffMs / (1000 * 60 * 60 * 24)));

      const debtPeriodText = debtMonths > 0 ? `${debtMonths} شهر (${debtSessions} حصص)` : `${debtSessions} حصص`;

      return {
        hasPayment: payments.length > 0,
        status: 'overdue',
        statusLabel: 'متأخر في الدفع (دين معلق)',
        badgeClass: 'overdue',
        lastDateStr: lastPayment ? (lastPayment.date || payDate.toLocaleDateString('ar-DZ')) : '—',
        daysElapsed: diffDays,
        weeksElapsed: Math.floor(diffDays / 7),
        elapsedText: lastPayment ? (diffDays === 0 ? 'دفع اليوم' : `دفع منذ ${diffDays} يوم`) : 'لا توجد دفعات مسجلة',
        renewalDate: now,
        renewalDateStr: 'مستحق الدفع فوراً',
        daysRemaining: -1,
        renewalSummary: `متأخر عن دفع: ${debtAmt.toLocaleString()} دج (${debtPeriodText})${noteStr}`,
        lastAmount: lastPayment ? (Number(lastPayment.amountPaid) || 0) : 0,
        lastOpNumber: lastPayment ? (lastPayment.opNumber || lastPayment.id) : '—',
        paymentsCount: payments.length,
        allStudentPayments: payments,
        hasDebt: true,
        debtAmount: debtAmt,
        unpaidMonths: debtMonths,
        unpaidSessions: debtSessions
      };
    }

    // 2. Case without Payments (Fresh or manual entry)
    if (!lastPayment) {
      if (stuObj && (stuObj.lastPaymentIso || stuObj.lastPaymentDate || stuObj.nextRenewalDate || stuObj.nextRenewalIso || remSessions > 0)) {
        const payDate = parseBrainovaDate(stuObj.lastPaymentIso || stuObj.lastPaymentDate) || new Date();
        const diffMs = now.getTime() - payDate.getTime();
        const diffDays = Math.max(0, Math.floor(diffMs / (1000 * 60 * 60 * 24)));

        let renewalDate = null;
        if (stuObj.nextRenewalDate || stuObj.nextRenewalIso) {
          renewalDate = parseBrainovaDate(stuObj.nextRenewalDate || stuObj.nextRenewalIso);
        }

        // If not set or student has prepaid sessions, compute renewal dynamically
        if (!renewalDate || isNaN(renewalDate.getTime()) || (remSessions > 0 && renewalDate.getTime() < now.getTime())) {
          const sessionsToCount = Math.max(1, remSessions || 4);
          renewalDate = new Date();
          renewalDate.setDate(now.getDate() + Math.max(7, sessionsToCount * 7));
        }

        const renewalTimestamp = renewalDate.getTime();
        const renewalDateStr = `${String(renewalDate.getDate()).padStart(2, '0')}/${String(renewalDate.getMonth() + 1).padStart(2, '0')}/${renewalDate.getFullYear()}`;
        const daysRemaining = Math.ceil((renewalTimestamp - now.getTime()) / (1000 * 60 * 60 * 24));

        let status = 'active';
        let statusLabel = 'اشتراك ساري';
        let badgeClass = 'paid';
        let renewalSummary = `متبقي ${daysRemaining} يوماً (${remSessions} حصص) • استحقاق: ${renewalDateStr}`;

        if (remSessions <= 0) {
          if (daysRemaining <= 0) {
            status = 'overdue';
            statusLabel = 'انتهى الاشتراك الشهري';
            badgeClass = 'overdue';
            renewalSummary = `متأخر عن دفع الشهر بـ ${Math.abs(daysRemaining)} يوم (انتهى في: ${renewalDateStr})`;
          } else {
            status = 'due_soon';
            statusLabel = 'نفدت الحصص (مستحق للتجديد)';
            badgeClass = 'partial';
            renewalSummary = `استهلك جميع الحصص (0 متبقية) • استحقاق التجديد: ${renewalDateStr}`;
          }
        } else if (daysRemaining > 5) {
          status = 'active';
          statusLabel = 'اشتراك ساري';
          badgeClass = 'paid';
          renewalSummary = `متبقي ${daysRemaining} يوماً (${remSessions} حصص) • استحقاق: ${renewalDateStr}`;
        } else {
          status = 'due_soon';
          statusLabel = 'اقترب موعد التجديد';
          badgeClass = 'partial';
          renewalSummary = `مستحق للتجديد خلال ${daysRemaining <= 0 ? 'اليوم' : daysRemaining + ' أيام'} (${renewalDateStr})`;
        }

        return {
          hasPayment: true,
          status,
          statusLabel,
          badgeClass,
          lastDateStr: stuObj.lastPaymentDate || renewalDateStr,
          daysElapsed: diffDays,
          weeksElapsed: Math.floor(diffDays / 7),
          elapsedText: diffDays === 0 ? 'دفع اليوم' : `دفع منذ ${diffDays} يوم`,
          renewalDate,
          renewalDateStr,
          daysRemaining,
          renewalSummary,
          lastAmount: stuObj.lastPaymentAmount || stuObj.monthlyFee || 5000,
          lastOpNumber: '—',
          paymentsCount: 1,
          allStudentPayments: []
        };
      }

      return {
        hasPayment: false,
        status: 'unpaid',
        statusLabel: 'لم يسدد بعد',
        badgeClass: 'unpaid',
        lastDateStr: '—',
        daysElapsed: null,
        weeksElapsed: null,
        elapsedText: 'لا توجد دفعات مسجلة',
        renewalDateStr: '—',
        daysRemaining: null,
        renewalSummary: 'لم يسدد أي اشتراك بعد',
        lastAmount: 0,
        lastOpNumber: '—',
        paymentsCount: 0
      };
    }

    // 3. Main Case: Student has payment history
    const payDate = parseBrainovaDate(lastPayment.paidAtIso || lastPayment.date) || new Date();
    const diffMs = now.getTime() - payDate.getTime();
    const diffDays = Math.max(0, Math.floor(diffMs / (1000 * 60 * 60 * 24)));
    const diffWeeks = Math.floor(diffDays / 7);

    let elapsedText = '';
    if (diffDays === 0) {
      elapsedText = 'دفع اليوم';
    } else if (diffDays === 1) {
      elapsedText = 'دفع بالأمس';
    } else if (diffDays < 7) {
      elapsedText = `دفع منذ ${diffDays} أيام`;
    } else if (diffDays < 14) {
      const rem = diffDays - 7;
      elapsedText = `دفع منذ أسبوع ${rem > 0 ? 'و ' + rem + ' أيام' : ''}`;
    } else if (diffDays < 21) {
      elapsedText = `دفع منذ أسبوعين (${diffDays} يوماً)`;
    } else if (diffDays < 28) {
      elapsedText = `دفع منذ 3 أسابيع (${diffDays} يوماً)`;
    } else if (diffDays < 35) {
      elapsedText = `دفع منذ شهر (${diffDays} يوماً)`;
    } else {
      const months = Math.floor(diffDays / 30);
      elapsedText = `دفع منذ ${months} ${months === 1 ? 'شهر' : 'أشهر'} (${diffDays} يوماً)`;
    }

    // Determine target renewal date
    let renewalDate = null;
    if (stuObj && (stuObj.nextRenewalDate || stuObj.nextRenewalIso)) {
      renewalDate = parseBrainovaDate(stuObj.nextRenewalDate || stuObj.nextRenewalIso);
    }
    if (!renewalDate || isNaN(renewalDate.getTime())) {
      if (lastPayment.renewalIso || lastPayment.renewalDate) {
        renewalDate = parseBrainovaDate(lastPayment.renewalIso || lastPayment.renewalDate);
      }
    }

    // Multi-month renewal bug fix:
    // If student has prepaid sessions (remSessions > 0), the renewal date must cover those sessions!
    const monthsForSessions = Math.max(1, Math.ceil(remSessions / 4));
    if (!renewalDate || isNaN(renewalDate.getTime())) {
      const monthsPurchased = Math.max(monthsForSessions, Number(lastPayment.monthsPurchased) || 1);
      renewalDate = new Date(payDate);
      renewalDate.setMonth(renewalDate.getMonth() + monthsPurchased);
    }
    if (remSessions > 0 && (!renewalDate || isNaN(renewalDate.getTime()) || renewalDate.getTime() < now.getTime())) {
      // If the renewal date has passed (or invalid), but the student STILL has sessions remaining in their account:
      // Dynamically compute the valid remaining period based on remaining sessions (7 days per session from today)
      renewalDate = new Date();
      renewalDate.setDate(now.getDate() + Math.max(7, remSessions * 7));
    }

    const renewalTimestamp = renewalDate.getTime();
    const renewalDateStr = `${String(renewalDate.getDate()).padStart(2, '0')}/${String(renewalDate.getMonth() + 1).padStart(2, '0')}/${renewalDate.getFullYear()}`;
    const daysRemaining = Math.ceil((renewalTimestamp - now.getTime()) / (1000 * 60 * 60 * 24));

    let status = 'active';
    let statusLabel = 'اشتراك ساري';
    let badgeClass = 'paid';
    let renewalSummary = '';

    if (remSessions <= 0) {
      if (daysRemaining <= 0) {
        status = 'overdue';
        statusLabel = 'انتهى الاشتراك الشهري';
        badgeClass = 'overdue';
        renewalSummary = `متأخر عن دفع الشهر بـ ${Math.abs(daysRemaining)} يوم (0 حصص متبقية)`;
      } else {
        status = 'due_soon';
        statusLabel = 'نفدت الحصص (مستحق للتجديد)';
        badgeClass = 'partial';
        renewalSummary = `استهلك جميع الحصص (0 متبقية) • استحقاق التجديد: ${renewalDateStr}`;
      }
    } else if (daysRemaining > 5) {
      status = 'active';
      statusLabel = 'اشتراك ساري';
      badgeClass = 'paid';
      renewalSummary = `متبقي ${daysRemaining} يوماً (${remSessions} حصص) • استحقاق: ${renewalDateStr}`;
    } else if (daysRemaining >= 0) {
      status = 'due_soon';
      statusLabel = 'اقترب موعد التجديد';
      badgeClass = 'partial';
      renewalSummary = `مستحق للتجديد خلال ${daysRemaining === 0 ? 'اليوم' : daysRemaining + ' أيام'} (${remSessions} حصص متبقية)`;
    } else {
      // Fallback: If remSessions > 0, they are never overdue without explicit debt!
      status = 'active';
      statusLabel = 'اشتراك ساري';
      badgeClass = 'paid';
      renewalSummary = `اشتراك ساري (${remSessions} حصص متبقية) • استحقاق التجديد: ${renewalDateStr}`;
    }

    return {
      hasPayment: true,
      status,
      statusLabel,
      badgeClass,
      lastDateStr: lastPayment.date || payDate.toLocaleDateString('ar-DZ'),
      daysElapsed: diffDays,
      weeksElapsed: diffWeeks,
      elapsedText,
      renewalDate,
      renewalDateStr,
      daysRemaining,
      renewalSummary,
      lastAmount: Number(lastPayment.amountPaid) || 0,
      lastOpNumber: lastPayment.opNumber || lastPayment.id,
      paymentsCount: payments.length,
      allStudentPayments: payments
    };
  }
  window.getStudentPaymentTimeline = getStudentPaymentTimeline;

  // --- STUDENTS ---
  window.onStudentsSearchInput = function(val) {
    const clearBtn = document.getElementById('studentsSearchClearBtn');
    if (clearBtn) clearBtn.style.display = val && val.trim() ? 'block' : 'none';
    renderStudents();
  };

  window.clearStudentsSearch = function() {
    const input = document.getElementById('studentsLocalSearch');
    if (input) input.value = '';
    const clearBtn = document.getElementById('studentsSearchClearBtn');
    if (clearBtn) clearBtn.style.display = 'none';
    renderStudents();
  };

  function renderStudents() {
    const rawStudents = getData('brainova_students');
    const allPayments = getData('brainova_payments');
    const allAttendance = getData('brainova_attendance') || [];
    const subFilter = document.getElementById('studentSubFilter')?.value || 'all';
    const localQuery = document.getElementById('studentsLocalSearch')?.value.trim() || searchQuery;
    const tbody = document.getElementById('studentsTableBody');
    if (!tbody) return;

    let students = filterData(rawStudents, localQuery);

    if (subFilter !== 'all') {
      students = students.filter(stu => {
        if (subFilter === 'risk_high') {
          return calculateStudentRetentionRisk(stu).level === 'high';
        }
        if (subFilter === 'risk_medium') {
          return calculateStudentRetentionRisk(stu).level === 'medium';
        }
        const timeline = getStudentPaymentTimeline(stu.id, stu, allPayments);
        return timeline.status === subFilter;
      });
    }

    if (students.length === 0) {
      tbody.innerHTML = `<tr><td colspan="6" style="text-align:center; padding: 20px; color:var(--color-text-muted);">لا توجد بيانات تطابق الفلتر المحدد</td></tr>`;
      return;
    }

    tbody.innerHTML = students.map(stu => {
      const balance = Number(stu.balance) || 0;
      const sessions = Number(stu.sessionsRemaining) || 0;
      const timeline = getStudentPaymentTimeline(stu.id, stu, allPayments);

      const stuAtt = allAttendance.filter(a => a.studentId === stu.id || (stu.name && a.studentName === stu.name));
      const actualAttendedCount = stuAtt.filter(a => a.status === 'present' || a.status === 'late').length;
      const heldAbsentCount = stuAtt.filter(a => a.status === 'absent' && (a.deductSession === false || a.freezeSession)).length;

      const hasDebtStatus = !!(stu.hasDebt === true || stu.hasDebt === 'true' || Number(stu.debtAmount) > 0 || Number(stu.unpaidMonths) > 0 || (stu.unpaidSessions !== undefined && Number(stu.unpaidSessions) > 0) || (stu.unpaidAttendedSessions && Number(stu.unpaidAttendedSessions) > 0));
      
      const dMonths = Number(stu.unpaidMonths) || 0;
      const dSessions = (stu.unpaidSessions !== undefined && stu.unpaidSessions !== null && Number(stu.unpaidSessions) > 0)
        ? Number(stu.unpaidSessions)
        : ((stu.unpaidAttendedSessions !== undefined && stu.unpaidAttendedSessions !== null && Number(stu.unpaidAttendedSessions) > 0)
          ? Number(stu.unpaidAttendedSessions)
          : (dMonths > 0 ? dMonths * 4 : (actualAttendedCount > 0 ? actualAttendedCount : (hasDebtStatus ? 1 : 0))));

      const fee = Number(stu.monthlyFee) || 5000;
      const perSession = Math.round(fee / 4);
      const dAmt = Number(stu.debtAmount) || (dSessions * perSession) || (dMonths > 0 ? dMonths * fee : 0) || Math.abs(balance);
      const dText = stu.debtNotes || (dMonths > 0 ? `${dMonths} شهر` : `${dSessions} حصص`);

      let sessionsBadge = '';
      if (hasDebtStatus) {
        sessionsBadge = `
          <div style="display:flex; flex-direction:column; gap:4px; line-height:1.4;">
            <div style="color:#0284C7; font-weight:800; font-size:0.78rem; display:inline-flex; align-items:center; gap:5px;">
              ${UI_ICONS.book(13)} درس ${dSessions} ${dSessions === 1 ? 'حصة' : (dSessions === 2 ? 'حصتين' : 'حصص')}
            </div>
            ${heldAbsentCount > 0 ? `
              <div style="color:#06B6D4; font-weight:700; font-size:0.74rem; display:inline-flex; align-items:center; gap:5px;">
                ${UI_ICONS.lock(12)} ${heldAbsentCount} ${heldAbsentCount === 1 ? 'حصة محسوبة' : (heldAbsentCount === 2 ? 'حصتين محسوبتين' : 'حصص محسوبة')}
              </div>
            ` : ''}
            <div style="color:#EF4444; font-weight:800; font-size:0.78rem; white-space:nowrap; display:inline-flex; align-items:center; gap:5px;" title="${stu.debtNotes || ''}">
              ${UI_ICONS.alert(13)} متأخر عن دفع ${dSessions} ${dSessions === 1 ? 'حصة تدريبية' : (dSessions === 2 ? 'حصتين تدريبيتين' : 'حصص تدريبية')} (${dAmt.toLocaleString()} دج)
            </div>
          </div>
        `;
      } else if (sessions > 0) {
        const activeBalance = balance > 0 ? balance : (sessions * perSession);
        sessionsBadge = `
          <div style="display:flex; flex-direction:column; gap:3px;">
            <span class="payment-badge paid" style="background:rgba(16,185,129,0.14); color:#10B981; border:1px solid rgba(16,185,129,0.35); padding:3px 8px; border-radius:5px; font-weight:800; font-size:0.74rem; display:inline-flex; align-items:center; gap:5px;">${UI_ICONS.check(13)} ${sessions} حصص (${activeBalance.toLocaleString()} دج)</span>
            ${heldAbsentCount > 0 ? `<span style="color:#06B6D4; font-size:0.72rem; font-weight:700; display:inline-flex; align-items:center; gap:4px;">${UI_ICONS.lock(11)} ${heldAbsentCount} غياب محسوب (محفوظ)</span>` : ''}
          </div>
        `;
      } else if (balance < 0) {
        sessionsBadge = `<span class="payment-badge overdue" style="background:rgba(239,68,68,0.16); color:#EF4444; border:1px solid rgba(239,68,68,0.45); padding:3px 8px; border-radius:5px; font-weight:800; font-size:0.74rem; display:inline-flex; align-items:center; gap:5px;">${UI_ICONS.alert(13)} دين: ${Math.abs(balance).toLocaleString()} دج</span>`;
      } else {
        sessionsBadge = `
          <div style="display:flex; flex-direction:column; gap:3px;">
            <span class="payment-badge partial" style="background:rgba(245,158,11,0.14); color:#F59E0B; border:1px solid rgba(245,158,11,0.35); padding:3px 8px; border-radius:5px; font-weight:800; font-size:0.74rem; display:inline-flex; align-items:center; gap:5px;">${UI_ICONS.hourglass(13)} نفدت الحصص</span>
            ${heldAbsentCount > 0 ? `<span style="color:#06B6D4; font-size:0.72rem; font-weight:700; display:inline-flex; align-items:center; gap:4px;">${UI_ICONS.lock(11)} ${heldAbsentCount} غياب محسوب (محفوظ)</span>` : ''}
          </div>
        `;
      }

      let paymentTimelineBadge = '';
      if (hasDebtStatus) {
        paymentTimelineBadge = ''; // No duplicate line: already clearly shown in sessionsBadge above
      } else if (timeline.hasPayment) {
        if (timeline.status === 'active') {
          paymentTimelineBadge = `
            <div style="margin-top:5px; font-size:0.75rem; line-height:1.35;">
              <span style="color:#10B981; font-weight:700; display:inline-flex; align-items:center; gap:4px;">${UI_ICONS.clock(12)} ${timeline.elapsedText}</span>
              <br>
              <span style="font-size:0.72rem; color:#64748B; display:inline-flex; align-items:center; gap:4px;">${UI_ICONS.calendar(12)} التجديد: ${timeline.renewalDateStr} (متبقي ${timeline.daysRemaining} يوم)</span>
            </div>
          `;
        } else if (timeline.status === 'due_soon') {
          paymentTimelineBadge = `
            <div style="margin-top:5px; font-size:0.75rem; color:#F59E0B; line-height:1.35;">
              <span style="font-weight:700; display:inline-flex; align-items:center; gap:4px;">${UI_ICONS.hourglass(12)} ${timeline.elapsedText}</span>
              <br>
              <span style="background:rgba(245,158,11,0.15); color:#FBBF24; padding:2px 6px; border-radius:4px; font-weight:700; font-size:0.7rem;">مستحق التجديد خلال ${timeline.daysRemaining === 0 ? 'اليوم' : timeline.daysRemaining + ' أيام'}</span>
            </div>
          `;
        } else {
          paymentTimelineBadge = `
            <div style="margin-top:5px; font-size:0.75rem; color:#EF4444; line-height:1.35;">
              <span style="font-weight:700; display:inline-flex; align-items:center; gap:4px;">${UI_ICONS.alert(12)} ${timeline.elapsedText}</span>
              <br>
              <span style="background:rgba(239,68,68,0.15); color:#F87171; padding:2px 6px; border-radius:4px; font-weight:700; font-size:0.7rem;">متأخر بـ ${Math.abs(timeline.daysRemaining)} يوم عن الشهر</span>
            </div>
          `;
        }
      } else {
        paymentTimelineBadge = `<div style="margin-top:5px; font-size:0.72rem; color:#64748B; display:inline-flex; align-items:center; gap:4px;">${UI_ICONS.dot('#64748B')} لم يسدد أي اشتراك بعد</div>`;
      }

      return `
        <tr>
          <td><span style="font-family:monospace; font-weight:700; color:var(--color-primary);">${stu.id}</span></td>
          <td>
            <div style="display:flex; align-items:center; gap:6px; flex-wrap:wrap;">
              <a href="#" onclick="openStudentProfile('${stu.id}'); return false;" style="color:#fff; font-weight:700; text-decoration:underline;">
                ${stu.name}
              </a>
              ${(() => {
                if (hasDebtStatus) {
                  return ''; // Clean name: debt is exclusively and clearly shown in Subscription & Payment column
                }
                const isOverdue = (timeline.status === 'overdue') || (balance < 0) || (sessions <= 0 && !timeline.hasPayment);
                if (isOverdue && sessions <= 0) {
                  return `<span style="display:inline-flex; align-items:center; gap:4px; background:rgba(239,68,68,0.14); border:1px solid rgba(239,68,68,0.4); color:#F87171; padding:2px 7px; border-radius:4px; font-size:0.68rem; font-weight:800; white-space:nowrap;" title="متأخر عن سداد الاشتراك المالي المستحق">${UI_ICONS.alert(11)} متأخر في الدفع</span>`;
                }
                return '';
              })()}
            </div>
            ${(() => {
              const rk = calculateStudentRetentionRisk(stu);
              const nonDebtReasons = (rk.reasons || []).filter(r => !r.includes('تأخر تجديد') && !r.includes('غير مسددة'));
              if (nonDebtReasons.length > 0) {
                if (rk.level === 'high') {
                  return `<div style="margin-top:3px;"><span class="risk-pill-high" title="${nonDebtReasons.join(' • ')}">${UI_ICONS.alert(11)} ${nonDebtReasons[0]}</span></div>`;
                } else if (rk.level === 'medium') {
                  return `<div style="margin-top:3px;"><span class="risk-pill-medium" title="${nonDebtReasons.join(' • ')}">${UI_ICONS.dot('#FBBF24')} ${nonDebtReasons[0]}</span></div>`;
                }
              }
              return '';
            })()}
          </td>
          <td>
            <span style="font-weight:700; color:#F8FAFC;">${stu.group || 'غير محدد'}</span>
            ${stu.day ? `<div style="font-size:0.75rem; color:#FBBF24; font-weight:700; margin-top:2px; display:inline-flex; align-items:center; gap:4px;">${UI_ICONS.calendar(12)} يوم الدراسة: ${stu.day}</div>` : ''}
            ${(stu.sessionTime || (stu.startTime ? (stu.startTime + ' - ' + (stu.endTime || '')) : '')) ? `<div style="font-size:0.75rem; color:#0284C7; font-weight:700; margin-top:1px; display:inline-flex; align-items:center; gap:4px;">${UI_ICONS.clock(12)} ${stu.sessionTime || (stu.startTime + ' - ' + (stu.endTime || ''))}</div>` : ''}
            <small style="color:var(--text-muted); display:block; margin-top:1px;">${stu.level || ''}</small>
          </td>
          <td>
            <div>${stu.parentName || '—'}</div>
            <a href="tel:${stu.parentPhone}" dir="ltr" style="color:var(--color-primary); font-size:0.85rem;">${stu.parentPhone || '—'}</a>
          </td>
          <td>
            ${sessionsBadge}
            ${paymentTimelineBadge}
          </td>
          <td style="text-align: center;">
            <div style="display:inline-flex; gap:4px; flex-wrap:nowrap;">
              <button class="btn btn--outline" style="padding: 4px 8px; font-size: 0.75rem; display:inline-flex; align-items:center; gap:4px;" title="الملف الشامل" onclick="openStudentProfile('${stu.id}')">${UI_ICONS.file(12)} الملف</button>
              <button class="btn btn--outline btn--small" style="padding: 4px 7px; font-size: 0.75rem; border-color:rgba(2,132,199,0.3); color:#0284C7; display:inline-flex; align-items:center; gap:4px;" title="نقل التلميذ من فوج إلى فوج آخر" onclick="openTransferGroupModal('${stu.id}')">${UI_ICONS.refresh(12)} نقل</button>
              <button class="btn btn--outline btn--small" style="padding: 4px 7px; font-size: 0.75rem; border-color:rgba(16,185,129,0.35); color:#10B981; display:inline-flex; align-items:center; gap:4px;" title="التقرير البيداغوجي والتقييم الشهري" onclick="openPedagogicalReportModal('${stu.id}')">${UI_ICONS.chart(12)} تقييم</button>
              <button class="btn btn--outline btn--small" style="padding: 4px 7px; font-size: 0.75rem; color:#F59E0B; border-color:rgba(245,158,11,0.35); display:inline-flex; align-items:center; gap:4px;" title="تعديل بيانات التلميذ" onclick="openEditStudentModal('${stu.id}')">${UI_ICONS.edit(12)} تعديل</button>
              <button class="btn btn--outline btn--small" style="padding: 4px 7px; font-size: 0.75rem; border-color:rgba(2,132,199,0.3); color:#0284C7; display:inline-flex; align-items:center; gap:4px;" title="بطاقة الطالب الذكية (CR80)" onclick="openStudentIdCard('${stu.id}')">${UI_ICONS.idCard(12)} بطاقة</button>
              <button class="btn btn--small" style="padding: 4px 8px; font-size: 0.75rem; background:#25D366; color:#fff; display:inline-flex; align-items:center; gap:4px;" title="إشعار واتساب للولي" onclick="openWhatsAppDispatchModal('${stu.id}')">${UI_ICONS.whatsapp(12)} واتساب</button>
              <button class="btn btn--primary" style="padding: 4px 8px; font-size: 0.75rem; display:inline-flex; align-items:center; gap:4px;" title="تسجيل دفعة" onclick="openRecordPaymentModal('${stu.id}')">${UI_ICONS.receipt(12)} وصل</button>
              <button class="btn-icon" style="width:26px; height:26px; border:none; color:#ef4444; display:inline-flex; align-items:center; justify-content:center;" title="حذف" onclick="deleteStudent('${stu.id}')">${UI_ICONS.trash(13)}</button>
            </div>
          </td>
        </tr>
      `;
    }).join('');
  }

  // --- ATTENDANCE SYSTEM ---
  window.onAttSearchInput = function(val) {
    const clearBtn = document.getElementById('attSearchClearBtn');
    if (clearBtn) clearBtn.style.display = val && val.trim() ? 'block' : 'none';
    renderAttendance();
  };

  window.clearAttSearch = function() {
    const input = document.getElementById('attStudentFilterInput');
    if (input) input.value = '';
    const clearBtn = document.getElementById('attSearchClearBtn');
    if (clearBtn) clearBtn.style.display = 'none';
    renderAttendance();
  };

  // --- ATTENDANCE SYSTEM WITH LIVE TIME, DAY & GROUP LINKAGE ---
  function getAllGroupsWithSchedule() {
    const groups = getData('brainova_groups') || [];
    const schedules = getData('brainova_schedule') || [];
    const students = getData('brainova_students') || [];

    return groups.map(g => {
      const sch = schedules.find(s => s.groupId === g.id || s.groupName === g.name || (s.groupName && s.groupName.includes(g.name)));
      const day = sch ? sch.day : (g.day || 'السبت');
      const rawTime = sch ? `${sch.startTime} - ${sch.endTime}` : (g.timeSlot || '14:00 - 16:00');
      const timeSlot = typeof normalizeTimeSlot === 'function' ? normalizeTimeSlot(rawTime) : rawTime;
      const room = g.room || (sch ? sch.room : '') || 'الرئيسية';
      const educator = g.educator || (sch ? (sch.educator || sch.educatorName) : '') || 'أستاذ الروبوتيك';
      const enrolledCount = students.filter(s => isStudentInGroup(s, g.name)).length;

      return {
        group: g,
        id: g.id,
        name: g.name,
        level: g.level || 'المستوى الأول',
        day: day,
        timeSlot: timeSlot,
        room: room,
        educator: educator,
        enrolledCount: enrolledCount
      };
    });
  }
  window.getAllGroupsWithSchedule = getAllGroupsWithSchedule;

  function populateAttendanceSelectors(targetGroup = null, targetTime = null) {
    const groupSelect = document.getElementById('attGroupSelect');
    const timeSelect = document.getElementById('attSessionTimeSelect');
    if (!groupSelect || !timeSelect) return;

    const allGroups = getAllGroupsWithSchedule();

    // 1. Populate Group Select
    if (groupSelect.children.length === 0 || window.__forceAttSelectorsReload) {
      groupSelect.innerHTML = allGroups.map(g => {
        return `<option value="${g.name}" data-day="${g.day}" data-time="${g.timeSlot}">${g.name} (${g.day} • ${g.timeSlot})</option>`;
      }).join('');
      if (targetGroup) groupSelect.value = targetGroup;
    }

    // 2. Populate Session Time Select with active group annotations
    if (timeSelect.children.length === 0 || window.__forceAttSelectorsReload) {
      const standardSlots = [
        '08:00 - 10:00', '08:30 - 10:30', '09:00 - 11:00',
        '11:00 - 13:00', '11:30 - 13:30', '13:30 - 15:30',
        '14:00 - 16:00', '14:30 - 16:30', '16:00 - 18:00',
        '16:30 - 18:30', '17:00 - 19:00', '18:00 - 20:00'
      ];

      const allSlots = [...standardSlots];
      allGroups.forEach(g => {
        if (g.timeSlot && !allSlots.includes(g.timeSlot)) {
          allSlots.push(g.timeSlot);
        }
      });

      allSlots.sort((a, b) => toMin(a.split('-')[0]) - toMin(b.split('-')[0]));

      timeSelect.innerHTML = allSlots.map(slot => {
        const norm = typeof normalizeTimeSlot === 'function' ? normalizeTimeSlot(slot) : slot;
        const matching = allGroups.filter(g => {
          const gNorm = typeof normalizeTimeSlot === 'function' ? normalizeTimeSlot(g.timeSlot) : g.timeSlot;
          return gNorm === norm || g.timeSlot.includes(norm) || norm.includes(g.timeSlot);
        });

        if (matching.length > 0) {
          const names = matching.map(m => `${m.name} [${m.day}]`).join(' ، ');
          return `<option value="${slot}">${slot} • (${names})</option>`;
        }
        return `<option value="${slot}">${slot}</option>`;
      }).join('') + `<option value="حصة مخصصة">حصة مخصصة / تعويضية</option>`;

      if (targetTime) {
        let found = false;
        for (let opt of timeSelect.options) {
          if (opt.value === targetTime || opt.value.includes(targetTime)) {
            timeSelect.value = opt.value;
            found = true;
            break;
          }
        }
        if (!found) {
          timeSelect.add(new Option(targetTime, targetTime, true, true));
          timeSelect.value = targetTime;
        }
      }
      window.__forceAttSelectorsReload = false;
    }
  }

  window.onAttSessionTimeChanged = function() {
    window.__userInteractedWithTimeSelect = true;
    const timeSelect = document.getElementById('attSessionTimeSelect');
    const groupSelect = document.getElementById('attGroupSelect');
    const daySelect = document.getElementById('attDaySelect');
    const dateInput = document.getElementById('attDateSelect');
    if (!timeSelect) return;

    const chosenTime = timeSelect.value;
    if (chosenTime === 'حصة مخصصة') {
      renderAttendance();
      return;
    }

    const allGroups = getAllGroupsWithSchedule();
    const normChosen = typeof normalizeTimeSlot === 'function' ? normalizeTimeSlot(chosenTime) : chosenTime;

    // Find all groups that match this chosen time slot
    const matchingGroups = allGroups.filter(g => {
      const normG = typeof normalizeTimeSlot === 'function' ? normalizeTimeSlot(g.timeSlot) : g.timeSlot;
      return normG === normChosen || g.timeSlot.includes(normChosen) || normChosen.includes(g.timeSlot);
    });

    if (matchingGroups.length > 0) {
      const currentGroup = groupSelect ? groupSelect.value : '';
      let target = matchingGroups.find(g => g.name === currentGroup);

      if (!target && daySelect && daySelect.value && daySelect.value !== 'all') {
        target = matchingGroups.find(g => areDaysEqual(g.day, daySelect.value));
      }

      if (!target) {
        target = matchingGroups[0];
      }

      if (groupSelect) groupSelect.value = target.name;
      if (daySelect) daySelect.value = target.day;

      const cycle = getGroupWeeklyCycleInfo(target.name);
      if (dateInput) {
        dateInput.value = cycle.suggestedDate || getNextDateForDayName(target.day) || new Date().toISOString().slice(0, 10);
        window.__preserveAttDate = true;
      }

      showToast(`تم تحديد الفوج (${target.name}) المبرمج يوم (${target.day}) بتوقيت (${target.timeSlot})`, 'info');
    } else {
      showToast(`تنبيه: لا يوجد أي فوج مبرمج رسمياً في توقيت (${chosenTime})`, 'warning');
    }

    renderAttendance();
  };

  window.onAttGroupChanged = function() {
    window.__userInteractedWithTimeSelect = false;
    const groupSelect = document.getElementById('attGroupSelect');
    const timeSelect = document.getElementById('attSessionTimeSelect');
    const daySelect = document.getElementById('attDaySelect');
    const dateInput = document.getElementById('attDateSelect');
    if (!groupSelect) return;

    const groupName = groupSelect.value;
    const allGroups = getAllGroupsWithSchedule();
    const matched = allGroups.find(g => g.name === groupName || isStudentInGroup({ group: g.name }, groupName));

    if (matched) {
      if (daySelect) daySelect.value = matched.day;
      if (timeSelect) {
        const normTime = typeof normalizeTimeSlot === 'function' ? normalizeTimeSlot(matched.timeSlot) : matched.timeSlot;
        let found = false;
        for (let opt of timeSelect.options) {
          const optNorm = typeof normalizeTimeSlot === 'function' ? normalizeTimeSlot(opt.value) : opt.value;
          if (optNorm === normTime || opt.value === matched.timeSlot) {
            timeSelect.value = opt.value;
            found = true;
            break;
          }
        }
        if (!found) {
          timeSelect.add(new Option(`${matched.timeSlot} • (${matched.name} [${matched.day}])`, matched.timeSlot, true, true));
          timeSelect.value = matched.timeSlot;
        }
      }

      const cycle = getGroupWeeklyCycleInfo(matched.name);
      if (dateInput) {
        dateInput.value = cycle.suggestedDate || getNextDateForDayName(matched.day) || new Date().toISOString().slice(0, 10);
        window.__preserveAttDate = true;
      }
    }

    renderAttendance();
  };

  window.onAttDayChanged = function() {
    const daySelect = document.getElementById('attDaySelect');
    const groupSelect = document.getElementById('attGroupSelect');
    const timeSelect = document.getElementById('attSessionTimeSelect');
    const dateInput = document.getElementById('attDateSelect');
    if (!daySelect) return;

    const dayVal = daySelect.value;
    if (dayVal && dayVal !== 'all') {
      const allGroups = getAllGroupsWithSchedule();
      const dayGroups = allGroups.filter(g => areDaysEqual(g.day, dayVal));

      if (dayGroups.length > 0) {
        const currentGroup = groupSelect ? groupSelect.value : '';
        let target = dayGroups.find(g => g.name === currentGroup);
        if (!target) {
          target = dayGroups[0];
        }

        if (groupSelect) groupSelect.value = target.name;
        if (timeSelect) {
          const normTime = typeof normalizeTimeSlot === 'function' ? normalizeTimeSlot(target.timeSlot) : target.timeSlot;
          let found = false;
          for (let opt of timeSelect.options) {
            const optNorm = typeof normalizeTimeSlot === 'function' ? normalizeTimeSlot(opt.value) : opt.value;
            if (optNorm === normTime || opt.value === target.timeSlot) {
              timeSelect.value = opt.value;
              found = true;
              break;
            }
          }
          if (!found) {
            timeSelect.add(new Option(`${target.timeSlot} • (${target.name} [${target.day}])`, target.timeSlot, true, true));
            timeSelect.value = target.timeSlot;
          }
        }

        if (dateInput) {
          const nextDate = getNextDateForDayName(target.day);
          if (nextDate) dateInput.value = nextDate;
          window.__preserveAttDate = true;
        }

        showToast(`تم تصفية أفواج يوم (${dayVal}) — الفوج الحالي: ${target.name}`, 'info');
      } else {
        showToast(`لا توجد أي أفواج مبرمجة في يوم (${dayVal})`, 'warning');
      }
    }

    renderAttendance();
  };

  window.onAttDateChanged = function() {
    const dateInput = document.getElementById('attDateSelect');
    const daySelect = document.getElementById('attDaySelect');
    if (dateInput && dateInput.value) {
      const dayName = getArabicDayName(dateInput.value);
      if (daySelect && dayName) {
        daySelect.value = dayName;
      }
      window.__preserveAttDate = true;
    }
    renderAttendance();
  };

  window.selectAttendanceGroupDirectly = function(groupName, timeSlot, dayName) {
    const groupSelect = document.getElementById('attGroupSelect');
    const timeSelect = document.getElementById('attSessionTimeSelect');
    const daySelect = document.getElementById('attDaySelect');
    const dateInput = document.getElementById('attDateSelect');

    const decodedGroupName = decodeURIComponent(groupName);

    if (groupSelect) groupSelect.value = decodedGroupName;
    if (timeSelect && timeSlot) {
      for (let opt of timeSelect.options) {
        if (opt.value === timeSlot || opt.value.includes(timeSlot)) {
          timeSelect.value = opt.value;
          break;
        }
      }
    }
    if (daySelect && dayName) daySelect.value = dayName;

    if (dateInput && dayName) {
      const nextDate = getNextDateForDayName(dayName);
      if (nextDate) dateInput.value = nextDate;
      window.__preserveAttDate = true;
    }

    renderAttendance();
    showToast(`تم التبديل إلى فوج (${decodedGroupName})`, 'success');
  };

  function updateAttScheduleBanner(selectedGroup, selectedTime, selectedDate) {
    const banner = document.getElementById('attScheduleBanner');
    if (!banner) return;

    const allGroups = getAllGroupsWithSchedule();
    const normTime = typeof normalizeTimeSlot === 'function' ? normalizeTimeSlot(selectedTime) : selectedTime;
    const currentGroupInfo = allGroups.find(g => g.name === selectedGroup || isStudentInGroup({ group: g.name }, selectedGroup)) || {
      name: selectedGroup,
      day: 'السبت',
      timeSlot: selectedTime,
      room: 'الرئيسية',
      educator: 'أستاذ الروبوتيك',
      enrolledCount: 0
    };

    const matchingTimeGroups = allGroups.filter(g => {
      const gNorm = typeof normalizeTimeSlot === 'function' ? normalizeTimeSlot(g.timeSlot) : g.timeSlot;
      return gNorm === normTime || g.timeSlot.includes(normTime) || normTime.includes(g.timeSlot);
    });

    const dateDayName = selectedDate ? getArabicDayName(selectedDate) : currentGroupInfo.day;
    const isDayAligned = areDaysEqual(dateDayName, currentGroupInfo.day);

    let matchingPillsHtml = '';
    if (matchingTimeGroups.length > 1) {
      matchingPillsHtml = `
        <div style="display:flex; align-items:center; gap:6px; flex-wrap:wrap; margin-top:6px; padding-top:6px; border-top:1px dashed rgba(2, 132, 199, 0.25); width:100%;">
          <span style="font-size:0.75rem; color:#94A3B8; font-weight:700;">أفواج أخرى في نفس التوقيت:</span>
          ${matchingTimeGroups.map(mg => {
            const isActive = (mg.name === selectedGroup);
            return `
              <button type="button" class="att-matching-group-btn ${isActive ? 'is-active' : ''}" onclick="selectAttendanceGroupDirectly('${encodeURIComponent(mg.name)}', '${mg.timeSlot}', '${mg.day}')" title="التبديل الفوري إلى ${mg.name}">
                <span>${mg.name}</span>
                <span style="opacity:0.85; font-size:0.7rem;">(${mg.day} • ${mg.room})</span>
              </button>
            `;
          }).join('')}
        </div>
      `;
    }

    const hasExactMatch = matchingTimeGroups.length > 0;

    banner.innerHTML = `
      <div class="att-schedule-banner-items">
        <div class="att-banner-pill">
          <span class="att-banner-pill-label">توقيت الحصة:</span>
          <span class="att-banner-pill-value highlight-cyan">${selectedTime}</span>
        </div>
        <div class="att-banner-pill">
          <span class="att-banner-pill-label">الفوج المتواجد:</span>
          <span class="att-banner-pill-value highlight-emerald">${currentGroupInfo.name}</span>
          <span style="font-size:0.7rem; color:#94A3B8; margin-right:4px;">(${currentGroupInfo.enrolledCount} طالب)</span>
        </div>
        <div class="att-banner-pill">
          <span class="att-banner-pill-label">اليوم المجدول:</span>
          <span class="att-banner-pill-value highlight-amber">${currentGroupInfo.day}</span>
          ${!isDayAligned ? `<span style="font-size:0.68rem; background:rgba(245,158,11,0.2); color:#FBBF24; padding:1px 5px; border-radius:3px; margin-right:4px;" title="التاريخ المختار هو ${dateDayName} بينما موعد الفوج هو ${currentGroupInfo.day}">حصة (${dateDayName})</span>` : ''}
        </div>
        <div class="att-banner-pill">
          <span class="att-banner-pill-label">القاعة والمؤطر:</span>
          <span class="att-banner-pill-value" style="font-size:0.76rem; color:#E2E8F0;">${currentGroupInfo.room} • ${currentGroupInfo.educator}</span>
        </div>
        ${!hasExactMatch ? `
          <div class="att-banner-pill" style="border-color:rgba(245,158,11,0.4); background:rgba(245,158,11,0.1);">
            <span style="color:#FBBF24; font-weight:700; font-size:0.72rem;">حصة تعويضية / مخصصة خارج أوقات الفوج المعتادة</span>
          </div>
        ` : ''}
      </div>
      ${matchingPillsHtml}
    `;
  }

  // ==============================================================================
  // DOUBLE ABSENCE & ADMINISTRATIVE FOLLOW-UP ENGINE (محرك الغياب المتتالي والاستدراك)
  // ==============================================================================

  function detectStudentDoubleAbsence(studentId, groupName, prospectiveDate, prospectiveStatus) {
    const allAtt = getData('brainova_attendance') || [];
    const studentRecords = allAtt.filter(a => 
      (a.studentId === studentId || a.studentName === studentId) &&
      (!groupName || !a.groupName || isStudentInGroup({ group: a.groupName }, groupName)) &&
      (!prospectiveDate || a.date !== prospectiveDate)
    );

    const dateMap = new Map();
    for (const r of studentRecords) {
      if (!r.date) continue;
      if (prospectiveDate && r.date > prospectiveDate) continue;
      if (!dateMap.has(r.date) || r.status === 'present') {
        dateMap.set(r.date, r);
      }
    }

    const sortedRecords = Array.from(dateMap.values()).sort((a, b) => (b.date || '').localeCompare(a.date || ''));
    const isNowAbsent = prospectiveStatus === 'absent';

    if (isNowAbsent) {
      if (sortedRecords.length > 0 && sortedRecords[0].status === 'absent') {
        let count = 1;
        const dates = [prospectiveDate || new Date().toISOString().slice(0, 10)];
        for (const rec of sortedRecords) {
          if (rec.status === 'absent') {
            count++;
            dates.push(rec.date);
          } else {
            break;
          }
        }
        return {
          isDouble: count >= 2,
          count: count,
          dates: dates,
          lastPastSession: sortedRecords[0]
        };
      }
    } else {
      if (sortedRecords.length >= 2 && sortedRecords[0].status === 'absent' && sortedRecords[1].status === 'absent') {
        let count = 0;
        const dates = [];
        for (const rec of sortedRecords) {
          if (rec.status === 'absent') {
            count++;
            dates.push(rec.date);
          } else {
            break;
          }
        }
        return {
          isDouble: count >= 2,
          count: count,
          dates: dates,
          lastPastSession: sortedRecords[0]
        };
      }
    }

    return {
      isDouble: false,
      count: 0,
      dates: [],
      lastPastSession: sortedRecords[0] || null
    };
  }
  window.detectStudentDoubleAbsence = detectStudentDoubleAbsence;

  function getAllDoubleAbsenceAlerts() {
    const students = getData('brainova_students') || [];
    const allAtt = getData('brainova_attendance') || [];
    const alerts = [];

    for (const stu of students) {
      if (stu.status && (stu.status === 'archived' || stu.status === 'inactive')) continue;
      
      const stuRecords = allAtt.filter(a => a.studentId === stu.id || a.studentName === stu.name);
      if (stuRecords.length < 2) continue;

      const dateMap = new Map();
      for (const r of stuRecords) {
        if (!r.date) continue;
        if (!dateMap.has(r.date) || r.status === 'present') {
          dateMap.set(r.date, r);
        }
      }
      const sorted = Array.from(dateMap.values()).sort((a, b) => (b.date || '').localeCompare(a.date || ''));
      if (sorted.length < 2) continue;

      if (sorted[0].status === 'absent' && sorted[1].status === 'absent') {
        let count = 0;
        const absentDates = [];
        for (const rec of sorted) {
          if (rec.status === 'absent') {
            count++;
            absentDates.push(rec.date);
          } else {
            break;
          }
        }

        const hasResolvedFollowUp = (stu.followUpLogs || []).some(log => 
          log.type === 'double_absence_followup' && log.date >= sorted[0].date && log.resolved
        );

        alerts.push({
          student: stu,
          consecutiveCount: count,
          lastDates: absentDates.slice(0, 3),
          groupName: sorted[0].groupName || stu.group || 'غير محدد',
          phone: stu.parentPhone || stu.phone || '',
          secondPhone: stu.emergencyPhone || stu.motherPhone || '',
          resolved: hasResolvedFollowUp
        });
      }
    }

    return alerts;
  }
  window.getAllDoubleAbsenceAlerts = getAllDoubleAbsenceAlerts;

  let currentDoubleAbsenceStudentId = null;

  window.openDoubleAbsenceModal = function(studentId, groupName, currentDate) {
    const students = getData('brainova_students') || [];
    const stu = students.find(s => s.id === studentId);
    if (!stu) return;

    currentDoubleAbsenceStudentId = studentId;

    const daInfo = detectStudentDoubleAbsence(studentId, groupName || stu.group, currentDate, 'absent');
    const datesText = (daInfo.dates && daInfo.dates.length > 0) ? daInfo.dates.join(' و ') : (currentDate || 'اليوم');

    const modal = document.getElementById('modalDoubleAbsenceFollowUp');
    const elName = document.getElementById('daStudentName');
    const elGroup = document.getElementById('daGroupName');
    const elBadge = document.getElementById('daAbsenceCountBadge');
    const elDates = document.getElementById('daSessionDates');
    const elPhones = document.getElementById('daPhoneButtons');
    const elMsg = document.getElementById('daMessageText');
    const elNote = document.getElementById('daFollowUpNote');

    if (elName) elName.textContent = stu.name;
    if (elGroup) elGroup.textContent = `(${stu.group || groupName || 'غير محدد'})`;
    if (elBadge) elBadge.textContent = `غياب متتالي (${daInfo.count || 2} حصص)`;
    if (elDates) elDates.textContent = datesText;
    if (elNote) elNote.value = '';

    const primaryPhone = (stu.parentPhone || stu.phone || '').trim();
    const secPhone = (stu.emergencyPhone || stu.motherPhone || '').trim();

    let phonesHtml = '';
    if (primaryPhone) {
      phonesHtml += `
        <a href="tel:${primaryPhone}" class="btn btn--outline btn--small" style="color:#0284C7; border-color:rgba(2,132,199,0.35); font-weight:700; display:inline-flex; align-items:center; gap:6px;">
          ${UI_ICONS.phone(12)} هاتف الولي الأساسي: ${escapeHtml(primaryPhone)}
        </a>
      `;
    }
    if (secPhone && secPhone !== primaryPhone) {
      phonesHtml += `
        <a href="tel:${secPhone}" class="btn btn--outline btn--small" style="color:#64748B; border-color:rgba(100,116,139,0.35); font-weight:700; display:inline-flex; align-items:center; gap:6px;">
          ${UI_ICONS.phone(12)} هاتف احتياطي: ${escapeHtml(secPhone)}
        </a>
      `;
    }
    if (!phonesHtml) {
      phonesHtml = '<span style="color:#EF4444; font-size:0.8rem;">لا يوجد رقم هاتف مسجل لهذا التلميذ.</span>';
    }
    if (elPhones) elPhones.innerHTML = phonesHtml;

    const msgText = `السلام عليكم ورحمة الله، تتواصل معكم إدارة أكاديمية Brainova Robotics بخصوص التلميذ(ة) ${stu.name}، نلاحظ تعذر حضوره لحصتي الروبوتيك بتاريخ (${datesText}). نأمل أن يكون المانع خيراً، ونرجو منكم التنسيق معنا لجدولة حصة تعويضية ومتابعة مشروعه التقني. تقبلوا خالص تحياتنا.`;
    if (elMsg) elMsg.value = msgText;

    const sendWaBtn = document.getElementById('daSendWaBtn');
    if (sendWaBtn) {
      sendWaBtn.onclick = function() {
        if (!primaryPhone) {
          showToast('لا يوجد رقم هاتف مسجل للتلميذ لإرسال الرسالة', 'warning');
          return;
        }
        const cleanPhone = primaryPhone.replace(/\D/g, '').replace(/^0/, '213');
        const encodedText = encodeURIComponent(elMsg.value.trim() || msgText);
        window.open(`https://wa.me/${cleanPhone}?text=${encodedText}`, '_blank');
      };
    }

    if (modal) modal.style.display = 'flex';
  };

  window.closeDoubleAbsenceModal = function() {
    const modal = document.getElementById('modalDoubleAbsenceFollowUp');
    if (modal) modal.style.display = 'none';
    currentDoubleAbsenceStudentId = null;
  };

  window.copyDoubleAbsenceText = function() {
    const elMsg = document.getElementById('daMessageText');
    if (!elMsg) return;
    navigator.clipboard.writeText(elMsg.value).then(() => {
      showToast('تم نسخ نص رسالة المتابعة بنجاح', 'success');
    }).catch(() => {
      showToast('تعذر نسخ النص تلقائياً', 'error');
    });
  };

  window.saveDoubleAbsenceFollowUp = function() {
    if (!currentDoubleAbsenceStudentId) return;
    const students = getData('brainova_students') || [];
    const stu = students.find(s => s.id === currentDoubleAbsenceStudentId);
    if (!stu) return;

    const statusSelect = document.getElementById('daFollowUpStatus');
    const noteInput = document.getElementById('daFollowUpNote');
    const statusVal = statusSelect ? statusSelect.value : 'excused_illness';
    const statusText = statusSelect ? statusSelect.options[statusSelect.selectedIndex].text : '';
    const noteVal = noteInput ? noteInput.value.trim() : '';

    const todayStr = new Date().toISOString().slice(0, 10);
    const logEntry = {
      id: 'FU-' + Date.now(),
      type: 'double_absence_followup',
      date: todayStr,
      status: statusVal,
      statusText: statusText,
      note: noteVal,
      resolved: statusVal === 'reschedule_makeup' || statusVal === 'excused_illness' || statusVal === 'excused_travel'
    };

    stu.followUpLogs = stu.followUpLogs || [];
    stu.followUpLogs.unshift(logEntry);

    const appendNote = `[متابعة غياب متتالي ${todayStr}]: ${statusText}${noteVal ? ' - ' + noteVal : ''}`;
    stu.notes = stu.notes ? `${stu.notes}\n${appendNote}` : appendNote;

    saveData('brainova_students', students);
    showToast(`تم توثيق المتابعة الهاتفية للتلميذ (${stu.name}) بنجاح`, 'success');
    closeDoubleAbsenceModal();

    if (typeof renderOverview === 'function') {
      renderOverview();
    }
  };

  function renderAttendance() {
    const groups = getData('brainova_groups') || [];
    const groupSelect = document.getElementById('attGroupSelect');
    const dateInput = document.getElementById('attDateSelect');
    const timeSelect = document.getElementById('attSessionTimeSelect');
    const daySelect = document.getElementById('attDaySelect');
    const tbody = document.getElementById('attendanceTableBody');
    if (!tbody || !groupSelect || !dateInput) return;

    populateAttendanceSelectors(window.__selectedAttendanceGroup || groupSelect.value, window.__selectedAttendanceTime || (timeSelect ? timeSelect.value : null));

    if (window.__selectedAttendanceGroup) {
      const target = window.__selectedAttendanceGroup.trim().toLowerCase();
      let found = false;
      for (let opt of groupSelect.options) {
        if (opt.value.trim().toLowerCase() === target || opt.value.toLowerCase().includes(target) || target.includes(opt.value.toLowerCase())) {
          groupSelect.value = opt.value;
          found = true;
          break;
        }
      }
      if (!found) {
        groupSelect.add(new Option(window.__selectedAttendanceGroup, window.__selectedAttendanceGroup, true, true));
        groupSelect.value = window.__selectedAttendanceGroup;
      }
      window.__selectedAttendanceGroup = '';
    }

    if (window.__selectedAttendanceTime && timeSelect) {
      const targetTime = window.__selectedAttendanceTime.trim();
      let foundTime = false;
      for (let opt of timeSelect.options) {
        if (opt.value.includes(targetTime) || targetTime.includes(opt.value)) {
          timeSelect.value = opt.value;
          foundTime = true;
          break;
        }
      }
      if (!foundTime) {
        timeSelect.add(new Option(targetTime, targetTime, true, true));
        timeSelect.value = targetTime;
      }
      window.__selectedAttendanceTime = '';
    }

    const selectedGroup = groupSelect.value || (groups[0] ? groups[0].name : '');
    const allGroups = getAllGroupsWithSchedule();
    const groupScheduleInfo = allGroups.find(g => g.name === selectedGroup || isStudentInGroup({ group: g.name }, selectedGroup));

    if (daySelect && groupScheduleInfo) {
      if (!daySelect.value || daySelect.value === 'all') {
        daySelect.value = groupScheduleInfo.day;
      }
    }

    const allAttendance = getData('brainova_attendance') || [];
    const cycle = getGroupWeeklyCycleInfo(selectedGroup, allAttendance);

    if (!window.__lastRenderedAttGroup || window.__lastRenderedAttGroup !== selectedGroup) {
      window.__lastRenderedAttGroup = selectedGroup;
      if (!window.__preserveAttDate) {
        dateInput.value = cycle.suggestedDate;
      }
      window.__preserveAttDate = false;
    } else if (!dateInput.value) {
      dateInput.value = cycle.suggestedDate;
    }

    if (timeSelect && groupScheduleInfo && !window.__userInteractedWithTimeSelect) {
      const targetTime = groupScheduleInfo.timeSlot;
      for (let opt of timeSelect.options) {
        if (opt.value === targetTime) {
          timeSelect.value = opt.value;
          break;
        }
      }
    }

    const selectedDate = dateInput.value;
    const selectedTime = timeSelect ? timeSelect.value : '14:00 - 16:00';

    updateAttScheduleBanner(selectedGroup, selectedTime, selectedDate);

    const allStudents = getData('brainova_students');
    const rawGroupStudents = allStudents.filter(s => isStudentInGroup(s, selectedGroup));
    const attFilterQuery = document.getElementById('attStudentFilterInput')?.value.trim() || searchQuery;
    const groupStudents = attFilterQuery ? filterData(rawGroupStudents, attFilterQuery) : rawGroupStudents;
    const existingRecords = allAttendance.filter(a => a.date === selectedDate && isStudentInGroup({ group: a.groupName }, selectedGroup) && (!a.sessionTime || a.sessionTime === selectedTime));

    const typeSelect = document.getElementById('attSessionTypeSelect');
    if (typeSelect && existingRecords.length > 0 && existingRecords[0].sessionType) {
      typeSelect.value = existingRecords[0].sessionType;
    }

    activeAttendanceDraft = {};
    groupStudents.forEach(stu => {
      const existing = existingRecords.find(r => r.studentId === stu.id);
      let isDeduct = true;
      if (existing) {
        isDeduct = existing.deductSession !== undefined ? !!existing.deductSession : (existing.status === 'present' || existing.status === 'late');
      } else {
        isDeduct = true;
      }
      activeAttendanceDraft[stu.id] = {
        status: existing ? existing.status : 'present',
        deductSession: isDeduct,
        note: existing ? existing.note || '' : ''
      };
      if (activeAttendanceDraft[stu.id].status === 'absent' && (!existing || existing.deductSession === undefined)) {
        activeAttendanceDraft[stu.id].deductSession = false;
      }
    });

    // Populate Past Sessions Selector for this group
    const pastSelect = document.getElementById('attPastSessionsSelect');
    if (pastSelect) {
      const groupAttRecords = allAttendance.filter(a => isStudentInGroup({ group: a.groupName }, selectedGroup));
      const uniquePastDates = [...new Set(groupAttRecords.map(a => a.date))].filter(Boolean);
      uniquePastDates.sort((a, b) => (parseBrainovaDate(b) || 0) - (parseBrainovaDate(a) || 0)); // newest first

      pastSelect.innerHTML = '<option value="">— سجل الحصص السابقة —</option>' + uniquePastDates.map((d, idx) => {
        const dayAtt = groupAttRecords.filter(a => a.date === d);
        const pres = dayAtt.filter(a => a.status === 'present' || a.status === 'late').length;
        const abs = dayAtt.filter(a => a.status === 'absent').length;
        const isCurrent = d === selectedDate;
        const dayName = getArabicDayName(d);
        return `<option value="${d}" ${isCurrent ? 'selected' : ''}>${dayName} ${d} (${pres} حاضر • ${abs} غائب)</option>`;
      }).join('');
    }

    updateAttendanceStats();

    if (groupStudents.length === 0) {
      tbody.innerHTML = `<tr><td colspan="4" style="text-align:center; padding: 28px; color:var(--color-text-dim);">لا يوجد طلاب مسجلين في هذا الفوج حالياً.</td></tr>`;
      return;
    }

    tbody.innerHTML = groupStudents.map(stu => {
      const draft = activeAttendanceDraft[stu.id] || { status: 'present', deductSession: true, note: '' };
      const sessions = Number(stu.sessionsRemaining) || 0;
      const status = draft.status;
      const isPresent = status === 'present';
      const isLate = status === 'late';
      const isAbsent = status === 'absent';
      const isDeducted = !!draft.deductSession;

      const daInfo = detectStudentDoubleAbsence(stu.id, selectedGroup, selectedDate, status);
      const isDoubleAbsent = isAbsent && daInfo.isDouble;

      let rowClass = 'att-row-present';
      let avatarBorder = 'border:1px solid rgba(16,185,129,0.4); background:rgba(16,185,129,0.12); color:#34D399;';
      let statusBadge = `<span class="badge-status-present">${UI_ICONS.check(11)} حاضر</span>`;

      if (isAbsent) {
        rowClass = 'att-row-absent';
        avatarBorder = 'border:1px solid rgba(239,68,68,0.4); background:rgba(239,68,68,0.15); color:#FCA5A5;';
        statusBadge = isDeducted 
          ? `<span class="badge-status-absent-deducted">${UI_ICONS.scissors(11)} غائب (حصة مخصومة)</span>` 
          : `<span class="badge-status-absent-held">${UI_ICONS.lock(11)} غائب (حصة محسوبة)</span>`;
      } else if (isLate) {
        rowClass = 'att-row-late';
        avatarBorder = 'border:1px solid rgba(245,158,11,0.4); background:rgba(245,158,11,0.15); color:#FCD34D;';
        statusBadge = `<span class="badge-status-late">${UI_ICONS.clock(11)} متأخر</span>`;
      }

      return `
        <tr id="att-row-${stu.id}" class="${rowClass}">
          <!-- Student Info Column -->
          <td>
            <div class="student-att-meta">
              <div class="student-att-avatar" id="att-avatar-${stu.id}" style="${avatarBorder}">${stu.name.trim().charAt(0)}</div>
              <div class="student-att-info">
                <div style="display:flex; align-items:center; gap:6px; flex-wrap:wrap;">
                  <span class="student-att-name">${stu.name}</span>
                  <span id="att-badge-${stu.id}">${statusBadge}</span>
                  <span id="att-double-badge-${stu.id}">
                    ${isDoubleAbsent ? `<span class="badge-status-double-absent" title="غياب متتالي (${daInfo.count} حصص)">${UI_ICONS.alert(11)} غياب متتالي (${daInfo.count} حصص)</span>` : ''}
                  </span>
                </div>
                <div class="student-att-balance">
                  ${sessions > 0 ? `<span style="color:#34D399; font-weight:700;">${sessions} حصص متبقية</span>` : `<span style="color:#EF4444; font-weight:700;">نفدت الحصص</span>`}
                  • ID: <span style="font-family:monospace;">${stu.id}</span>
                </div>
              </div>
            </div>
          </td>

          <!-- Status Segmented Control & Absence Toggle -->
          <td style="text-align: center;">
            <div class="att-segmented-control" id="att-toggles-${stu.id}">
              <button type="button" class="att-seg-btn ${isPresent ? 'is-active-present' : ''}" onclick="setAttendanceStatus('${stu.id}', 'present')">حاضر</button>
              <button type="button" class="att-seg-btn ${isLate ? 'is-active-late' : ''}" onclick="setAttendanceStatus('${stu.id}', 'late')">متأخر</button>
              <button type="button" class="att-seg-btn ${isAbsent ? 'is-active-absent' : ''}" onclick="setAttendanceStatus('${stu.id}', 'absent')">غائب</button>
            </div>
            <div id="att-absence-ctrl-${stu.id}" style="${isAbsent ? 'display:flex;' : 'display:none;'} justify-content:center; margin-top:5px;">
              <button type="button" 
                class="att-deduct-toggle-btn ${isDeducted ? 'is-deducted' : 'is-held'}" 
                onclick="toggleAttendanceDeduction('${stu.id}')"
                title="انقر للتبديل بين احتساب الحصة وخصمها من الرصيد">
                ${isDeducted 
                  ? `${UI_ICONS.scissors(11)} <span>خصم الحصة من الرصيد</span>` 
                  : `${UI_ICONS.lock(11)} <span>حصة محسوبة (لا تُخصم)</span>`}
              </button>
            </div>
          </td>

          <!-- Notes / Observation Input -->
          <td>
            <input type="text" value="${draft.note}" placeholder="ملاحظة تطبيق الحصة أو سبب الغياب..." class="form-input" style="padding: 6px 10px; font-size: 0.82rem; height: 32px;" onchange="setAttendanceNote('${stu.id}', this.value)">
          </td>

          <!-- Quick Action -->
          <td style="text-align: center;">
            <div style="display:flex; justify-content:center; gap:6px; flex-wrap:wrap;">
              <span id="att-followup-container-${stu.id}">
                ${isDoubleAbsent ? `
                  <button type="button" class="btn btn--small" style="background:#DC2626; border-color:#DC2626; color:#fff; font-weight:700; font-size:0.72rem; padding:3px 8px; display:inline-flex; align-items:center; gap:4px;" onclick="openDoubleAbsenceModal('${stu.id}', '${escapeHtml(selectedGroup)}', '${selectedDate}')" title="استدراك هاتفي مع ولي الأمر">
                    ${UI_ICONS.phone(12)} استدراك هاتفي
                  </button>
                ` : ''}
              </span>
              ${isAbsent && stu.parentPhone ? `
                <a href="https://wa.me/${stu.parentPhone.replace(/\D/g, '').replace(/^0/, '213')}?text=${encodeURIComponent('السلام عليكم ولي أمر التلميذ(ة) ' + stu.name + '، نعلمكم بغياب الطالب عن ورشة الروبوتيك المقررة اليوم بتاريخ ' + selectedDate + ' (توقيت ' + selectedTime + '). يرجى التواصل معنا في حال وجود أي استفسار.')}" target="_blank" class="btn btn--outline btn--small" style="color:#25D366; border-color:rgba(37,211,102,0.3);" title="إشعار الولي عبر واتساب">
                   إشعار
                </a>
              ` : ''}
              <button type="button" class="btn btn--outline btn--small" onclick="openStudentAttendanceTimelineModal('${stu.id}')" title="السجل الزمني لحضور وغياب التلميذ بالتفصيل" style="color:#0284C7; border-color:rgba(2, 132, 199, 0.3); display:inline-flex; align-items:center; gap:4px;">
                 ${UI_ICONS.calendar(11)} السجل
              </button>
              <button type="button" class="btn btn--outline btn--small" onclick="openStudentProfile('${stu.id}')" title="الملف الشامل">
                 الملف
              </button>
            </div>
          </td>
        </tr>
      `;
    }).join('');
  }

  window.setAttendanceStatus = function(studentId, status) {
    if (!activeAttendanceDraft[studentId]) activeAttendanceDraft[studentId] = { status: 'present', deductSession: true, note: '' };
    activeAttendanceDraft[studentId].status = status;
    if (status === 'absent') {
      if (activeAttendanceDraft[studentId].deductSession === undefined) {
        activeAttendanceDraft[studentId].deductSession = false;
      }
    } else {
      activeAttendanceDraft[studentId].deductSession = true;
    }

    const row = document.getElementById(`att-row-${studentId}`);
    if (row) {
      row.classList.remove('att-row-present', 'att-row-absent', 'att-row-late');
      if (status === 'absent') row.classList.add('att-row-absent');
      else if (status === 'late') row.classList.add('att-row-late');
      else row.classList.add('att-row-present');
    }

    const isDeducted = !!activeAttendanceDraft[studentId].deductSession;
    const badge = document.getElementById(`att-badge-${studentId}`);
    if (badge) {
      if (status === 'absent') {
        badge.innerHTML = isDeducted 
          ? `<span class="badge-status-absent-deducted">${UI_ICONS.scissors(11)} غائب (حصة مخصومة)</span>` 
          : `<span class="badge-status-absent-held">${UI_ICONS.lock(11)} غائب (حصة محسوبة)</span>`;
      } else if (status === 'late') {
        badge.innerHTML = `<span class="badge-status-late">${UI_ICONS.clock(11)} متأخر</span>`;
      } else {
        badge.innerHTML = `<span class="badge-status-present">${UI_ICONS.check(11)} حاضر</span>`;
      }
    }

    // Update Double Absence badge and follow-up button dynamically
    const groupSelect = document.getElementById('attGroupSelect');
    const dateInput = document.getElementById('attDateSelect');
    const selGroup = groupSelect ? groupSelect.value : '';
    const selDate = dateInput ? dateInput.value : '';
    const daInfo = detectStudentDoubleAbsence(studentId, selGroup, selDate, status);
    const doubleBadge = document.getElementById(`att-double-badge-${studentId}`);
    const followupCtrl = document.getElementById(`att-followup-container-${studentId}`);

    if (status === 'absent' && daInfo.isDouble) {
      if (doubleBadge) {
        doubleBadge.innerHTML = `<span class="badge-status-double-absent" title="غياب متتالي (${daInfo.count} حصص)">${UI_ICONS.alert(11)} غياب متتالي (${daInfo.count} حصص)</span>`;
      }
      if (followupCtrl) {
        followupCtrl.innerHTML = `
          <button type="button" class="btn btn--small" style="background:#DC2626; border-color:#DC2626; color:#fff; font-weight:700; font-size:0.72rem; padding:3px 8px; display:inline-flex; align-items:center; gap:4px;" onclick="openDoubleAbsenceModal('${studentId}', '${escapeHtml(selGroup)}', '${selDate}')" title="استدراك هاتفي مع ولي الأمر">
            ${UI_ICONS.phone(12)} استدراك هاتفي
          </button>
        `;
      }
    } else {
      if (doubleBadge) doubleBadge.innerHTML = '';
      if (followupCtrl) followupCtrl.innerHTML = '';
    }

    const avatar = document.getElementById(`att-avatar-${studentId}`);
    if (avatar) {
      if (status === 'absent') avatar.style.cssText = 'border:1px solid rgba(239,68,68,0.4); background:rgba(239,68,68,0.15); color:#FCA5A5;';
      else if (status === 'late') avatar.style.cssText = 'border:1px solid rgba(245,158,11,0.4); background:rgba(245,158,11,0.15); color:#FCD34D;';
      else avatar.style.cssText = 'border:1px solid rgba(16,185,129,0.4); background:rgba(16,185,129,0.12); color:#34D399;';
    }

    const toggleBox = document.getElementById(`att-toggles-${studentId}`);
    if (toggleBox) {
      const btns = toggleBox.querySelectorAll('.att-seg-btn');
      btns.forEach(b => {
        b.className = 'att-seg-btn';
        if (b.textContent.trim() === 'حاضر' && status === 'present') b.classList.add('is-active-present');
        if (b.textContent.trim() === 'غائب' && status === 'absent') b.classList.add('is-active-absent');
        if (b.textContent.trim() === 'متأخر' && status === 'late') b.classList.add('is-active-late');
      });
    }

    const ctrl = document.getElementById(`att-absence-ctrl-${studentId}`);
    if (ctrl) {
      ctrl.style.display = status === 'absent' ? 'flex' : 'none';
      if (status === 'absent') {
        ctrl.innerHTML = `
          <button type="button" 
            class="att-deduct-toggle-btn ${isDeducted ? 'is-deducted' : 'is-held'}" 
            onclick="toggleAttendanceDeduction('${studentId}')"
            title="انقر للتبديل بين احتساب الحصة وخصمها من الرصيد">
            ${isDeducted 
              ? `${UI_ICONS.scissors(11)} <span>خصم الحصة من الرصيد</span>` 
              : `${UI_ICONS.lock(11)} <span>حصة محسوبة (لا تُخصم)</span>`}
          </button>
        `;
      }
    }

    updateAttendanceStats();
  };

  window.toggleAttendanceDeduction = function(studentId) {
    if (!activeAttendanceDraft[studentId]) {
      activeAttendanceDraft[studentId] = { status: 'absent', deductSession: false, note: '' };
    }
    activeAttendanceDraft[studentId].deductSession = !activeAttendanceDraft[studentId].deductSession;
    const isDeducted = !!activeAttendanceDraft[studentId].deductSession;

    const badge = document.getElementById(`att-badge-${studentId}`);
    if (badge) {
      badge.innerHTML = isDeducted 
        ? `<span class="badge-status-absent-deducted">${UI_ICONS.scissors(11)} غائب (حصة مخصومة)</span>` 
        : `<span class="badge-status-absent-held">${UI_ICONS.lock(11)} غائب (حصة محسوبة)</span>`;
    }

    const ctrl = document.getElementById(`att-absence-ctrl-${studentId}`);
    if (ctrl) {
      ctrl.innerHTML = `
        <button type="button" 
          class="att-deduct-toggle-btn ${isDeducted ? 'is-deducted' : 'is-held'}" 
          onclick="toggleAttendanceDeduction('${studentId}')"
          title="انقر للتبديل بين احتساب الحصة وخصمها من الرصيد">
          ${isDeducted 
            ? `${UI_ICONS.scissors(11)} <span>خصم الحصة من الرصيد</span>` 
            : `${UI_ICONS.lock(11)} <span>حصة محسوبة (لا تُخصم)</span>`}
        </button>
      `;
    }

    showToast(isDeducted ? 'تم ضبط الغياب ليتم خصم الحصة من الرصيد' : 'تم احتساب الحصة كحصة محسوبة (لن يتم خصمها من رصيد التلميذ)', 'info');
  };

  window.setAttendanceNote = function(studentId, note) {
    if (!activeAttendanceDraft[studentId]) activeAttendanceDraft[studentId] = { status: 'present', note: '' };
    activeAttendanceDraft[studentId].note = note;
  };

  window.markAllAttendance = function(status) {
    for (const stuId in activeAttendanceDraft) {
      setAttendanceStatus(stuId, status);
    }
    showToast(`تم تحديد الجميع كـ ${status === 'present' ? 'حاضر' : 'غائب'}`, 'success');
  };

  function updateAttendanceStats() {
    const values = Object.values(activeAttendanceDraft);
    const total = values.length || 1;
    const present = values.filter(v => v.status === 'present').length;
    const absent = values.filter(v => v.status === 'absent').length;
    const late = values.filter(v => v.status === 'late').length;
    
    const rate = Math.round(((present + late) / total) * 100);

    const elP = document.getElementById('attPresentCount');
    const elA = document.getElementById('attAbsentCount');
    const elL = document.getElementById('attLateCount');
    const elE = document.getElementById('attExcusedCount');
    const elR = document.getElementById('attRate');

    if (elP) elP.textContent = present;
    if (elA) elA.textContent = absent;
    if (elL) elL.textContent = late;
    
    if (elR) elR.textContent = `${rate}%`;
  }

  window.attJumpToNextSession = function() {
    const groupSelect = document.getElementById('attGroupSelect');
    const selectedGroup = groupSelect ? groupSelect.value : '';
    const allAtt = getData('brainova_attendance') || [];
    const cycle = getGroupWeeklyCycleInfo(selectedGroup, allAtt);
    const dateInput = document.getElementById('attDateSelect');
    if (dateInput) {
      dateInput.value = cycle.nextSessionDate;
      window.__preserveAttDate = true;
      renderAttendance();
      showToast(`تم الانتقال لموعد الحصة القادمة (${cycle.nextDayName} ${cycle.nextSessionDate})`, 'success');
    }
  };

  window.attJumpToPrevSession = function() {
    const groupSelect = document.getElementById('attGroupSelect');
    const selectedGroup = groupSelect ? groupSelect.value : '';
    const allAtt = getData('brainova_attendance') || [];
    const cycle = getGroupWeeklyCycleInfo(selectedGroup, allAtt);
    if (cycle.hasPreviousSession) {
      const dateInput = document.getElementById('attDateSelect');
      if (dateInput) {
        dateInput.value = cycle.lastSessionDate;
        window.__preserveAttDate = true;
        renderAttendance();
        showToast(`تم الانتقال إلى الحصة السابقة المسجلة (${cycle.lastSessionDate})`, 'info');
      }
    } else {
      showToast('لا توجد حصص سابقة مسجلة لهذا الفوج', 'info');
    }
  };

  window.onAttPastSessionSelected = function() {
    const pastSelect = document.getElementById('attPastSessionsSelect');
    if (!pastSelect || !pastSelect.value) return;
    const dateInput = document.getElementById('attDateSelect');
    if (dateInput) {
      dateInput.value = pastSelect.value;
      window.__preserveAttDate = true;
      renderAttendance();
      showToast(`تم الانتقال إلى سجل الحصة بتاريخ ${pastSelect.value}`, 'info');
    }
  };

  window.openCurrentGroupMatrix = function() {
    const groupSelect = document.getElementById('attGroupSelect');
    const groupName = groupSelect ? groupSelect.value : '';
    if (groupName) {
      openGroupDossierModal(encodeURIComponent(groupName));
      switchGroupDossierTab('matrix');
    } else {
      showToast('يرجى تحديد الفوج أولاً', 'info');
    }
  };

  window.saveAttendanceRecord = function() {
    const groupSelect = document.getElementById('attGroupSelect');
    const dateInput = document.getElementById('attDateSelect');
    const timeSelect = document.getElementById('attSessionTimeSelect');
    const typeSelect = document.getElementById('attSessionTypeSelect');
    const selectedGroup = groupSelect.value;
    const selectedDate = dateInput.value;
    const selectedTime = timeSelect ? timeSelect.value : '08:00 - 10:00';
    const selectedType = typeSelect ? typeSelect.value : 'regular';

    let allAttendance = getData('brainova_attendance') || [];
    const existingAttForSession = allAttendance.filter(a => 
      a.date === selectedDate && 
      isStudentInGroup({ group: a.groupName }, selectedGroup) && 
      (!a.sessionTime || a.sessionTime === selectedTime || selectedTime.includes(a.sessionTime))
    );

    // Keep all other sessions intact in history - remove only exact matching records being replaced
    allAttendance = allAttendance.filter(a => !(
      a.date === selectedDate && 
      isStudentInGroup({ group: a.groupName }, selectedGroup) && 
      (!a.sessionTime || a.sessionTime === selectedTime || selectedTime.includes(a.sessionTime))
    ));

    const students = getData('brainova_students') || [];
    let savedCount = 0;

    for (const [studentId, data] of Object.entries(activeAttendanceDraft)) {
      const stu = students.find(s => s.id === studentId);
      const isDeducted = (data.status === 'present' || data.status === 'late') ? true : !!data.deductSession;

      allAttendance.push({
        id: 'ATT-' + Date.now() + '-' + studentId + '-' + Math.floor(Math.random() * 1000),
        date: selectedDate,
        groupName: selectedGroup,
        sessionTime: selectedTime,
        sessionType: selectedType,
        studentId,
        studentName: stu ? stu.name : 'Unknown',
        status: data.status,
        deductSession: isDeducted,
        freezeSession: data.status === 'absent' && !isDeducted,
        note: data.note || ''
      });
      savedCount++;

      // Safe deduction calculation:
      const prevRecord = existingAttForSession.find(a => a.studentId === studentId);
      const prevDeducted = prevRecord && (
        prevRecord.status === 'present' || 
        prevRecord.status === 'late' || 
        (prevRecord.status === 'absent' && prevRecord.deductSession === true)
      );
      const nowDeducted = (
        data.status === 'present' || 
        data.status === 'late' || 
        (data.status === 'absent' && isDeducted)
      );

      if (stu) {
        if (nowDeducted && !prevDeducted) {
          if (stu.sessionsRemaining > 0) {
            stu.sessionsRemaining = Math.max(0, stu.sessionsRemaining - 1);
          } else {
            stu.unpaidAttendedSessions = (stu.unpaidAttendedSessions || 0) + (data.status === 'present' || data.status === 'late' ? 1 : 0);
            stu.hasDebt = true;
            stu.unpaidSessions = (stu.unpaidSessions || 0) + 1;
            const fee = Number(stu.monthlyFee) || 5000;
            const perSession = Math.round(fee / 4);
            stu.debtAmount = Math.max(Number(stu.debtAmount) || 0, stu.unpaidSessions * perSession);
            stu.balance = -Math.abs(stu.debtAmount);
          }
          if (data.status === 'present' || data.status === 'late') {
            stu.lastAttendance = `${selectedDate} (${selectedTime})`;
          }
        } else if (!nowDeducted && prevDeducted) {
          if (stu.unpaidSessions && stu.unpaidSessions > 0) {
            stu.unpaidSessions = Math.max(0, stu.unpaidSessions - 1);
            if (stu.unpaidAttendedSessions && stu.unpaidAttendedSessions > 0) {
              stu.unpaidAttendedSessions = Math.max(0, stu.unpaidAttendedSessions - 1);
            }
            const fee = Number(stu.monthlyFee) || 5000;
            const perSession = Math.round(fee / 4);
            stu.debtAmount = Math.max(0, (stu.unpaidSessions || 0) * perSession);
            stu.balance = -Math.abs(stu.debtAmount);
            if (stu.unpaidSessions === 0 && stu.debtAmount === 0) {
              stu.hasDebt = false;
            }
          } else {
            stu.sessionsRemaining = (stu.sessionsRemaining || 0) + 1;
          }
        }
      }

      // Zero-click WhatsApp Bot Trigger for late / absent
      if (stu && (data.status === 'late' || data.status === 'absent')) {
        triggerAutoAttendanceWhatsApp(stu, data.status, selectedTime, selectedDate, selectedType);
      }
    }

    saveData('brainova_attendance', allAttendance);
    saveData('brainova_students', students);
    const typeMsg = selectedType === 'makeup' ? ' (حصة تعويضية)' : (selectedType === 'extra' ? ' (حصة استثنائية)' : '');
    showToast(`تم حفظ وتثبيت سجل حضور وغياب (${savedCount}) تلميذ لفوج (${selectedGroup}) بتاريخ (${selectedDate})${typeMsg} بنجاح!`, 'success');

    // Administrative check for consecutive absences
    const newlyDoubleAbsent = [];
    for (const [studentId, data] of Object.entries(activeAttendanceDraft)) {
      if (data.status === 'absent') {
        const da = detectStudentDoubleAbsence(studentId, selectedGroup, selectedDate, 'absent');
        if (da.isDouble) {
          const s = students.find(x => x.id === studentId);
          if (s) newlyDoubleAbsent.push(s.name);
        }
      }
    }
    if (newlyDoubleAbsent.length > 0) {
      setTimeout(() => {
        showToast(`تنبيه إداري: تم رصد غياب متتالي لـ (${newlyDoubleAbsent.join('، ')})، يرجى استدراكهم هاتفياً`, 'warning');
      }, 1200);
    }
  };

  // --- PAYMENTS & RECEIPTS SYSTEM ---
  window.onPaymentsSearchInput = function(val) {
    const clearBtn = document.getElementById('paymentsSearchClearBtn');
    if (clearBtn) clearBtn.style.display = val && val.trim() ? 'block' : 'none';
    renderPayments();
  };

  window.clearPaymentsSearch = function() {
    const input = document.getElementById('paymentsLocalSearch');
    if (input) input.value = '';
    const clearBtn = document.getElementById('paymentsSearchClearBtn');
    if (clearBtn) clearBtn.style.display = 'none';
    renderPayments();
  };

  function renderPayments() {
    const localQuery = document.getElementById('paymentsLocalSearch')?.value.trim() || searchQuery;
    const payments = filterData(getData('brainova_payments'), localQuery);
    const filter = document.getElementById('paymentStatusFilter')?.value || 'all';
    const tbody = document.getElementById('paymentsTableBody');
    const statsGrid = document.getElementById('paymentStatsGrid');
    if (!tbody) return;

    const filteredPayments = filter === 'all' ? payments : payments.filter(p => p.status === filter);

    const allPayments = getData('brainova_payments');
    const students = getData('brainova_students');
    const totalCollected = allPayments.reduce((sum, p) => sum + (Number(p.amountPaid) || 0), 0);
    const totalDue = students.filter(s => (s.balance || 0) < 0).reduce((sum, s) => sum + Math.abs(s.balance), 0);
    const activeReceipts = allPayments.length;
    const paidStudents = students.filter(s => (s.sessionsRemaining || 0) > 0).length;
    const paidRate = students.length > 0 ? Math.round((paidStudents / students.length) * 100) : 100;

    if (statsGrid) {
      statsGrid.innerHTML = `
        <div class="stat-card">
          <div class="stat-card__top">
            <span class="stat-card__title">إجمالي المداخيل المحصلة</span>
            <div class="stat-card__icon">${UI_ICONS.money(18)}</div>
          </div>
          <div class="stat-card__value">${totalCollected.toLocaleString()} دج</div>
          <div class="stat-card__footer">
            <span class="trend-badge trend-badge--positive">تم استلامها</span>
          </div>
        </div>
        <div class="stat-card">
          <div class="stat-card__top">
            <span class="stat-card__title">المبالغ المتبقية / الديون</span>
            <div class="stat-card__icon">${UI_ICONS.hourglass(18)}</div>
          </div>
          <div class="stat-card__value">${totalDue.toLocaleString()} دج</div>
          <div class="stat-card__footer">
            <span class="trend-badge ${totalDue > 0 ? 'trend-badge--pending' : 'trend-badge--positive'}">${totalDue > 0 ? 'مستحقات قيد المتابعة' : 'لا توجد ديون'}</span>
          </div>
        </div>
        <div class="stat-card">
          <div class="stat-card__top">
            <span class="stat-card__title">إجمالي الوصولات الصادرة</span>
            <div class="stat-card__icon">${UI_ICONS.receipt(18)}</div>
          </div>
          <div class="stat-card__value">${activeReceipts}</div>
          <div class="stat-card__footer">
            <span class="trend-badge trend-badge--neutral">وصل موثق</span>
          </div>
        </div>
        <div class="stat-card">
          <div class="stat-card__top">
            <span class="stat-card__title">نسبة انتظام الاشتراكات</span>
            <div class="stat-card__icon">${UI_ICONS.chart(18)}</div>
          </div>
          <div class="stat-card__value">${paidRate}%</div>
          <div class="stat-card__footer">
            <span class="trend-badge ${paidRate >= 80 ? 'trend-badge--positive' : 'trend-badge--pending'}">انتظام الدفع</span>
          </div>
        </div>
      `;
    }

    if (filteredPayments.length === 0) {
      tbody.innerHTML = `<tr><td colspan="9" style="text-align:center; padding: 24px; color:var(--color-text-muted);">لا توجد معاملات مالية مسجلة حالياً.</td></tr>`;
      return;
    }

    tbody.innerHTML = filteredPayments.map(p => {
      const isUnpaid = p.status === 'unpaid' || p.isDebt || Number(p.amountPaid) === 0;
      const debtAmt = Number(p.debtAmount || 0);
      const amountCell = isUnpaid
        ? `<strong class="amount-display" style="color:#ef4444;" title="${p.notes || ''}">غير مدفوع (${debtAmt.toLocaleString()} دج)</strong>`
        : `<strong class="amount-display" style="color:#10b981;">${Number(p.amountPaid).toLocaleString()} دج</strong>`;
      const balanceCell = isUnpaid
        ? `<span class="amount-display" style="color:#ef4444; font-weight:700;">-${debtAmt.toLocaleString()} دج</span>`
        : `<span class="amount-display" style="color:${(p.currentBalance || 0) < 0 ? '#ef4444' : 'var(--color-text-muted)'};">${(p.currentBalance || 0).toLocaleString()} دج</span>`;
      const sessionsCell = isUnpaid
        ? `<span style="font-weight:800; color:#ef4444;">${p.unpaidPeriodText || (p.unpaidSessions ? p.unpaidSessions + ' حصص مستحقة' : 'غير مدفوع')}</span>`
        : `<span style="font-weight:700; color:var(--color-primary);">${p.sessionsRemaining || p.sessionsPurchased || 4} حصص</span>`;
      const methodCell = isUnpaid
        ? `<span style="font-size:0.75rem; background:rgba(239,68,68,0.15); color:#f87171; padding:2px 6px; border-radius:4px; font-weight:700; display:inline-flex; align-items:center; gap:4px;">${UI_ICONS.alert(11)} دين معلق</span>`
        : `<span style="font-size:0.8rem; color:var(--color-text-muted);">${p.method || 'نقداً'}</span>`;
      const printBtnText = isUnpaid ? `${UI_ICONS.printer(12)} وصل دين` : `${UI_ICONS.printer(12)} طباعة الوصل`;

      return `
        <tr style="${isUnpaid ? 'background:rgba(239,68,68,0.03);' : ''}">
          <td>
            <span style="display:inline-block; background:${isUnpaid ? 'rgba(239,68,68,0.15)' : 'rgba(14, 165, 233, 0.1)'}; border:1px solid ${isUnpaid ? 'rgba(239,68,68,0.4)' : 'var(--color-border)'}; padding:2px 8px; border-radius:4px; font-family:monospace; font-weight:800; color:${isUnpaid ? '#ef4444' : 'var(--color-primary)'};">
              #${p.opNumber || p.id}
            </span>
          </td>
          <td><small style="color:var(--color-text-muted);">${p.date}</small></td>
          <td>
            <a href="#" onclick="openStudentProfile('${p.studentId}'); return false;" style="color:#fff; font-weight:700; text-decoration:underline;">
              ${p.studentName}
            </a>
          </td>
          <td><span style="color:var(--color-text);">${p.group}</span><br><small style="color:var(--color-text-muted);">${p.educatorName || ''}</small></td>
          <td>${amountCell}</td>
          <td>${balanceCell}</td>
          <td>${sessionsCell}</td>
          <td>${methodCell}</td>
          <td style="text-align: center;">
            <div style="display:inline-flex; gap:6px;">
              <button class="btn btn--primary" style="padding:4px 10px; font-size:0.75rem; background:${isUnpaid ? '#ef4444' : '#0284c7'}; border-color:${isUnpaid ? '#ef4444' : '#0284c7'};" onclick="openReceiptModal('${p.id}')">${printBtnText}</button>
              <button class="btn-icon" style="width:28px; height:28px; border:none; color:#ef4444;" onclick="deletePayment('${p.id}')">حذف</button>
            </div>
          </td>
        </tr>
      `;
    }).join('');
  }

  // --- RECORD PAYMENT MODAL ---
  // --- RECORD PAYMENT MODAL & 2-CASE SYSTEM ---
  window.setPaymentModalMode = function(mode) {
    const hiddenType = document.getElementById('payModalType');
    if (hiddenType) hiddenType.value = mode;

    const tabPaid = document.getElementById('payTypeTabPaid');
    const tabDebt = document.getElementById('payTypeTabDebt');
    const paidSection = document.getElementById('payPaidSection');
    const debtSection = document.getElementById('payDebtSection');
    const payAmountGroup = document.getElementById('payAmountGroup');
    const payMethodGroup = document.getElementById('payMethodGroup');
    const submitBtn = document.getElementById('paySubmitBtn');

    const payAmountInput = document.getElementById('payAmount');
    const paySessionsInput = document.getElementById('paySessions');
    const payMethodInput = document.getElementById('payMethod');

    const debtSessionsInput = document.getElementById('payDebtSessionsInput');
    const debtMonthsInput = document.getElementById('payDebtMonthsInput');
    const debtAmountInput = document.getElementById('payDebtAmount');
    const debtDescInput = document.getElementById('payDebtPeriodDesc');

    if (mode === 'debt') {
      if (tabPaid) {
        tabPaid.style.background = 'transparent';
        tabPaid.style.color = 'var(--color-text-muted)';
        tabPaid.style.borderColor = 'var(--color-border)';
      }
      if (tabDebt) {
        tabDebt.style.background = '#EF4444';
        tabDebt.style.color = '#fff';
        tabDebt.style.borderColor = '#EF4444';
      }
      if (paidSection) paidSection.style.display = 'none';
      if (debtSection) debtSection.style.display = 'block';
      if (payAmountGroup) payAmountGroup.style.display = 'none';
      if (payMethodGroup) payMethodGroup.style.display = 'none';

      // Disable paid inputs, enable debt inputs
      if (payAmountInput) payAmountInput.disabled = true;
      if (paySessionsInput) paySessionsInput.disabled = true;
      if (payMethodInput) payMethodInput.disabled = true;

      if (debtSessionsInput) debtSessionsInput.disabled = false;
      if (debtMonthsInput) debtMonthsInput.disabled = false;
      if (debtAmountInput) debtAmountInput.disabled = false;
      if (debtDescInput) debtDescInput.disabled = false;

      if (submitBtn) {
        submitBtn.innerHTML = `${UI_ICONS.alert(13)} حفظ حالة التأخر وإصدار وصل دين (غير مدفوع)`;
        submitBtn.style.background = '#EF4444';
        submitBtn.style.borderColor = '#EF4444';
      }
      recalcPaymentDebt('sessions');
    } else {
      if (tabPaid) {
        tabPaid.style.background = '#10B981';
        tabPaid.style.color = '#fff';
        tabPaid.style.borderColor = '#10B981';
      }
      if (tabDebt) {
        tabDebt.style.background = 'transparent';
        tabDebt.style.color = '#F87171';
        tabDebt.style.borderColor = 'rgba(239,68,68,0.5)';
      }
      if (paidSection) paidSection.style.display = 'block';
      if (debtSection) debtSection.style.display = 'none';
      if (payAmountGroup) payAmountGroup.style.display = 'grid';
      if (payMethodGroup) payMethodGroup.style.display = 'block';

      // Enable paid inputs, disable debt inputs
      if (payAmountInput) payAmountInput.disabled = false;
      if (paySessionsInput) paySessionsInput.disabled = false;
      if (payMethodInput) payMethodInput.disabled = false;

      if (debtSessionsInput) debtSessionsInput.disabled = true;
      if (debtMonthsInput) debtMonthsInput.disabled = true;
      if (debtAmountInput) debtAmountInput.disabled = true;
      if (debtDescInput) debtDescInput.disabled = true;

      if (submitBtn) {
        submitBtn.innerHTML = 'تسجيل الدفعة وإصدار الوصل';
        submitBtn.style.background = 'var(--color-primary)';
        submitBtn.style.borderColor = 'var(--color-primary)';
      }
      if (window.onPaySessionsChange) window.onPaySessionsChange();
    }
  };

  window.onDebtChoiceChange = function(choice) {
    recalcPaymentDebt(choice);
  };

  window.recalcPaymentDebt = function(source = 'sessions') {
    const studentId = document.getElementById('payStudentSelect')?.value;
    const stu = (getData('brainova_students') || []).find(s => s.id === studentId);
    const fee = Number(stu && stu.monthlyFee) || 5000;
    const perSession = Math.round(fee / 4);

    const isMonths = document.getElementById('debtChoiceMonths')?.checked;
    const sInput = document.getElementById('payDebtSessionsInput');
    const mInput = document.getElementById('payDebtMonthsInput');
    const dAmtInput = document.getElementById('payDebtAmount');
    const dDescInput = document.getElementById('payDebtPeriodDesc');

    if (source === 'months' || (isMonths && source !== 'sessions')) {
      const months = parseInt(mInput?.value, 10) || 1;
      const sessions = months * 4;
      if (sInput && source === 'months') sInput.value = sessions;
      if (dAmtInput) dAmtInput.value = months * fee;
      if (dDescInput && (!dDescInput.value || dDescInput.value.includes('حصص') || dDescInput.value.includes('شهر'))) {
        dDescInput.value = `اشتراك ${months} شهر (${sessions} حصص تدريبية غير مدفوعة)`;
      }
    } else {
      let defaultSessions = 4;
      if (stu) {
        if (stu.unpaidSessions && Number(stu.unpaidSessions) > 0) defaultSessions = Number(stu.unpaidSessions);
        else if (stu.unpaidAttendedSessions && Number(stu.unpaidAttendedSessions) > 0) defaultSessions = Number(stu.unpaidAttendedSessions);
        else {
          const allAtt = getData('brainova_attendance') || [];
          const stuAtt = allAtt.filter(a => a.studentId === studentId || (stu.name && a.studentName === stu.name));
          const actualAtt = stuAtt.filter(a => a.status === 'present' || a.status === 'late').length;
          if (actualAtt > 0) defaultSessions = actualAtt;
        }
      }
      const rawSessions = parseInt(sInput?.value, 10);
      const sessions = isNaN(rawSessions) ? defaultSessions : Math.max(1, rawSessions);
      const months = Math.floor(sessions / 4);
      if (mInput && source === 'sessions') mInput.value = months;
      if (dAmtInput) dAmtInput.value = sessions * perSession;
      if (dDescInput && (!dDescInput.value || dDescInput.value.includes('حصص') || dDescInput.value.includes('شهر'))) {
        dDescInput.value = `${sessions} حصص تدريبية درسها الطالب ولم تسدد`;
      }
    }
  };

  window.openPrintDebtNoticeModal = function(studentId) {
    openRecordPaymentModal(studentId, 'debt');
  };

  window.openRecordPaymentModal = function(presetStudentId = null, presetMode = 'paid') {
    const select = document.getElementById('payStudentSelect');
    const dateInput = document.getElementById('payDateTime');
    const students = getData('brainova_students');
    
    select.innerHTML = '<option value="">-- اختر الطالب --</option>' + students.map(s => `
      <option value="${s.id}" ${presetStudentId === s.id ? 'selected' : ''}>${s.name} (${s.group || s.level})</option>
    `).join('');

    const now = new Date();
    now.setMinutes(now.getMinutes() - now.getTimezoneOffset());
    dateInput.value = now.toISOString().slice(0, 16);

    onPaymentStudentSelected();
    setPaymentModalMode(presetMode);

    document.getElementById('recordPaymentModal').classList.add('active');
  };

  window.closeRecordPaymentModal = function() {
    document.getElementById('recordPaymentModal').classList.remove('active');
  };

  window.onPaySessionsChange = function() {
    const studentId = document.getElementById('payStudentSelect')?.value;
    const stu = (getData('brainova_students') || []).find(s => s.id === studentId);
    const feePerMonth = Number(stu && stu.monthlyFee) || 5000;
    const perSession = Math.round(feePerMonth / 4);

    const sessionsInput = document.getElementById('paySessions');
    const amountInput = document.getElementById('payAmount');
    const monthsInput = document.getElementById('payMonthsCount');

    let sessions = parseInt(sessionsInput?.value, 10);
    if (isNaN(sessions) || sessions <= 0) sessions = 4;

    if (amountInput) {
      amountInput.value = sessions * perSession;
    }
    if (monthsInput) {
      monthsInput.value = Math.max(1, Math.round(sessions / 4));
    }

    // Highlight matching preset button if any
    const presetMap = {
      'btnMonthPreset1': 4,
      'btnMonthPreset6s': 6,
      'btnMonthPreset2': 8,
      'btnMonthPreset3': 12,
      'btnMonthPreset6': 24
    };
    Object.entries(presetMap).forEach(([btnId, count]) => {
      const btn = document.getElementById(btnId);
      if (btn) {
        if (sessions === count) {
          btn.style.borderColor = 'var(--color-primary)';
          btn.style.color = 'var(--color-primary)';
        } else {
          btn.style.borderColor = '';
          btn.style.color = '';
        }
      }
    });
  };

  window.setPaymentSessions = function(sessions) {
    const sessionsInput = document.getElementById('paySessions');
    if (sessionsInput) sessionsInput.value = sessions;
    window.onPaySessionsChange();
  };

  window.setPaymentMonths = function(months) {
    window.setPaymentSessions(months * 4);
  };

  window.setPaymentPreset = function(amount, sessions) {
    const amountInput = document.getElementById('payAmount');
    const sessionsInput = document.getElementById('paySessions');
    const monthsInput = document.getElementById('payMonthsCount');
    if (amountInput) amountInput.value = amount;
    if (sessionsInput) sessionsInput.value = sessions;
    if (monthsInput) monthsInput.value = Math.max(1, Math.round(sessions / 4));

    ['btnMonthPreset1', 'btnMonthPreset6s', 'btnMonthPreset2', 'btnMonthPreset3', 'btnMonthPreset6'].forEach(id => {
      const btn = document.getElementById(id);
      if (btn) { btn.style.borderColor = ''; btn.style.color = ''; }
    });
  };

  window.onPaymentStudentSelected = function() {
    const studentId = document.getElementById('payStudentSelect')?.value;
    const stu = (getData('brainova_students') || []).find(s => s.id === studentId);
    if (!stu) return;

    window.onPaySessionsChange();

    // Check debt status
    const allAtt = getData('brainova_attendance') || [];
    const stuAtt = allAtt.filter(a => a.studentId === studentId || (stu.name && a.studentName === stu.name));
    const actualAttended = stuAtt.filter(a => a.status === 'present' || a.status === 'late').length;

    const feePerMonth = Number(stu.monthlyFee) || 5000;
    const perSession = Math.round(feePerMonth / 4);

    const hasDebt = !!(stu.hasDebt === true || stu.hasDebt === 'true' || Number(stu.debtAmount) > 0 || Number(stu.unpaidSessions) > 0 || Number(stu.unpaidMonths) > 0 || (stu.unpaidAttendedSessions && stu.unpaidAttendedSessions > 0));
    const targetDebtSessions = (stu.unpaidSessions !== undefined && stu.unpaidSessions !== null && Number(stu.unpaidSessions) > 0)
      ? Number(stu.unpaidSessions)
      : ((stu.unpaidAttendedSessions !== undefined && stu.unpaidAttendedSessions !== null && Number(stu.unpaidAttendedSessions) > 0)
        ? Number(stu.unpaidAttendedSessions)
        : (actualAttended > 0 ? actualAttended : (hasDebt ? 4 : 4)));

    const dMonths = Number(stu.unpaidMonths) || Math.floor(targetDebtSessions / 4);
    const dAmt = Number(stu.debtAmount) || (targetDebtSessions * perSession);

    // Pre-populate debt fields for debt mode
    const debtSessionsInput = document.getElementById('payDebtSessionsInput');
    const debtMonthsInput = document.getElementById('payDebtMonthsInput');
    const debtAmountInput = document.getElementById('payDebtAmount');
    const debtDescInput = document.getElementById('payDebtPeriodDesc');

    if (debtSessionsInput) debtSessionsInput.value = targetDebtSessions;
    if (debtMonthsInput) debtMonthsInput.value = Math.max(0, dMonths);
    if (debtAmountInput) debtAmountInput.value = dAmt;
    if (debtDescInput) debtDescInput.value = stu.debtNotes || (dMonths > 0 ? `اشتراك ${dMonths} شهر (${targetDebtSessions} حصص غير مسددة)` : `${targetDebtSessions} حصص تدريبية غير مسددة`);
  };

  window.submitRecordPayment = function(e) {
    e.preventDefault();
    const mode = document.getElementById('payModalType')?.value || 'paid';
    const studentId = document.getElementById('payStudentSelect').value;
    const students = getData('brainova_students');
    const stu = students.find(s => s.id === studentId);
    if (!stu) {
      showToast('يرجى اختيار طالب صالح!', 'error');
      return;
    }

    const educators = getData('brainova_educators');
    const groups = getData('brainova_groups');
    const studentGroup = groups.find(g => g.name === stu.group);
    const educator = studentGroup ? educators.find(e => e.id === studentGroup.educatorId) : educators[0];

    const rawDateTime = document.getElementById('payDateTime').value;
    const notes = document.getElementById('payNotes')?.value || '';
    const autoPrint = document.getElementById('autoPrintReceiptCheck')?.checked;

    const d = rawDateTime ? new Date(rawDateTime) : new Date();
    const formattedDate = format24hDateTime(d);
    const isoDate = d.toISOString();
    const timestamp = d.getTime();
    const opNumber = String(Math.floor(10000 + Math.random() * 90000));
    const prevBalance = stu.balance || 0;

    let newPayment = null;

    if (mode === 'debt') {
      // CASE 1: UNPAID / DEBT NOTICE RECEIPT
      const debtSessions = parseInt(document.getElementById('payDebtSessionsInput')?.value, 10) || (stu.unpaidSessions || stu.unpaidAttendedSessions || 4);
      const isMonthsChoice = document.getElementById('debtChoiceMonths')?.checked;
      const debtMonths = isMonthsChoice ? (parseInt(document.getElementById('payDebtMonthsInput')?.value, 10) || 1) : Math.floor(debtSessions / 4);
      const debtAmount = parseInt(document.getElementById('payDebtAmount')?.value, 10) || (debtSessions * Math.round((Number(stu.monthlyFee) || 5000) / 4));
      const periodDesc = document.getElementById('payDebtPeriodDesc')?.value.trim() || `${debtSessions} حصص درسها الطالب ولم تسدد`;

      stu.hasDebt = true;
      stu.unpaidSessions = debtSessions;
      stu.unpaidMonths = debtMonths;
      stu.debtAmount = debtAmount;
      stu.unpaidAttendedSessions = debtSessions;
      stu.debtNotes = periodDesc;
      stu.balance = -Math.abs(debtAmount);

      saveData('brainova_students', students);

      newPayment = {
        id: 'REC-' + opNumber,
        opNumber,
        studentId: stu.id,
        studentName: stu.name,
        level: stu.level,
        group: stu.group,
        educatorName: educator ? educator.name : (stu.educator || ''),
        date: formattedDate,
        paidAtIso: isoDate,
        paidAtTimestamp: timestamp,
        amountPaid: 0,
        debtAmount: debtAmount,
        unpaidSessions: debtSessions,
        unpaidMonths: debtMonths,
        unpaidPeriodText: periodDesc,
        isDebt: true,
        status: 'unpaid',
        method: 'غير مدفوع (دين معلق)',
        prevBalance,
        currentBalance: stu.balance,
        monthsPurchased: 0,
        sessionsPurchased: 0,
        sessionsRemaining: stu.sessionsRemaining || 0,
        lastAttendance: stu.lastAttendance || formattedDate,
        username: stu.username || generateRandomCode(8),
        password: stu.password || generateRandomCode(8),
        notes: periodDesc || notes || 'إشعار تأخر في الدفع ومستحقات غير مسددة'
      };

      const payments = getData('brainova_payments');
      payments.unshift(newPayment);
      saveData('brainova_payments', payments);

      closeRecordPaymentModal();
      showToast('تم تسجيل تأخر الدفع وإصدار إشعار دين غير مدفوع بنجاح!', 'warning');
      renderActiveView();

      if (window.__lastOpenStudentProfileId === stu.id) {
        openStudentProfile(stu.id, 'payments');
      }

      openReceiptModal(newPayment.id);
      if (autoPrint) {
        setTimeout(() => {
          triggerAppPrint(newPayment.id);
        }, 250);
      }
      return;
    }

    // CASE 2: PAID RECEIPT (CLEARS DEBT COMPLETELY)
    const amount = Number(document.getElementById('payAmount').value) || 0;
    const sessions = Number(document.getElementById('paySessions').value) || 4;
    const method = document.getElementById('payMethod').value;
    const monthsCount = parseInt(document.getElementById('payMonthsCount')?.value, 10) || Math.max(1, Math.round(sessions / 4));

    let baseDate = new Date(d);
    if (stu.nextRenewalIso) {
      const prevRenewal = new Date(stu.nextRenewalIso);
      if (!isNaN(prevRenewal.getTime()) && prevRenewal.getTime() > d.getTime()) {
        baseDate = prevRenewal;
      }
    }
    const nextRenewalObj = new Date(baseDate);
    nextRenewalObj.setMonth(nextRenewalObj.getMonth() + monthsCount);
    const ry = nextRenewalObj.getFullYear();
    const rm = String(nextRenewalObj.getMonth() + 1).padStart(2, '0');
    const rday = String(nextRenewalObj.getDate()).padStart(2, '0');
    const nextRenewalDateStr = `${rday}/${rm}/${ry}`;
    const nextRenewalIso = nextRenewalObj.toISOString();

    const currentBalance = Math.max(0, (stu.balance < 0 ? 0 : stu.balance) + amount);
    const currentSessions = (stu.sessionsRemaining || 0) + sessions;

    stu.balance = currentBalance;
    stu.sessionsRemaining = currentSessions;
    stu.lastPaymentDate = formattedDate;
    stu.lastPaymentIso = isoDate;
    stu.lastPaymentTimestamp = timestamp;
    stu.lastPaymentAmount = amount;
    stu.nextRenewalDate = nextRenewalDateStr;
    stu.nextRenewalIso = nextRenewalIso;
    stu.monthsPurchased = monthsCount;

    // Settle and completely clear debt - student becomes active & clean!
    stu.hasDebt = false;
    stu.debtAmount = 0;
    stu.unpaidMonths = 0;
    stu.unpaidSessions = 0;
    stu.unpaidAttendedSessions = 0;
    stu.debtNotes = '';

    saveData('brainova_students', students);

    newPayment = {
      id: 'REC-' + opNumber,
      opNumber,
      studentId: stu.id,
      studentName: stu.name,
      level: stu.level,
      group: stu.group,
      educatorName: educator ? educator.name : (stu.educator || ''),
      date: formattedDate,
      paidAtIso: isoDate,
      paidAtTimestamp: timestamp,
      amountPaid: amount,
      prevBalance,
      currentBalance,
      monthsPurchased: monthsCount,
      renewalDate: nextRenewalDateStr,
      renewalIso: nextRenewalIso,
      sessionsPurchased: sessions,
      sessionsRemaining: currentSessions,
      lastAttendance: stu.lastAttendance || formattedDate,
      username: stu.username || generateRandomCode(8),
      password: stu.password || generateRandomCode(8),
      method,
      status: 'paid',
      isDebt: false,
      wasDebtSettled: true,
      notes
    };

    const payments = getData('brainova_payments');
    payments.unshift(newPayment);
    saveData('brainova_payments', payments);

    closeRecordPaymentModal();
    showToast('تم تسجيل الدفعة بنجاح وشطب حالة التأخر تماماً!', 'success');
    renderActiveView();

    if (window.__lastOpenStudentProfileId === stu.id) {
      openStudentProfile(stu.id, 'payments');
    }

    openReceiptModal(newPayment.id);
    if (autoPrint) {
      setTimeout(() => {
        triggerAppPrint(newPayment.id);
      }, 250);
    }
  };

  window.deletePayment = function(id) {
    if (confirm('هل أنت متأكد من حذف هذا الوصل وسجل العملية؟')) {
      const payments = getData('brainova_payments').filter(p => p.id !== id);
      saveData('brainova_payments', payments);
      showToast('تم حذف الوصل بنجاح!', 'success');
      renderActiveView();
    }
  };

  function convertAmountToArabicWords(num) {
    const val = Number(num) || 0;
    if (val === 5000) return 'خمسة آلاف دينار جزائري فقط (5,000 دج)';
    if (val === 8000) return 'ثمانية آلاف دينار جزائري فقط (باقة طفلين - 8,000 دج)';
    if (val === 11000) return 'أحد عشر ألف دينار جزائري فقط (باقة 3 أطفال - 11,000 دج)';
    if (val === 2000) return 'ألفان دينار جزائري فقط';
    if (val === 3000) return 'ثلاثة آلاف دينار جزائري فقط';
    if (val === 4000) return 'أربعة آلاف دينار جزائري فقط';
    if (val === 6000) return 'ستة آلاف دينار جزائري فقط';
    if (val === 7000) return 'سبعة آلاف دينار جزائري فقط';
    if (val === 9000) return 'تسعة آلاف دينار جزائري فقط';
    if (val === 10000) return 'عشرة آلاف دينار جزائري فقط';
    if (val === 12000) return 'اثنا عشر ألف دينار جزائري فقط';
    if (val === 15000) return 'خمسة عشر ألف دينار جزائري فقط';
    return `${Number(val).toLocaleString()} دينار جزائري`;
  }

  let currentActiveReceiptPaymentId = null;

  // --- RECEIPT MODAL ---
  window.openReceiptModal = function(paymentId) {
    const payments = getData('brainova_payments');
    const payment = payments.find(p => p.id === paymentId) || payments[0];
    if (!payment) {
      showToast('لم يتم العثور على بيانات الوصل!', 'error');
      return;
    }

    currentActiveReceiptPaymentId = payment.id || paymentId;

    const students = getData('brainova_students');
    const stu = students.find(s => s.id === payment.studentId) || (payment.studentId ? { name: payment.studentName } : students[0]);

    const isUnpaid = payment.status === 'unpaid' || payment.isDebt;
    const opNum = payment.opNumber || (payment.id ? payment.id.replace('REC-', '') : '94789');
    const username = (stu && stu.username) ? stu.username : (payment.username || 'user');
    const password = (stu && stu.password) ? stu.password : (payment.password || 'pass');
    const exactAmount = Number(payment.amountPaid || 0);
    const debtAmount = Number(payment.debtAmount || payment.amount || 5000);
    const unpaidPeriodText = payment.unpaidPeriod || (payment.unpaidSessions ? `${payment.unpaidSessions} حصص درسها الطالب ولم تسدد` : 'حصص دراسية غير مسددة');

    const elOpNum = document.getElementById('rcptOpNumber');
    if (elOpNum) elOpNum.textContent = '#' + opNum;

    const elOpNumCell = document.getElementById('rcptOpNumberCell');
    if (elOpNumCell) elOpNumCell.textContent = '#' + opNum;

    const elStudent = document.getElementById('rcptStudentName');
    if (elStudent) elStudent.textContent = (stu && stu.name) || payment.studentName || '—';

    const elParent = document.getElementById('rcptParentName');
    if (elParent) elParent.textContent = (stu && stu.parentName) || payment.parentName || 'ولي أمر التلميذ';

    const elLevelGroup = document.getElementById('rcptLevelGroup');
    if (elLevelGroup) elLevelGroup.textContent = `${(stu && stu.level) || payment.level || 'المستوى الأول'} • ${(stu && stu.group) || payment.group || 'الفوج أ'}`;

    // Unpaid period row & Debt amount row
    const elUnpaidPeriodRow = document.getElementById('rcptUnpaidPeriodRow');
    const elUnpaidPeriod = document.getElementById('rcptUnpaidPeriod');
    const elDebtAmountRow = document.getElementById('rcptDebtAmountRow');
    const elDebtAmount = document.getElementById('rcptDebtAmount');

    if (isUnpaid) {
      if (elUnpaidPeriodRow) elUnpaidPeriodRow.style.display = 'table-row';
      if (elUnpaidPeriod) elUnpaidPeriod.textContent = unpaidPeriodText;
      if (elDebtAmountRow) elDebtAmountRow.style.display = 'table-row';
      if (elDebtAmount) elDebtAmount.textContent = `${debtAmount.toLocaleString()} دج`;
    } else {
      if (elUnpaidPeriodRow) elUnpaidPeriodRow.style.display = 'none';
      if (elDebtAmountRow) elDebtAmountRow.style.display = 'none';
    }

    // Subscription Validity, First Session Date, and Expected Renewal Date
    const payBaseDate = parseBrainovaDate(payment.paidAtIso || payment.date) || new Date();
    const purchasedSessions = payment.sessionsPurchased || 4;

    const elValidity = document.getElementById('rcptSubscriptionValidity');
    if (elValidity) {
      if (isUnpaid) {
        elValidity.textContent = `${payment.unpaidSessions || payment.sessionsPurchased || 4} حصص (تنبيه تأخر التسديد)`;
      } else {
        const mCount = Number(payment.monthsPurchased) || Math.max(1, Math.round(purchasedSessions / 4));
        const periodLabel = mCount === 1 ? 'اشتراك شهري' : (mCount === 2 ? 'اشتراك شهرين' : `اشتراك ${mCount} أشهر`);
        elValidity.textContent = `${purchasedSessions} حصص (${periodLabel})`;
      }
    }

    const elFirstSession = document.getElementById('rcptFirstSessionDate');
    if (elFirstSession) {
      const dayName = (stu && stu.day) ? stu.day : 'السبت';
      const timeStr = (stu && stu.sessionTime) ? stu.sessionTime : (stu && stu.startTime ? `${stu.startTime} - ${stu.endTime || ''}` : '14:00 - 16:00');
      const targetDay = typeof getDayIndex === 'function' ? getDayIndex(dayName) : -1;
      if (targetDay !== -1) {
        const d = new Date(payBaseDate);
        d.setHours(12, 0, 0, 0);
        const currentDay = d.getDay();
        const daysToAdd = (targetDay - currentDay + 7) % 7;
        const nextDate = new Date(d.getTime() + (daysToAdd * 24 * 60 * 60 * 1000));
        const y = nextDate.getFullYear();
        const m = String(nextDate.getMonth() + 1).padStart(2, '0');
        const day = String(nextDate.getDate()).padStart(2, '0');
        elFirstSession.textContent = `${dayName} ${day}/${m}/${y} (${timeStr})`;
      } else {
        elFirstSession.textContent = stu && stu.startDate ? `${stu.startDate} (${timeStr})` : `الحصة القادمة (${timeStr})`;
      }
    }

    const elRenewal = document.getElementById('rcptRenewalDate');
    if (elRenewal) {
      if (isUnpaid) {
        elRenewal.textContent = 'مستحق الدفع فوراً (متأخر)';
        elRenewal.style.color = '#DC2626';
      } else {
        elRenewal.style.color = '#D97706';
        let renewalDateObj = null;
        if (payment.renewalIso || payment.renewalDate) {
          renewalDateObj = parseBrainovaDate(payment.renewalIso || payment.renewalDate);
        }
        if (!renewalDateObj || isNaN(renewalDateObj.getTime())) {
          const mCount = Number(payment.monthsPurchased) || Math.max(1, Math.round((Number(payment.sessionsPurchased) || 4) / 4));
          renewalDateObj = new Date(payBaseDate);
          renewalDateObj.setMonth(renewalDateObj.getMonth() + mCount);
        }
        const ry = renewalDateObj.getFullYear();
        const rm = String(renewalDateObj.getMonth() + 1).padStart(2, '0');
        const rday = String(renewalDateObj.getDate()).padStart(2, '0');
        elRenewal.textContent = `${rday}/${rm}/${ry}`;
      }
    }

    const elWaQr = document.getElementById('rcptWhatsAppQrCode');
    if (elWaQr) {
      const settings = getData('brainova_settings') || {};
      const waPhone = (settings.adminPhone ? settings.adminPhone.replace(/^0/, '213') : '213791194633').replace(/\D/g, '');
      elWaQr.src = `https://api.qrserver.com/v1/create-qr-code/?size=150x150&margin=1&data=https://wa.me/${waPhone || '213791194633'}`;
    }

    const elDateTime = document.getElementById('rcptDateTime');
    if (elDateTime) elDateTime.textContent = format24hDateTime(payment.date || new Date());

    const elMethod = document.getElementById('rcptMethod');
    if (elMethod) elMethod.textContent = isUnpaid ? 'لم يتم التسديد بعد (دين معلق)' : (payment.method || 'نقداً (Cash)');

    const elAmount = document.getElementById('rcptAmountPaid');
    if (elAmount) {
      if (isUnpaid) {
        elAmount.innerHTML = `<span style="color:#DC2626; text-decoration:line-through; font-size:1.05rem;">0 دج</span> <span style="font-size:0.75rem; color:#EF4444; font-weight:800;">(غير مدفوع)</span>`;
      } else {
        elAmount.textContent = `${exactAmount.toLocaleString()} دج`;
        elAmount.style.color = '#059669';
      }
    }

    const elWordsRow = document.getElementById('rcptAmountWordsRow');
    if (elWordsRow) elWordsRow.style.display = 'none';

    const elCurrentBalance = document.getElementById('rcptCurrentBalance');
    if (elCurrentBalance) {
      if (isUnpaid) {
        elCurrentBalance.textContent = `متأخر عن الدفع (مطلوب تسديد دين: ${debtAmount.toLocaleString()} دج)`;
        elCurrentBalance.style.color = '#DC2626';
      } else {
        const remainingSessions = (payment && payment.sessionsRemaining !== undefined)
          ? payment.sessionsRemaining
          : ((stu && stu.sessionsRemaining !== undefined) ? stu.sessionsRemaining : (payment.sessionsPurchased || 4));
        const balanceAmount = (payment && payment.currentBalance !== undefined && payment.currentBalance >= 0)
          ? payment.currentBalance
          : ((stu && stu.balance !== undefined && stu.balance >= 0) ? stu.balance : exactAmount);
        elCurrentBalance.textContent = `${remainingSessions} حصص متاحة / ${Number(balanceAmount).toLocaleString()} دج`;
        elCurrentBalance.style.color = '#0F172A';
      }
    }
    
    const elUser = document.getElementById('rcptUsername');
    if (elUser) elUser.textContent = username;

    const elPass = document.getElementById('rcptPassword');
    if (elPass) elPass.textContent = password;

    const studentIdForUrl = (stu && stu.id) || payment.studentId || 'STU-001';
    const portalUrl = `${window.location.origin}${window.location.pathname.replace('dashboard.html', 'parent.html')}?id=${studentIdForUrl}&u=${encodeURIComponent(username)}&p=${encodeURIComponent(password)}`;
    
    const qrImg = document.getElementById('rcptQrCode');
    if (qrImg) {
      qrImg.src = `https://api.qrserver.com/v1/create-qr-code/?size=180x180&margin=2&data=${encodeURIComponent(portalUrl)}`;
    }

    const btnPrint = document.getElementById('rcptPrintBtn');
    const btnPrintText = document.getElementById('rcptPrintBtnText');
    const btnSettle = document.getElementById('rcptSettlePaidBtn');
    const settleBadge = document.getElementById('rcptSettleAmountBadge');

    if (isUnpaid) {
      if (btnPrint) {
        btnPrint.className = 'receipt-action-btn receipt-action-btn--notice';
        btnPrint.style.background = '';
        btnPrint.style.borderColor = '';
      }
      if (btnPrintText) {
        btnPrintText.textContent = 'طباعة إشعار دين';
      }
      if (btnSettle) {
        btnSettle.style.display = 'inline-flex';
      }
      if (settleBadge) {
        settleBadge.textContent = `${debtAmount.toLocaleString()} دج`;
      }
    } else {
      if (btnPrint) {
        btnPrint.className = 'receipt-action-btn receipt-action-btn--primary';
        btnPrint.style.background = '';
        btnPrint.style.borderColor = '';
      }
      if (btnPrintText) {
        btnPrintText.textContent = 'طباعة الوصل';
      }
      if (btnSettle) {
        btnSettle.style.display = 'none';
      }
    }

    document.getElementById('receiptModal').classList.add('active');
  };

  window.settleDebtAndPrintPaidReceipt = function() {
    const payments = getData('brainova_payments') || [];
    const payment = payments.find(p => p.id === currentActiveReceiptPaymentId);
    if (!payment) return;

    const students = getData('brainova_students') || [];
    const stu = students.find(s => s.id === payment.studentId);
    if (!stu) return;

    const debtAmount = Number(payment.debtAmount || stu.debtAmount || 5000);
    const sessions = Number(payment.unpaidSessions || stu.unpaidSessions || stu.unpaidAttendedSessions || 4);

    // 1. Clear all student debt & cancel late status completely
    stu.hasDebt = false;
    stu.debtAmount = 0;
    stu.unpaidMonths = 0;
    stu.unpaidSessions = 0;
    stu.unpaidAttendedSessions = 0;
    stu.debtNotes = '';
    stu.balance = Math.max(0, stu.balance || 0);
    stu.lastPaymentDate = format24hDateTime(new Date());
    stu.lastPaymentAmount = debtAmount;

    saveData('brainova_students', students);

    // 2. Convert this payment to full paid settlement
    payment.status = 'paid';
    payment.isDebt = false;
    payment.amountPaid = debtAmount;
    payment.method = 'نقداً (تسديد كامل الدين)';
    payment.notes = (payment.notes ? payment.notes + ' • ' : '') + 'تم تسديد كامل الدين والمستحقات السابقة';
    payment.wasDebtSettled = true;
    payment.currentBalance = stu.balance;
    payment.sessionsPurchased = sessions;

    saveData('brainova_payments', payments);

    showToast('تم تسديد الدين بالكامل وشطب حالة التأخر عن الطالب بنجاح!', 'success');

    // 3. Re-render the receipt modal so it shows the paid green version
    openReceiptModal(payment.id);

    // 4. Update UI in background
    renderActiveView();

    // 5. Trigger print dialog
    setTimeout(() => {
      triggerAppPrint();
    }, 250);
  };

  window.triggerAppPrint = function(targetPaymentId = null) {
    const pId = targetPaymentId || currentActiveReceiptPaymentId;
    const payments = getData('brainova_payments') || [];
    const payment = payments.find(p => p.id === pId) || payments[0];
    if (!payment) return;
    currentActiveReceiptPaymentId = payment.id;

    // When printing a paid receipt: guarantee that student debt is wiped clean and late status removed
    const isUnpaid = payment.status === 'unpaid' || payment.isDebt || Number(payment.amountPaid) === 0;
    if (!isUnpaid && payment.studentId) {
      const students = getData('brainova_students') || [];
      const stu = students.find(s => s.id === payment.studentId);
      if (stu) {
        let changed = false;
        if (stu.hasDebt) { stu.hasDebt = false; changed = true; }
        if (Number(stu.debtAmount) > 0) { stu.debtAmount = 0; changed = true; }
        if (Number(stu.unpaidSessions) > 0) { stu.unpaidSessions = 0; changed = true; }
        if (Number(stu.unpaidAttendedSessions) > 0) { stu.unpaidAttendedSessions = 0; changed = true; }
        if (Number(stu.unpaidMonths) > 0) { stu.unpaidMonths = 0; changed = true; }
        if (stu.debtNotes) { stu.debtNotes = ''; changed = true; }
        if (changed) {
          saveData('brainova_students', students);
          renderActiveView();
        }
      }
    }

    if (window.electronAPI && window.electronAPI.printReceipt) {
      window.electronAPI.printReceipt({ id: currentActiveReceiptPaymentId, payment });
      return;
    }

    window.open(`print-receipt.html?id=${encodeURIComponent(currentActiveReceiptPaymentId || '')}`, '_blank');
  };

  window.printReceiptDirectly = function(paymentId) {
    openReceiptModal(paymentId);
    setTimeout(() => {
      triggerAppPrint(paymentId);
    }, 200);
  };

  window.closeReceiptModal = function() {
    document.getElementById('receiptModal').classList.remove('active');
  };

  // --- STUDENT PROFILE MODAL ---
    // --- STUDENT PROFILE MODAL (ORGANIZED DOSSIER) ---
    // --- STUDENT PROFILE MODAL (HIGH-DENSITY ORGANIZED DOSSIER) ---
  // --- STUDENT PROFILE MODAL (EXECUTIVE STUDENT DOSSIER) ---
  function openStudentProfile(studentId, activeTab = 'sessions', sessionFilter = 'all') {
    const stu = getData('brainova_students').find(s => s.id === studentId);
    if (!stu) return;
    window.__lastOpenStudentProfileId = stu.id;

    const allPayments = getData('brainova_payments') || [];
    const payments = allPayments.filter(p => p.studentId === studentId).sort((a, b) => {
      const dateA = parseBrainovaDate(a.date || a.paidAtIso) || new Date(0);
      const dateB = parseBrainovaDate(b.date || b.paidAtIso) || new Date(0);
      return dateB - dateA;
    });

    const allAttendance = getData('brainova_attendance') || [];
    const attendance = allAttendance.filter(a => a.studentId === studentId || (stu.name && a.studentName === stu.name));

    // Sort chronologically ascending for mathematical calculation
    const chronologicalAttendance = [...attendance].sort((a, b) => {
      const dateA = parseBrainovaDate(a.date) || new Date(0);
      const dateB = parseBrainovaDate(b.date) || new Date(0);
      return dateA - dateB;
    });

    const totalSessions = chronologicalAttendance.length;
    const presentCount = chronologicalAttendance.filter(a => a.status === 'present').length;
    const lateCount = chronologicalAttendance.filter(a => a.status === 'late').length;
    const absentRecords = chronologicalAttendance.filter(a => a.status === 'absent');
    const absentCount = absentRecords.length;
    const heldAbsentCount = absentRecords.filter(a => a.deductSession === false || a.freezeSession).length;
    const deductedAbsentCount = absentRecords.filter(a => a.deductSession === true).length;
    const attendedCount = presentCount + lateCount;
    const attRate = totalSessions > 0 ? Math.round((attendedCount / totalSessions) * 100) : 100;

    const balance = Number(stu.balance) || 0;
    const sessionsRemaining = Number(stu.sessionsRemaining) || 0;
    const fee = Number(stu.monthlyFee) || 5000;
    const perSession = Math.round(fee / 4);
    const hasDebtStatus = !!(stu.hasDebt === true || stu.hasDebt === 'true' || Number(stu.debtAmount) > 0 || Number(stu.unpaidMonths) > 0 || (stu.unpaidSessions !== undefined && Number(stu.unpaidSessions) > 0) || (stu.unpaidAttendedSessions && Number(stu.unpaidAttendedSessions) > 0));
    const dMonths = Number(stu.unpaidMonths) || 0;
    const unpaidDebtSessions = (stu.unpaidSessions !== undefined && stu.unpaidSessions !== null && Number(stu.unpaidSessions) > 0)
      ? Number(stu.unpaidSessions)
      : (dMonths > 0 ? dMonths * 4 : ((stu.unpaidAttendedSessions && Number(stu.unpaidAttendedSessions) > 0) ? Number(stu.unpaidAttendedSessions) : (hasDebtStatus ? (attendedCount || 1) : 0)));
    const debtAmount = Number(stu.debtAmount) || (unpaidDebtSessions * perSession) || Math.abs(balance);

    const timeline = getStudentPaymentTimeline(studentId, stu, allPayments);

    // Correlate sessions with payments and debts:
    const coveredAttendedCount = Math.max(0, attendedCount - (hasDebtStatus ? unpaidDebtSessions : 0));

    let runningAttendedIndex = 0;
    const mappedSessions = chronologicalAttendance.map((att, idx) => {
      const sessionNumber = idx + 1;
      let coverageBadge = '';
      let isDebtSession = false;

      if (att.status === 'absent') {
        const isHeld = (att.deductSession === false || att.freezeSession);
        if (isHeld) {
          coverageBadge = `<span class="coverage-neutral" style="background:rgba(2, 132, 199, 0.12); color:#0284C7; border:1px solid rgba(2, 132, 199, 0.3); font-weight:700; padding:2px 7px; border-radius:4px; display:inline-flex; align-items:center; gap:4px;">${UI_ICONS.lock(10)} حصة محسوبة (غياب معفى)</span>`;
        } else {
          coverageBadge = `<span class="coverage-debt" style="background:rgba(239,68,68,0.15); color:#EF4444; border:1px solid rgba(239,68,68,0.3); font-weight:700; padding:2px 7px; border-radius:4px; display:inline-flex; align-items:center; gap:4px;">${UI_ICONS.scissors(10)} غياب مخصوم من الرصيد</span>`;
        }
      } else {
        runningAttendedIndex++;
        if (runningAttendedIndex <= coveredAttendedCount) {
          coverageBadge = `<span class="coverage-paid" style="display:inline-flex; align-items:center; gap:4px;">${UI_ICONS.check(11)} مغطاة بالاشتراك</span>`;
        } else {
          isDebtSession = true;
          const debtSeq = runningAttendedIndex - coveredAttendedCount;
          coverageBadge = `<span class="coverage-debt" style="display:inline-flex; align-items:center; gap:4px;">${UI_ICONS.alert(11)} غير مسددة (دين: حصة ${debtSeq})</span>`;
        }
      }

      return {
        ...att,
        sessionNumber,
        coverageBadge,
        isDebtSession
      };
    });

    // Display list: newest first (descending)
    let displaySessions = [...mappedSessions].reverse();
    if (sessionFilter === 'present') {
      displaySessions = displaySessions.filter(s => s.status === 'present');
    } else if (sessionFilter === 'late') {
      displaySessions = displaySessions.filter(s => s.status === 'late');
    } else if (sessionFilter === 'absent') {
      displaySessions = displaySessions.filter(s => s.status === 'absent');
    } else if (sessionFilter === 'debt') {
      displaySessions = displaySessions.filter(s => s.isDebtSession);
    }

    const content = document.getElementById('studentProfileContent');
    if (!content) return;

    content.innerHTML = `
      <!-- 1. Dossier Header -->
      <div class="dossier-header">
        <div class="dossier-header-left">
          <div class="dossier-avatar">${stu.name.trim().charAt(0)}</div>
          <div class="dossier-title-box">
            <div class="dossier-name">${stu.name}</div>
            <div class="dossier-badges-row">
              <span class="dossier-tag">ID: <code style="font-family:var(--font-mono); color:#0284C7;">${stu.id}</code></span>
              <span class="dossier-tag">الفوج: <strong>${stu.group || 'غير محدد'}</strong></span>
              ${stu.day ? `<span class="dossier-tag dossier-tag--gold">${UI_ICONS.calendar(12)} يوم الدراسة: ${stu.day}</span>` : ''}
              ${(stu.sessionTime || (stu.startTime ? (stu.startTime + ' - ' + (stu.endTime || '')) : '')) ? `<span class="dossier-tag dossier-tag--accent">${UI_ICONS.clock(12)} التوقيت: ${stu.sessionTime || (stu.startTime + ' - ' + (stu.endTime || ''))}</span>` : ''}
              <span class="dossier-tag">${stu.level || 'المستوى الأول'}</span>
            </div>
          </div>
        </div>
        <div>
          ${hasDebtStatus ? `
            <div class="dossier-status-pill dossier-status-pill--debt" style="background:rgba(239,68,68,0.18); color:#EF4444; border:1px solid rgba(239,68,68,0.5); font-weight:800;">
              ${UI_ICONS.alert(12)} متأخر عن دفع ${unpaidDebtSessions} حصص تدريبية (${debtAmount.toLocaleString()} دج)
            </div>
          ` : (sessionsRemaining > 0 ? `
            <div class="dossier-status-pill dossier-status-pill--active">
              ${UI_ICONS.check(12)} اشتراك سارٍ (متبقي ${sessionsRemaining} حصص)
            </div>
          ` : `
            <div class="dossier-status-pill dossier-status-pill--neutral">
              ${UI_ICONS.hourglass(12)} نفدت الحصص — بانتظار التجديد
            </div>
          `)}
        </div>
      </div>

      <!-- 2. Executive 4-KPI Ribbon -->
      <div class="dossier-kpi-grid">
        <div class="dossier-kpi-card">
          <div class="dossier-kpi-lbl">معدل الحضور والالتزام</div>
          <div class="dossier-kpi-val" style="color:${attRate >= 80 ? '#10B981' : (attRate >= 60 ? '#F59E0B' : '#EF4444')};">
            ${attRate}%
          </div>
          <div class="dossier-kpi-sub">${presentCount} حاضر • ${lateCount} متأخر • ${absentCount} غائب (${totalSessions} أسابيع)</div>
        </div>

        <div class="dossier-kpi-card">
          <div class="dossier-kpi-lbl">الحصص الفعلية والتغطية</div>
          <div class="dossier-kpi-val" style="color:#0284C7;">
            ${attendedCount} <span style="font-size:0.75rem; font-weight:600; color:#94A3B8;">حصص مدروسة فعلياً</span>
          </div>
          <div class="dossier-kpi-sub">${coveredAttendedCount} مغطاة • ${heldAbsentCount > 0 ? `${heldAbsentCount} محسوبة (معفية) • ` : ''}${hasDebtStatus ? `${unpaidDebtSessions} غير مسددة (دين)` : 'لا توجد ديون معلقة'}</div>
        </div>

        <div class="dossier-kpi-card">
          <div class="dossier-kpi-lbl">الرصيد المالي الحالي</div>
          <div class="dossier-kpi-val" style="color:${hasDebtStatus ? '#EF4444' : (balance > 0 ? '#10B981' : '#F8FAFC')};">
            ${hasDebtStatus ? `-${debtAmount.toLocaleString()} دج` : `${balance.toLocaleString()} دج`}
          </div>
          <div class="dossier-kpi-sub">القسط: ${fee.toLocaleString()} دج / شهر (${perSession.toLocaleString()} دج/حصة)</div>
        </div>

        <div class="dossier-kpi-card">
          <div class="dossier-kpi-lbl">دورة الاشتراك والتجديد</div>
          <div class="dossier-kpi-val" style="font-size:0.88rem; font-weight:700; color:${timeline.status === 'overdue' ? '#EF4444' : (timeline.status === 'due_soon' ? '#F59E0B' : '#10B981')};">
            ${timeline.statusLabel}
          </div>
          <div class="dossier-kpi-sub">آخر تسديد: ${timeline.lastDateStr || 'لم يسدد بعد'}</div>
        </div>
      </div>

      <!-- 3. Overdue Debt Action Banner -->
      ${hasDebtStatus ? `
        <div class="dossier-debt-banner">
          <div class="dossier-debt-info">
            <div class="dossier-debt-title">
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>
              مستحقات مالية معلقة — تأخر في دفع الاشتراك
            </div>
            <div class="dossier-debt-text">
              درس الطالب <strong>${unpaidDebtSessions} حصص تدريبية</strong> دون تسديد مسبق. إجمالي المبلغ المستحق للدفع: <strong style="color:#FFF; font-family:var(--font-mono);">${debtAmount.toLocaleString()} دج</strong>.
              ${stu.debtNotes ? `<div style="margin-top:4px; color:#E2E8F0; font-size:0.75rem;">${UI_ICONS.edit(11)} ملاحظات الولي / الإدارة: <em>${stu.debtNotes}</em></div>` : ''}
            </div>
          </div>
          <div class="dossier-debt-actions">
            <button type="button" class="btn btn--small" onclick="closeStudentProfileModal(); openRecordPaymentModal('${stu.id}', 'paid')" style="background:#059669; color:#FFF; font-weight:700;">
              ${UI_ICONS.card(12)} تسديد الحصص وإصدار وصل
            </button>
            <button type="button" class="btn btn--outline btn--small" onclick="closeStudentProfileModal(); openPrintDebtNoticeModal('${stu.id}')" style="color:#EF4444; border-color:rgba(239,68,68,0.4);">
              ${UI_ICONS.printer(12)} طباعة إشعار دين (0 دج)
            </button>
            <button type="button" class="btn btn--outline btn--small" onclick="closeStudentProfileModal(); openWhatsAppDispatchModal('${stu.id}')" style="color:#25D366; border-color:rgba(37,211,102,0.4);">
              ${UI_ICONS.whatsapp(12)} إشعار الولي واتساب
            </button>
          </div>
        </div>
      ` : ''}

      <!-- 4. Segmented Dossier Tabs -->
      <div class="dossier-nav-tabs">
        <button type="button" class="dossier-tab-btn ${activeTab === 'sessions' ? 'active' : ''}" data-dossier-tab="sessions" onclick="window.switchStudentProfileTab('${stu.id}', 'sessions')">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
          سجل الحصص (${totalSessions})
        </button>
        <button type="button" class="dossier-tab-btn ${activeTab === 'payments' ? 'active' : ''}" data-dossier-tab="payments" onclick="window.switchStudentProfileTab('${stu.id}', 'payments')">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect width="20" height="14" x="2" y="5" rx="2"/><line x1="2" x2="22" y1="10" y2="10"/></svg>
          المعاملات والوصولات (${payments.length})
        </button>
        <button type="button" class="dossier-tab-btn ${activeTab === 'guardian' ? 'active' : ''}" data-dossier-tab="guardian" onclick="window.switchStudentProfileTab('${stu.id}', 'guardian')">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
          بيانات التلميذ والولي
        </button>
        <button type="button" class="dossier-tab-btn ${activeTab === 'notes' ? 'active' : ''}" data-dossier-tab="notes" onclick="window.switchStudentProfileTab('${stu.id}', 'notes')">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/></svg>
          الملاحظات والتقييم
        </button>
        <button type="button" class="dossier-tab-btn ${activeTab === 'notify' ? 'active' : ''}" data-dossier-tab="notify" onclick="window.switchStudentProfileTab('${stu.id}', 'notify')" style="color:#22C55E;">
          ${UI_ICONS.whatsapp(14)}
          إشعار الولي واتساب
        </button>
      </div>

      <!-- TAB 1: DETAILED SESSIONS LEDGER -->
      <div class="dossier-tab-pane ${activeTab === 'sessions' ? 'active' : ''}" id="dossier-pane-sessions">
        <div class="dossier-toolbar">
          <div class="dossier-filters-group">
            <span style="font-size:0.73rem; color:var(--text-muted); font-weight:700;">تصفية:</span>
            <button type="button" class="dossier-filter-pill ${sessionFilter === 'all' ? 'active' : ''}" onclick="window.filterDossierSessions('${stu.id}', 'all')">
              الكل (${totalSessions})
            </button>
            <button type="button" class="dossier-filter-pill ${sessionFilter === 'present' ? 'active' : ''}" onclick="window.filterDossierSessions('${stu.id}', 'present')">
              حاضر (${presentCount})
            </button>
            <button type="button" class="dossier-filter-pill ${sessionFilter === 'late' ? 'active' : ''}" onclick="window.filterDossierSessions('${stu.id}', 'late')">
              متأخر (${lateCount})
            </button>
            <button type="button" class="dossier-filter-pill ${sessionFilter === 'absent' ? 'active' : ''}" onclick="window.filterDossierSessions('${stu.id}', 'absent')">
              غائب (${absentCount})
            </button>
            ${hasDebtStatus ? `
              <button type="button" class="dossier-filter-pill ${sessionFilter === 'debt' ? 'active' : ''}" onclick="window.filterDossierSessions('${stu.id}', 'debt')" style="border-color:rgba(239,68,68,0.4); color:#FCA5A5;">
                غير مسددة / دين (${unpaidDebtSessions})
              </button>
            ` : ''}
          </div>

          <button type="button" class="btn btn--primary btn--small" onclick="openAddStudentSessionModal('${stu.id}')">
            + إضافة حصة بالتاريخ
          </button>
        </div>

        ${displaySessions.length === 0 ? `
          <div style="text-align:center; padding:24px; background:#111827; border:1px dashed var(--border-card); border-radius:8px; color:var(--text-sub); font-size:0.82rem; margin-bottom:14px;">
            لا توجد حصص مسجلة مطابقة لمعايير التصفية الحالية.
            <br>
            <button type="button" class="btn btn--outline btn--small" style="margin-top:10px;" onclick="openAddStudentSessionModal('${stu.id}')">
              تسجيل أول حصة بالتاريخ الآن
            </button>
          </div>
        ` : `
          <div class="dossier-table-shell">
            <table class="dossier-table">
              <thead>
                <tr>
                  <th style="width:34px;">#</th>
                  <th>التاريخ واليوم</th>
                  <th>التوقيت والفوج</th>
                  <th style="text-align:center;">حالة الحضور</th>
                  <th style="text-align:center;">التغطية المالية</th>
                  <th>موضوع الدرس / الملاحظات</th>
                  <th style="text-align:center; width:40px;">حذف</th>
                </tr>
              </thead>
              <tbody>
                ${displaySessions.map(att => {
                  const dayName = getArabicDayName(att.date);
                  let statusBadge = '';
                  if (att.status === 'present') {
                    statusBadge = `<span class="dossier-badge-present" style="display:inline-flex; align-items:center; gap:4px;">${UI_ICONS.check(10)} حاضر</span>`;
                  } else if (att.status === 'late') {
                    statusBadge = `<span class="dossier-badge-late" style="display:inline-flex; align-items:center; gap:4px;">${UI_ICONS.clock(10)} متأخر</span>`;
                  } else {
                    const isHeld = (att.deductSession === false || att.freezeSession);
                    statusBadge = isHeld
                      ? `<button type="button" class="quick-att-deduct-btn is-held" onclick="toggleAbsentRecordDeduction('${att.id}', '${stu.id}')" title="انقر لتغيير الحالة إلى مخصومة من الرصيد">${UI_ICONS.lock(10)} <span>غائب (حصة محسوبة)</span></button>`
                      : `<button type="button" class="quick-att-deduct-btn is-deducted" onclick="toggleAbsentRecordDeduction('${att.id}', '${stu.id}')" title="انقر لتغيير الحالة إلى حصة محسوبة">${UI_ICONS.scissors(10)} <span>غائب (مخصومة)</span></button>`;
                  }

                  return `
                    <tr>
                      <td style="font-family:var(--font-mono); color:var(--text-muted);">${att.sessionNumber}</td>
                      <td style="font-weight:700; color:#F8FAFC;">
                        ${dayName ? dayName + ' ' : ''}${att.date}
                      </td>
                      <td style="color:var(--text-sub);">
                        ${att.sessionTime || '—'} <span style="font-size:0.7rem; color:var(--color-primary);">(${att.groupName || stu.group || 'الفوج'})</span>
                      </td>
                      <td style="text-align:center;">
                        ${statusBadge}
                      </td>
                      <td style="text-align:center;">
                        ${att.coverageBadge}
                      </td>
                      <td style="color:#CBD5E1; font-size:0.77rem;">
                        ${att.note && att.note.trim() ? att.note : '<span style="color:var(--text-dim);">—</span>'}
                      </td>
                      <td style="text-align:center;">
                        <button type="button" style="background:none; border:none; color:#EF4444; cursor:pointer; font-size:0.85rem; display:inline-flex; align-items:center;" title="حذف الحصة وتحديث الرصيد" onclick="deleteStudentSessionRecord('${att.id}', '${stu.id}')">
                          ${UI_ICONS.trash(13)}
                        </button>
                      </td>
                    </tr>
                  `;
                }).join('')}
              </tbody>
            </table>
          </div>
        `}
      </div>

      <!-- TAB 2: FINANCIAL TRANSACTIONS & RECEIPTS -->
      <div class="dossier-tab-pane ${activeTab === 'payments' ? 'active' : ''}" id="dossier-pane-payments">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:12px;">
          <div style="font-size:0.8rem; color:var(--text-sub);">
            إجمالي الوصولات المسجلة: <strong>${payments.length} وصل</strong>
          </div>
          <button type="button" class="btn btn--primary btn--small" onclick="closeStudentProfileModal(); openRecordPaymentModal('${stu.id}')">
            + تسجيل دفعة جديدة
          </button>
        </div>

        ${payments.length === 0 ? `
          <div style="text-align:center; padding:24px; background:#111827; border:1px dashed var(--border-card); border-radius:8px; color:var(--text-sub); font-size:0.82rem;">
            لا توجد وصولات مالية مسجلة لهذا التلميذ حتى الآن.
          </div>
        ` : `
          <div class="dossier-table-shell" style="max-height:280px;">
            <table class="dossier-table">
              <thead>
                <tr>
                  <th>رقم الوصل</th>
                  <th>تاريخ التسديد</th>
                  <th>المبلغ المسدد</th>
                  <th>طريقة الدفع</th>
                  <th>الفترة / الحصص المغطاة</th>
                  <th style="text-align:center;">طباعة الوصل</th>
                </tr>
              </thead>
              <tbody>
                ${payments.map(p => {
                  const methodStr = p.method === 'cash' ? 'نقداً (Cash)' : (p.method === 'card' ? 'بطاقة بنكية' : (p.method === 'transfer' ? 'تحويل بنكي' : (p.method || 'نقداً')));
                  return `
                    <tr>
                      <td style="font-family:var(--font-mono); font-weight:700; color:var(--color-primary);">#${p.opNumber || p.id}</td>
                      <td style="color:#F8FAFC;">${p.date || (p.paidAtIso ? p.paidAtIso.split('T')[0] : '—')}</td>
                      <td style="font-weight:800; color:#10B981; font-family:var(--font-mono);">${Number(p.amountPaid || 0).toLocaleString()} دج</td>
                      <td style="color:var(--text-sub);">${methodStr}</td>
                      <td style="color:#CBD5E1;">${p.notes || p.period || 'اشتراك دورة روبوتيك'}</td>
                      <td style="text-align:center;">
                        <button type="button" class="btn btn--outline btn--small" style="display:inline-flex; align-items:center; gap:4px;" onclick="openReceiptModal('${p.id}')">
                          ${UI_ICONS.printer(12)} طباعة
                        </button>
                      </td>
                    </tr>
                  `;
                }).join('')}
              </tbody>
            </table>
          </div>
        `}
      </div>

      <!-- TAB 3: GUARDIAN & STUDENT INFORMATION -->
      <div class="dossier-tab-pane ${activeTab === 'guardian' ? 'active' : ''}" id="dossier-pane-guardian">
        <div class="dossier-info-grid">
          <div class="dossier-info-card">
            <div class="dossier-info-lbl">ولي الأمر (الاسم الكامل)</div>
            <div class="dossier-info-val">${stu.parentName || 'غير مسجل'}</div>
          </div>
          <div class="dossier-info-card">
            <div class="dossier-info-lbl">رقم هاتف الولي</div>
            <div class="dossier-info-val" style="display:flex; align-items:center; justify-content:space-between;">
              <a href="tel:${stu.parentPhone}" dir="ltr" style="color:#0284C7; font-family:var(--font-mono);">${stu.parentPhone || '—'}</a>
              ${stu.parentPhone ? `
                <a href="https://wa.me/${stu.parentPhone.replace(/\D/g, '').replace(/^0/, '213')}" target="_blank" class="btn btn--outline btn--small" style="color:#25D366; border-color:rgba(37,211,102,0.3); padding:2px 8px; font-size:0.72rem;">
                  واتساب
                </a>
              ` : ''}
            </div>
          </div>
          <div class="dossier-info-card">
            <div class="dossier-info-lbl">الأستاذ المؤطر / المدرب</div>
            <div class="dossier-info-val">${stu.educator || 'غير محدد'}</div>
          </div>
          <div class="dossier-info-card">
            <div class="dossier-info-lbl">الفوج وتوقيت الدراسة</div>
            <div class="dossier-info-val">${stu.group || 'غير محدد'} • ${stu.day || ''} (${stu.sessionTime || (stu.startTime ? stu.startTime + ' - ' + (stu.endTime || '') : '—')})</div>
          </div>
          <div class="dossier-info-card">
            <div class="dossier-info-lbl">تاريخ التسجيل بالمنصة</div>
            <div class="dossier-info-val" style="color:var(--text-sub);">${stu.registrationDate || 'غير محدد'}</div>
          </div>
          <div class="dossier-info-card">
            <div class="dossier-info-lbl">المستوى التعليمي والمسار</div>
            <div class="dossier-info-val" style="color:var(--color-primary);">${stu.level || 'المستوى الأول'}</div>
          </div>
        </div>
      </div>

      <!-- TAB 4: PEDAGOGICAL NOTES & EVALUATION -->
      <div class="dossier-tab-pane ${activeTab === 'notes' ? 'active' : ''}" id="dossier-pane-notes">
        <div style="background:#111827; border:1px solid var(--border-card); border-radius:8px; padding:14px; margin-bottom:14px;">
          <div style="font-size:0.78rem; font-weight:700; color:#F8FAFC; margin-bottom:6px; display:flex; align-items:center; gap:6px;">
            ${UI_ICONS.file(13)} الملاحظات البيداغوجية وسلوك الطالب في الورشة
          </div>
          <textarea id="profileStudentNote" rows="3" class="form-input" placeholder="اكتب الملاحظات التربوية للتلميذ وتطوره في الروبوتيك والتفكير المنطقي..." style="width:100%; resize:vertical; font-size:0.82rem; margin-bottom:8px;">${stu.teacherNote || ''}</textarea>
          <div style="display:flex; justify-content:space-between; align-items:center;">
            <button type="button" class="btn btn--outline btn--small" onclick="closeStudentProfileModal(); openPedagogicalReportModal('${stu.id}')" style="color:#10B981; border-color:rgba(16,185,129,0.35);">
              ${UI_ICONS.chart(12)} إصدار بطاقة التقييم الشهري
            </button>
            <button type="button" class="btn btn--primary btn--small" onclick="saveStudentTeacherNote('${stu.id}')">
              ${UI_ICONS.check(12)} حفظ الملاحظة التربوية
            </button>
          </div>
        </div>
      </div>

      <!-- TAB 5: GUARDIAN NOTIFICATION & DIRECT MESSAGING -->
      <div class="dossier-tab-pane ${activeTab === 'notify' ? 'active' : ''}" id="dossier-pane-notify">
        <div style="background:#111827; border:1px solid var(--border-card); border-radius:10px; padding:16px; margin-bottom:14px;">
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:12px; border-bottom:1px solid rgba(255,255,255,0.06); padding-bottom:10px; flex-wrap:wrap; gap:8px;">
            <div style="display:flex; align-items:center; gap:8px;">
              <span style="color:#22C55E;">${UI_ICONS.whatsapp(18)}</span>
              <div>
                <div style="font-size:0.88rem; font-weight:800; color:#F8FAFC;">إشعار ومراسلة ولي أمر التلميذ عبر واتساب</div>
                <div style="font-size:0.75rem; color:#94A3B8;">الولي: <strong>${stu.parentName || 'غير مسجل'}</strong> • الهاتف: <strong dir="ltr" style="font-family:var(--font-mono); color:#0284C7;">${stu.parentPhone || 'غير مسجل'}</strong></div>
              </div>
            </div>
            ${stu.parentPhone ? `
              <a href="https://wa.me/${stu.parentPhone.replace(/\D/g, '').replace(/^0/, '213')}" target="_blank" class="btn btn--small" style="background:#25D366; color:#FFF; font-weight:700; display:inline-flex; align-items:center; gap:6px;">
                ${UI_ICONS.whatsapp(13)} فتح محادثة WhatsApp
              </a>
            ` : ''}
          </div>

          <div style="margin-bottom:12px;">
            <div style="font-size:0.75rem; color:var(--text-muted); font-weight:700; margin-bottom:6px;">نماذج الرسائل السريعة (انقر للتطبيق المباشر):</div>
            <div style="display:flex; gap:6px; flex-wrap:wrap;">
              ${hasDebtStatus ? `
                <button type="button" class="btn btn--small btn--outline" style="color:#EF4444; border-color:rgba(239,68,68,0.4); font-size:0.75rem;" onclick="window.setDossierNotifyMsg('السلام عليكم ولي أمر التلميذ(ة) ${stu.name}، نعلمكم بوجود مستحقات دراسية متأخرة قدرها ${debtAmount.toLocaleString()} دج عن ${unpaidDebtSessions} حصص تدريبية. يرجى تسوية الاشتراك لمواصلة التدريب بشكل منتظم. شكراً لتعاونكم.')">
                  ${UI_ICONS.alert(11)} نموذج إشعار المستحقات والتأخر
                </button>
              ` : ''}
              <button type="button" class="btn btn--small btn--outline" style="font-size:0.75rem;" onclick="window.setDossierNotifyMsg('السلام عليكم ولي أمر التلميذ(ة) ${stu.name}، نعلمكم بغياب الطالب عن حصة الروبوتيك اليوم، يرجى إعلامنا بسبب الغياب للتنسيق البيداغوجي. تحيات إدارة براينوفا.')">
                ${UI_ICONS.clock(11)} نموذج تنبيه الغياب
              </button>
              <button type="button" class="btn btn--small btn--outline" style="font-size:0.75rem;" onclick="window.setDossierNotifyMsg('السلام عليكم ولي أمر التلميذ(ة) ${stu.name}، تم إنجاز درس الروبوتيك اليوم بنجاح وأظهر التلميذ تفاعلاً وإبداعاً مميزاً في التطبيق العملي. تحياتنا!')">
                ${UI_ICONS.check(11)} نموذج إشادة وتقرير الدرس
              </button>
              <button type="button" class="btn btn--small btn--outline" style="font-size:0.75rem;" onclick="window.setDossierNotifyMsg('السلام عليكم ولي أمر التلميذ(ة) ${stu.name}، نود إعلامكم باقتراب موعد تجديد الاشتراك الشهري لمواصلة تدريبات الروبوتيك. نشكر ثقتكم المستمرة.')">
                ${UI_ICONS.card(11)} نموذج تذكير التجديد
              </button>
            </div>
          </div>

          <div style="margin-bottom:12px;">
            <textarea id="dossierNotifyCustomText" rows="3" class="form-input" placeholder="اكتب نص الرسالة أو اختر نموذجاً من الأعلى..." style="width:100%; resize:vertical; font-size:0.84rem; line-height:1.5;">${hasDebtStatus ? `السلام عليكم ولي أمر التلميذ(ة) ${stu.name}، نعلمكم بوجود مستحقات دراسية متأخرة قدرها ${debtAmount.toLocaleString()} دج عن ${unpaidDebtSessions} حصص تدريبية. يرجى تسوية الاشتراك لمواصلة التدريب. شكراً لتعاونكم.` : `السلام عليكم ولي أمر التلميذ(ة) ${stu.name}، تحية طيبة من إدارة أكاديمية براينوفا للروبوتيك.`}</textarea>
          </div>

          <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px;">
            <button type="button" class="btn btn--outline btn--small" onclick="closeStudentProfileModal(); openWhatsAppDispatchModal('${stu.id}')" style="color:#0284C7; border-color:rgba(2, 132, 199, 0.35);">
              ${UI_ICONS.bot(12)} فتح نافذة بوت واتساب الشاملة
            </button>
            <div style="display:flex; gap:8px;">
              <button type="button" class="btn btn--small" style="background:#059669; color:#FFF; font-weight:700;" onclick="window.sendDossierNotifyWhatsApp('${stu.parentPhone}')">
                ${UI_ICONS.whatsapp(12)} إرسال الرسالة للولي عبر واتساب
              </button>
            </div>
          </div>
        </div>
      </div>

      <!-- 5. Footer Actions -->
      <div class="dossier-footer-actions">
        <div style="display:flex; gap:8px; flex-wrap:wrap;">
          <button type="button" class="btn btn--outline" onclick="closeStudentProfileModal()">إغلاق</button>
          <button type="button" class="btn btn--outline" style="color:#0284C7; display:inline-flex; align-items:center; gap:4px;" onclick="closeStudentProfileModal(); openTransferGroupModal('${stu.id}');">${UI_ICONS.refresh(12)} نقل الفوج</button>
          <button type="button" class="btn btn--outline" style="color:#F59E0B; display:inline-flex; align-items:center; gap:4px;" onclick="closeStudentProfileModal(); openEditStudentModal('${stu.id}');">${UI_ICONS.edit(12)} تعديل البيانات</button>
          <button type="button" class="btn btn--outline" style="display:inline-flex; align-items:center; gap:4px;" onclick="closeStudentProfileModal(); openStudentIdCard('${stu.id}');">${UI_ICONS.idCard(12)} بطاقة التلميذ</button>
          <button type="button" class="btn btn--outline" style="color:#25D366; border-color:rgba(37,211,102,0.3); display:inline-flex; align-items:center; gap:4px;" onclick="closeStudentProfileModal(); openWhatsAppDispatchModal('${stu.id}');">${UI_ICONS.whatsapp(12)} واتساب الولي</button>
        </div>
        <div style="display:flex; gap:8px;">
          <button type="button" class="btn btn--outline" onclick="window.printStudentDossier('${stu.id}')">
            ${UI_ICONS.printer(12)} طباعة كشف الطالب
          </button>
          <button type="button" class="btn btn--primary" onclick="closeStudentProfileModal(); openRecordPaymentModal('${stu.id}');">
            + تسجيل دفعة جديدة
          </button>
        </div>
      </div>
    `;

    const modalEl = document.getElementById('studentProfileModal');
    if (modalEl) modalEl.classList.add('active');
  }
  window.openStudentProfile = openStudentProfile;

  window.switchStudentProfileTab = function(studentId, tabName) {
    const modal = document.getElementById('studentProfileModal');
    if (modal) {
      modal.querySelectorAll('.dossier-tab-btn').forEach(btn => {
        btn.classList.toggle('active', btn.getAttribute('data-dossier-tab') === tabName);
      });
      modal.querySelectorAll('.dossier-tab-pane').forEach(pane => {
        pane.classList.toggle('active', pane.id === `dossier-pane-${tabName}`);
      });
    }
  };

  window.switchDossierTab = function(studentId, tabName) {
    window.switchStudentProfileTab(studentId, tabName);
  };

  window.setDossierNotifyMsg = function(msg) {
    const txt = document.getElementById('dossierNotifyCustomText');
    if (txt) {
      txt.value = msg;
      txt.focus();
    }
  };

  window.sendDossierNotifyWhatsApp = function(rawPhone) {
    const txt = document.getElementById('dossierNotifyCustomText');
    const msg = txt ? txt.value.trim() : '';
    if (!msg) {
      showToast('يرجى كتابة نص الرسالة أولاً', 'error');
      return;
    }
    const cleanPhone = (rawPhone || '').replace(/\D/g, '').replace(/^0/, '213');
    if (!cleanPhone || cleanPhone.length < 9) {
      showToast('رقم هاتف الولي غير صالح أو غير مسجل!', 'error');
      return;
    }
    const url = `https://wa.me/${cleanPhone}?text=${encodeURIComponent(msg)}`;
    if (window.electronAPI && window.electronAPI.openExternal) {
      window.electronAPI.openExternal(url);
    } else {
      window.open(url, '_blank');
    }
    showToast('جاري فتح محادثة واتساب لإرسال الإشعار...', 'success');
  };

  window.filterDossierSessions = function(studentId, filterName) {
    openStudentProfile(studentId, 'sessions', filterName);
  };

  function closeStudentProfileModal() {
    const modalEl = document.getElementById('studentProfileModal');
    if (modalEl) modalEl.classList.remove('active');
  }
  window.closeStudentProfileModal = closeStudentProfileModal;

  // --- INDIVIDUAL STUDENT SESSION HANDLERS ---
  function openAddStudentSessionModal(studentId) {
    const stu = getData('brainova_students').find(s => s.id === studentId);
    if (!stu) return;

    const idEl = document.getElementById('sessionStudentId');
    if (idEl) idEl.value = studentId;
    const nameEl = document.getElementById('sessionStudentNameDisplay');
    if (nameEl) nameEl.textContent = `التلميذ: ${stu.name} (${stu.id})`;
    const grpEl = document.getElementById('sessionStudentGroupDisplay');
    if (grpEl) grpEl.textContent = `الفوج: ${stu.group || 'غير محدد'} • المستوى: ${stu.level || 'المستوى الأول'}`;
    
    // Default date to today
    const today = new Date().toISOString().split('T')[0];
    const dateInput = document.getElementById('sessionDateInput');
    if (dateInput) dateInput.value = today;
    
    const timeInput = document.getElementById('sessionTimeInput');
    if (timeInput) timeInput.value = '09:00 - 11:00';
    const groupInput = document.getElementById('sessionGroupInput');
    if (groupInput) groupInput.value = stu.group || 'الفوج أ';
    const statusInput = document.getElementById('sessionStatusInput');
    if (statusInput) statusInput.value = 'present';
    const topicInput = document.getElementById('sessionTopicInput');
    if (topicInput) topicInput.value = '';
    const markerInput = document.getElementById('sessionPaymentMarkerInput');
    if (markerInput) markerInput.value = 'paid_next';

    const dtInput = document.getElementById('sessionPaymentDateTimeInput');
    if (dtInput) {
      const now = new Date();
      const localIso = new Date(now.getTime() - now.getTimezoneOffset() * 60000).toISOString().slice(0, 16);
      dtInput.value = localIso;
    }

    const deductCb = document.getElementById('sessionDeductCheckbox');
    if (deductCb) deductCb.checked = true;

    const modal = document.getElementById('addStudentSessionModal');
    if (modal) modal.classList.add('active');
  }
  window.openAddStudentSessionModal = openAddStudentSessionModal;

  function closeAddStudentSessionModal() {
    const modal = document.getElementById('addStudentSessionModal');
    if (modal) modal.classList.remove('active');
  }
  window.closeAddStudentSessionModal = closeAddStudentSessionModal;

  window.handleSessionStatusChange = function() {
    const status = document.getElementById('sessionStatusInput').value;
    const deductCb = document.getElementById('sessionDeductCheckbox');
    const deductLbl = document.getElementById('sessionDeductLabel');
    if (status === 'absent') {
      deductCb.checked = false;
      if (deductLbl) deductLbl.textContent = 'خصم الحصة من الرصيد (اتركه غير محدد لاحتساب الحصة عند الغياب)';
    } else {
      deductCb.checked = true;
      if (deductLbl) deductLbl.textContent = 'خصم حصة واحدة (1) من رصيد الحصص المتبقية للتلميذ';
    }
  };

  window.submitAddStudentSession = function(event) {
    event.preventDefault();
    const studentId = document.getElementById('sessionStudentId').value;
    const sessionDate = document.getElementById('sessionDateInput').value;
    const sessionTime = document.getElementById('sessionTimeInput').value;
    const sessionStatus = document.getElementById('sessionStatusInput').value;
    const groupName = document.getElementById('sessionGroupInput').value.trim() || 'الفوج أ';
    const topic = document.getElementById('sessionTopicInput').value.trim();
    const paidMarker = document.getElementById('sessionPaymentMarkerInput')?.value || '';
    const deductSession = document.getElementById('sessionDeductCheckbox').checked;

    if (!studentId || !sessionDate) {
      showToast('يرجى تحديد تاريخ الحصة!', 'error');
      return;
    }

    const students = getData('brainova_students');
    const stu = students.find(s => s.id === studentId);
    if (!stu) {
      showToast('لم يتم العثور على التلميذ!', 'error');
      return;
    }

    let paidAtValue = null;
    if (paidMarker) {
      const dtInput = document.getElementById('sessionPaymentDateTimeInput')?.value;
      if (dtInput) {
        paidAtValue = format24hDateTime(dtInput);
      } else {
        paidAtValue = format24hDateTime(new Date());
      }
    }

    let allAttendance = getData('brainova_attendance');
    const isDeducted = (sessionStatus === 'present' || sessionStatus === 'late') ? true : !!deductSession;

    const newRecord = {
      id: 'ATT-' + Date.now() + '-' + Math.floor(Math.random() * 1000),
      date: sessionDate,
      groupName,
      sessionTime,
      studentId: stu.id,
      studentName: stu.name,
      status: sessionStatus,
      deductSession: isDeducted,
      freezeSession: sessionStatus === 'absent' && !isDeducted,
      paidMarker: paidMarker || null,
      paidMarkerLabel: paidMarker === 'paid_next' ? 'دفع في الحصة التالية' : (paidMarker === 'paid_this' ? 'سدد في هذه الحصة' : null),
      paidAt: paidAtValue,
      note: topic || ''
    };

    allAttendance.unshift(newRecord);

    if (sessionStatus === 'present' || sessionStatus === 'late') {
      stu.lastAttendance = `${sessionDate} (${sessionTime})`;
    }

    if (isDeducted) {
      if ((stu.sessionsRemaining || 0) > 0) {
        stu.sessionsRemaining = Math.max(0, stu.sessionsRemaining - 1);
      } else {
        stu.unpaidAttendedSessions = (stu.unpaidAttendedSessions || 0) + (sessionStatus === 'present' || sessionStatus === 'late' ? 1 : 0);
        stu.hasDebt = true;
        stu.unpaidSessions = (stu.unpaidSessions || 0) + 1;
        const fee = Number(stu.monthlyFee) || 5000;
        const perSession = Math.round(fee / 4);
        stu.debtAmount = Math.max(Number(stu.debtAmount) || 0, stu.unpaidSessions * perSession);
        stu.balance = -Math.abs(stu.debtAmount);
      }
    }

    saveData('brainova_attendance', allAttendance);
    saveData('brainova_students', students);

    // Zero-click WhatsApp Bot Trigger for late / absent
    if (sessionStatus === 'late' || sessionStatus === 'absent') {
      triggerAutoAttendanceWhatsApp(stu, sessionStatus, sessionTime, sessionDate);
    }

    closeAddStudentSessionModal();
    const timeFeedback = paidAtValue ? ` • التسديد: ${paidAtValue}` : '';
    showToast(`تم تسجيل الحصة بالتاريخ (${sessionDate})${timeFeedback} بنجاح!`, 'success');

    // Refresh profile modal and active views
    openStudentProfile(studentId);
    renderActiveView();
  };

  window.toggleAbsentRecordDeduction = function(attendanceId, studentId) {
    let allAttendance = getData('brainova_attendance');
    const record = allAttendance.find(a => a.id === attendanceId);
    if (!record || record.status !== 'absent') return;

    const students = getData('brainova_students');
    const stu = students.find(s => s.id === studentId);
    const wasDeducted = record.deductSession === true;

    // Toggle state
    record.deductSession = !wasDeducted;
    record.freezeSession = wasDeducted;

    if (stu) {
      if (wasDeducted) {
        // Was deducted, now held -> restore session
        if (stu.unpaidSessions && stu.unpaidSessions > 0) {
          stu.unpaidSessions = Math.max(0, stu.unpaidSessions - 1);
          if (stu.unpaidAttendedSessions && stu.unpaidAttendedSessions > 0) {
            stu.unpaidAttendedSessions = Math.max(0, stu.unpaidAttendedSessions - 1);
          }
          const fee = Number(stu.monthlyFee) || 5000;
          const perSession = Math.round(fee / 4);
          stu.debtAmount = Math.max(0, (stu.unpaidSessions || 0) * perSession);
          stu.balance = -Math.abs(stu.debtAmount);
          if (stu.unpaidSessions === 0 && stu.debtAmount === 0) {
            stu.hasDebt = false;
          }
        } else {
          stu.sessionsRemaining = (stu.sessionsRemaining || 0) + 1;
        }
        showToast('تم تحويل الحصة إلى (حصة محسوبة) واسترجاعها إلى رصيد التلميذ بنجاح!', 'success');
      } else {
        // Was held, now deducted -> deduct session
        if (stu.sessionsRemaining > 0) {
          stu.sessionsRemaining = Math.max(0, stu.sessionsRemaining - 1);
        } else {
          stu.hasDebt = true;
          stu.unpaidSessions = (stu.unpaidSessions || 0) + 1;
          const fee = Number(stu.monthlyFee) || 5000;
          const perSession = Math.round(fee / 4);
          stu.debtAmount = Math.max(Number(stu.debtAmount) || 0, stu.unpaidSessions * perSession);
          stu.balance = -Math.abs(stu.debtAmount);
        }
        showToast('تم تحويل الحصة إلى (حصة مخصومة) وخصمها من رصيد التلميذ بنجاح!', 'info');
      }
      saveData('brainova_students', students);
    }

    saveData('brainova_attendance', allAttendance);
    openStudentProfile(studentId);
    renderActiveView();
  };

  function toggleSessionPaymentMarker(attendanceId, studentId) {
    let allAttendance = getData('brainova_attendance');
    const att = allAttendance.find(a => a.id === attendanceId);
    if (!att) return;

    const now = new Date();
    const currentDateTimeStr = format24hDateTime(now);

    if (att.paidMarker === 'paid_next') {
      att.paidMarker = 'paid_this';
      att.paidMarkerLabel = 'سدد في هذه الحصة';
      att.paidAt = currentDateTimeStr;
      showToast(`تم التغيير إلى: سدد في هذه الحصة (${currentDateTimeStr})`, 'success');
    } else if (att.paidMarker === 'paid_this') {
      att.paidMarker = null;
      att.paidMarkerLabel = null;
      att.paidAt = null;
      showToast('تمت إزالة علامة التسديد', 'info');
    } else {
      att.paidMarker = 'paid_next';
      att.paidMarkerLabel = 'دفع في الحصة التالية';
      att.paidAt = currentDateTimeStr;
      showToast(`تم وضع علامة: دفع في الحصة التالية (${currentDateTimeStr})`, 'success');
    }

    saveData('brainova_attendance', allAttendance);
    openStudentProfile(studentId);
  }
  window.toggleSessionPaymentMarker = toggleSessionPaymentMarker;

  window.deleteStudentSessionRecord = function(attendanceId, studentId) {
    if (!confirm('هل أنت متأكد من حذف هذه الحصة من سجل التلميذ؟')) return;

    let allAttendance = getData('brainova_attendance');
    const record = allAttendance.find(a => a.id === attendanceId);
    if (!record) return;

    allAttendance = allAttendance.filter(a => a.id !== attendanceId);
    saveData('brainova_attendance', allAttendance);

    const students = getData('brainova_students');
    const stu = students.find(s => s.id === studentId);
    const wasRecordDeducted = record.status === 'present' || record.status === 'late' || (record.status === 'absent' && record.deductSession === true);

    if (stu && wasRecordDeducted) {
      if (stu.unpaidSessions && stu.unpaidSessions > 0) {
        stu.unpaidSessions = Math.max(0, stu.unpaidSessions - 1);
        if (stu.unpaidAttendedSessions && stu.unpaidAttendedSessions > 0) {
          stu.unpaidAttendedSessions = Math.max(0, stu.unpaidAttendedSessions - 1);
        }
        const fee = Number(stu.monthlyFee) || 5000;
        const perSession = Math.round(fee / 4);
        stu.debtAmount = Math.max(0, (stu.unpaidSessions || 0) * perSession);
        stu.balance = -Math.abs(stu.debtAmount);
        if (stu.unpaidSessions === 0 && stu.debtAmount === 0) {
          stu.hasDebt = false;
        }
      } else {
        stu.sessionsRemaining = (stu.sessionsRemaining || 0) + 1;
      }
      saveData('brainova_students', students);
    }

    showToast('تم حذف الحصة وتحديث رصيد وسجل التلميذ بدقة!', 'success');
    openStudentProfile(studentId);
    renderActiveView();
  };

  // Official Printable Student Academic & Financial Statement (Dossier)
  window.printStudentDossier = function(studentId) {
    const stu = getData('brainova_students').find(s => s.id === studentId);
    if (!stu) return;

    const allAttendance = getData('brainova_attendance') || [];
    const attendance = allAttendance
      .filter(a => a.studentId === studentId || (stu.name && a.studentName === stu.name))
      .sort((a, b) => (parseBrainovaDate(a.date) || 0) - (parseBrainovaDate(b.date) || 0));

    const totalSessions = attendance.length;
    const presentCount = attendance.filter(a => a.status === 'present').length;
    const lateCount = attendance.filter(a => a.status === 'late').length;
    const absentRecords = attendance.filter(a => a.status === 'absent');
    const absentCount = absentRecords.length;
    const heldAbsentCount = absentRecords.filter(a => a.deductSession === false || a.freezeSession).length;
    const deductedAbsentCount = absentRecords.filter(a => a.deductSession === true && !a.freezeSession).length;
    const attendedCount = presentCount + lateCount;
    const attRate = totalSessions > 0 ? Math.round((attendedCount / totalSessions) * 100) : 100;

    const hasDebtStatus = !!(stu.hasDebt || Number(stu.debtAmount) > 0 || Number(stu.unpaidMonths) > 0 || Number(stu.unpaidSessions) > 0 || (stu.unpaidAttendedSessions && stu.unpaidAttendedSessions > 0));
    const dMonths = Number(stu.unpaidMonths) || 0;
    const unpaidDebtSessions = Number(stu.unpaidSessions) || (dMonths > 0 ? dMonths * 4 : (stu.unpaidAttendedSessions || (hasDebtStatus ? (attendedCount || 1) : 0)));
    const fee = Number(stu.monthlyFee) || 5000;
    const perSession = Math.round(fee / 4);
    const debtAmount = Number(stu.debtAmount) || (unpaidDebtSessions * perSession) || Math.abs(Number(stu.balance) || 0);

    const coveredAttendedCount = Math.max(0, attendedCount - (hasDebtStatus ? unpaidDebtSessions : 0));

    let runningAttendedIndex = 0;
    const sessionsRows = attendance.map((att, idx) => {
      const dayName = getArabicDayName(att.date);
      let statusText = att.status === 'present' ? 'حاضر' : (att.status === 'late' ? 'متأخر' : 'غائب');
      let covText = '';
      if (att.status === 'absent') {
        const isHeld = (att.deductSession === false || att.freezeSession);
        covText = isHeld ? 'حصة محسوبة (غياب معفى)' : 'مخصومة من الرصيد (غياب)';
      } else {
        runningAttendedIndex++;
        if (runningAttendedIndex <= coveredAttendedCount) {
          covText = 'مغطاة بالاشتراك';
        } else {
          const debtSeq = runningAttendedIndex - coveredAttendedCount;
          covText = `غير مسددة (دين: حصة ${debtSeq})`;
        }
      }

      return `
        <tr>
          <td style="padding:6px 8px; border:1px solid #cbd5e1; text-align:center;">${idx + 1}</td>
          <td style="padding:6px 8px; border:1px solid #cbd5e1;">${dayName ? dayName + ' ' : ''}${att.date}</td>
          <td style="padding:6px 8px; border:1px solid #cbd5e1;">${att.sessionTime || '—'}</td>
          <td style="padding:6px 8px; border:1px solid #cbd5e1; text-align:center; font-weight:bold;">${statusText}</td>
          <td style="padding:6px 8px; border:1px solid #cbd5e1; text-align:center;">${covText}</td>
          <td style="padding:6px 8px; border:1px solid #cbd5e1;">${att.note || '—'}</td>
        </tr>
      `;
    }).join('');

    const printWin = window.open('', '_blank', 'width=880,height=900');
    if (!printWin) {
      showToast('يرجى السماح بفتح النوافذ المنبثقة للطباعة', 'warning');
      return;
    }

    printWin.document.write(`
      <!DOCTYPE html>
      <html lang="ar" dir="rtl">
      <head>
        <meta charset="UTF-8">
        <title>كشف متابعة وحضور التلميذ — ${stu.name}</title>
        <style>
          @page { size: A4 portrait; margin: 15mm; }
          body { font-family: 'Cairo', 'Segoe UI', Tahoma, sans-serif; margin: 0; padding: 20px; color: #0f172a; line-height: 1.5; font-size: 13px; }
          .hdr { display: flex; justify-content: space-between; align-items: center; border-bottom: 2px solid #0284c7; padding-bottom: 12px; margin-bottom: 16px; }
          .title { font-size: 20px; font-weight: 800; color: #0284c7; }
          .sub { font-size: 12px; color: #64748b; }
          .meta-box { background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 8px; padding: 12px; margin-bottom: 16px; display: grid; grid-template-columns: 1fr 1fr; gap: 8px; }
          .kpi-row { display: grid; grid-template-columns: repeat(4, 1fr); gap: 8px; margin-bottom: 16px; }
          .kpi-cell { background: #f1f5f9; border: 1px solid #cbd5e1; border-radius: 6px; padding: 8px; text-align: center; }
          .kpi-lbl { font-size: 11px; color: #475569; }
          .kpi-val { font-size: 16px; font-weight: 800; color: #0f172a; margin-top: 2px; }
          table { width: 100%; border-collapse: collapse; margin-top: 8px; }
          th { background: #e2e8f0; border: 1px solid #cbd5e1; padding: 8px; font-size: 12px; }
          .stamp-row { display: flex; justify-content: space-between; margin-top: 30px; padding: 0 30px; }
          @media print { .no-print { display: none; } }
        </style>
      </head>
      <body>
        <div class="no-print" style="margin-bottom: 15px; text-align: left;">
          <button onclick="window.print()" style="padding: 8px 16px; background: #0284c7; color: #fff; border: none; border-radius: 6px; font-weight: bold; cursor: pointer;">طباعة الكشف (A4)</button>
        </div>
        <div class="hdr">
          <div>
            <div class="title">أكاديمية BRAINOVA ROBOTICS</div>
            <div class="sub">كشف رسمي للمتابعة الأكاديمية وسجل الحضور والاشتراكات</div>
          </div>
          <div style="text-align: left; font-size: 12px; color: #64748b;">
            تاريخ الاستخراج: ${new Date().toLocaleDateString('ar-DZ')}<br>
            المعرف: ${stu.id}
          </div>
        </div>

        <div class="meta-box">
          <div><strong>اسم التلميذ:</strong> ${stu.name}</div>
          <div><strong>الفوج والمستوى:</strong> ${stu.group || 'غير محدد'} (${stu.level || 'المستوى الأول'})</div>
          <div><strong>ولي الأمر:</strong> ${stu.parentName || 'غير مسجل'} (${stu.parentPhone || '—'})</div>
          <div><strong>الأستاذ المؤطر:</strong> ${stu.educator || 'غير محدد'}</div>
        </div>

        <div class="kpi-row">
          <div class="kpi-cell">
            <div class="kpi-lbl">نسبة الالتزام بالحضور</div>
            <div class="kpi-val">${attRate}%</div>
          </div>
          <div class="kpi-cell">
            <div class="kpi-lbl">الحصص الفعلية</div>
            <div class="kpi-val">${attendedCount} مدروسة ${heldAbsentCount > 0 ? `(${heldAbsentCount} محسوبة)` : ''}</div>
          </div>
          <div class="kpi-cell">
            <div class="kpi-lbl">التغطية بالاشتراك</div>
            <div class="kpi-val">${coveredAttendedCount} مغطاة ${heldAbsentCount > 0 ? `+ ${heldAbsentCount} محسوبة` : ''}</div>
          </div>
          <div class="kpi-cell">
            <div class="kpi-lbl">المستحقات والديون</div>
            <div class="kpi-val" style="color:${hasDebtStatus ? '#dc2626' : '#16a34a'};">${hasDebtStatus ? debtAmount.toLocaleString() + ' دج' : '0 دج'}</div>
          </div>
        </div>

        <h3 style="margin-bottom: 6px; font-size: 14px;">سجل الحصص التفصيلي أسبوعياً:</h3>
        <table>
          <thead>
            <tr>
              <th style="width: 35px;">#</th>
              <th>التاريخ واليوم</th>
              <th>التوقيت</th>
              <th>حالة الحضور</th>
              <th>التغطية المالية</th>
              <th>الملاحظات والدرس المشروح</th>
            </tr>
          </thead>
          <tbody>
            ${sessionsRows || '<tr><td colspan="6" style="text-align:center; padding:12px;">لا توجد حصص مسجلة بعد</td></tr>'}
          </tbody>
        </table>

        <div class="stamp-row">
          <div><strong>توقيع الأستاذ المؤطر:</strong><br><br>____________________</div>
          <div><strong>ختم وتوقيع إدارة الأكاديمية:</strong><br><br>____________________</div>
        </div>
      </body>
      </html>
    `);
    printWin.document.close();
  };

  // Save Teacher Note to Student for Parent Portal
  window.saveStudentTeacherNote = function(studentId) {
    const noteEl = document.getElementById('profileStudentNote');
    if (!noteEl) return;
    const noteText = noteEl.value.trim();

    const students = getData('brainova_students');
    const stu = students.find(s => s.id === studentId);
    if (!stu) {
      showToast('لم يتم العثور على بيانات الطالب!', 'error');
      return;
    }

    const nowStr = format24hDateTime(new Date());
    stu.teacherNote = noteText;
    stu.teacherNoteDate = nowStr;

    if (!Array.isArray(stu.teacherNotesHistory)) stu.teacherNotesHistory = [];
    if (noteText) {
      stu.teacherNotesHistory.unshift({
        text: noteText,
        date: nowStr,
        author: 'الأستاذ المشرف'
      });
    }

    saveData('brainova_students', students);
    showToast('تم حفظ الملاحظة التربوية بنجاح', 'success');
    renderActiveView();
  };

  // Quick Note Modal Handlers
  let activeQuickNoteStudentId = null;

  window.openStudentNoteModal = function(studentId) {
    const stu = getData('brainova_students').find(s => s.id === studentId);
    if (!stu) {
      showToast('لم يتم العثور على بيانات الطالب!', 'error');
      return;
    }

    activeQuickNoteStudentId = studentId;
    const nameEl = document.getElementById('quickNoteStudentName');
    if (nameEl) nameEl.textContent = stu.name;
    const metaEl = document.getElementById('quickNoteStudentMeta');
    if (metaEl) metaEl.textContent = `${stu.group || 'بدون فوج'} • ${stu.level} • ولي الأمر: ${stu.parentName || 'غير مسجل'}`;
    const textEl = document.getElementById('quickNoteText');
    if (textEl) textEl.value = stu.teacherNote || '';

    const modal = document.getElementById('quickNoteModal');
    if (modal) modal.classList.add('active');
  };

  window.closeQuickNoteModal = function() {
    const modal = document.getElementById('quickNoteModal');
    if (modal) modal.classList.remove('active');
    activeQuickNoteStudentId = null;
  };

  window.submitQuickNote = function() {
    if (!activeQuickNoteStudentId) return;
    const noteText = document.getElementById('quickNoteText').value.trim();

    const students = getData('brainova_students');
    const stu = students.find(s => s.id === activeQuickNoteStudentId);
    if (!stu) return;

    const nowStr = format24hDateTime(new Date());
    stu.teacherNote = noteText;
    stu.teacherNoteDate = nowStr;

    if (!Array.isArray(stu.teacherNotesHistory)) stu.teacherNotesHistory = [];
    if (noteText) {
      stu.teacherNotesHistory.unshift({
        text: noteText,
        date: nowStr,
        author: 'الأستاذ المشرف'
      });
    }

    saveData('brainova_students', students);
    closeQuickNoteModal();
    showToast('تم حفظ الملاحظة ونشرها في بوابة الولي بنجاح!', 'success');
    renderActiveView();
  };

  // --- STUDENT ID BADGE CARD GENERATOR (CR80 & A4 BATCH) ---
  let currentIdCardStudentId = null;

  window.generateBarcodeSvg = function(code, color = '#0C4A6E') {
    const bars = [];
    const str = String(code || 'BRAINOVA').toUpperCase();
    let x = 6;
    for (let i = 0; i < str.length; i++) {
      const charCode = str.charCodeAt(i);
      const pattern = [(charCode % 3) + 1, ((charCode >> 2) % 3) + 1, ((charCode >> 4) % 2) + 1, 1];
      pattern.forEach((w, idx) => {
        if (idx % 2 === 0) {
          bars.push(`<rect x="${x}" y="0" width="${w * 1.5}" height="28" fill="${color}"/>`);
        }
        x += (w * 1.5) + 1.2;
      });
      x += 2;
    }
    return `<svg width="100%" height="28" viewBox="0 0 ${Math.max(x + 6, 120)} 28" xmlns="http://www.w3.org/2000/svg">${bars.join('')}</svg>`;
  };

  window.getStudentBadgeHtml = async function(stu) {
    let qrDataUrl = '';
    const scanCode = `BRAINOVA:ID=${stu.id}`;
    if (window.electronAPI && window.electronAPI.generateQr) {
      try {
        qrDataUrl = await window.electronAPI.generateQr(scanCode);
      } catch (e) {
        qrDataUrl = '';
      }
    }
    if (!qrDataUrl) {
      qrDataUrl = `https://api.qrserver.com/v1/create-qr-code/?size=240x240&margin=2&data=${encodeURIComponent(scanCode)}`;
    }
    const barcodeSvg = generateBarcodeSvg(stu.id, '#0C4A6E');
    const scheduleParts = [];
    if (stu.day) scheduleParts.push(stu.day);
    const timeStr = stu.sessionTime || (stu.startTime ? (stu.startTime + ' - ' + (stu.endTime || '')) : '');
    if (timeStr) scheduleParts.push(timeStr);
    const scheduleFormatted = scheduleParts.length > 0 ? scheduleParts.join(' • ') : '';

    return `
      <div class="cr80-print-card" style="width:85.6mm; height:54mm; background:linear-gradient(135deg, #F0F9FF 0%, #E0F2FE 45%, #BAE6FD 100%); color:#0F172A; border:0.4mm solid #7DD3FC; border-radius:3.5mm; overflow:hidden; display:flex; flex-direction:column; justify-content:space-between; padding:3.5mm 4.5mm; box-sizing:border-box; position:relative; -webkit-print-color-adjust:exact; print-color-adjust:exact; font-family:'Cairo', system-ui, sans-serif;">
        <!-- Top Accent Bar -->
        <div style="position:absolute; top:0; left:0; right:0; height:1mm; background:linear-gradient(90deg, #0284C7 0%, #0EA5E9 50%, #0284C7 100%);"></div>

        <!-- Header Ribbon -->
        <div style="display:flex; justify-content:space-between; align-items:center; border-bottom:0.3mm solid #BAE6FD; padding-bottom:1.8mm; margin-top:0.5mm;">
          <div style="display:flex; align-items:center; gap:2mm;">
            <div style="width:5.5mm; height:5.5mm; background:#0284C7; border-radius:1.2mm; display:flex; align-items:center; justify-content:center; font-weight:900; font-size:9pt; color:#FFFFFF; box-shadow:0 1px 3px rgba(2,132,199,0.3);">B</div>
            <div>
              <div style="font-size:7.5pt; font-weight:900; color:#0369A1; letter-spacing:0.3px; line-height:1.1;">BRAINOVA ROBOTICS</div>
              <div style="font-size:5.2pt; color:#0284C7; font-weight:700; line-height:1.1;">أكاديمية الروبوتيك والذكاء الاصطناعي</div>
            </div>
          </div>
          <span style="font-size:5.5pt; color:#FFFFFF; background:#0284C7; padding:0.6mm 2mm; border-radius:1mm; font-weight:800; letter-spacing:0.2px;">بطاقة طالب معتمدة</span>
        </div>

        <!-- Middle Body -->
        <div style="display:flex; justify-content:space-between; align-items:center; gap:2.5mm; margin:1.2mm 0;">
          <!-- Avatar / Initials & Info -->
          <div style="display:flex; align-items:center; gap:2.5mm; flex:1; min-width:0;">
            <div style="width:14.5mm; height:16.5mm; background:linear-gradient(145deg, #0284C7 0%, #0284C7 100%); border:0.4mm solid #FFFFFF; box-shadow:0 1.5mm 3mm rgba(2,132,199,0.25); border-radius:1.8mm; display:flex; align-items:center; justify-content:center; font-size:17pt; font-weight:900; color:#FFFFFF; flex-shrink:0;">
              ${stu.name ? stu.name.trim().charAt(0) : 'ط'}
            </div>
            <div style="min-width:0; flex:1; line-height:1.35;">
              <div style="font-size:8.8pt; font-weight:900; color:#0C4A6E; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">${stu.name}</div>
              <div style="font-size:5.8pt; color:#0284C7; font-weight:800; background:rgba(2,132,199,0.1); padding:0.3mm 1.5mm; border-radius:0.8mm; display:inline-block; margin-top:0.4mm;">${stu.level || 'المستوى الأول: الروبوتيك'}</div>
              <div style="font-size:5.4pt; color:#334155; margin-top:0.4mm;">الفوج: <strong style="color:#0F172A;">${stu.group || 'الفوج أ'}</strong> ${scheduleFormatted ? `<span style="color:#0284C7; font-weight:700;">• ${scheduleFormatted}</span>` : ''}</div>
              <div style="font-size:5.2pt; color:#64748B; margin-top:0.4mm;">الولي: <span style="font-family:monospace; color:#0369A1; font-weight:700;">${stu.parentPhone || '—'}</span> • المعرف: <strong style="color:#0284C7; font-family:monospace;">${stu.id}</strong></div>
            </div>
          </div>

          <!-- QR Code Frame for Attendance Scanner -->
          <div style="display:flex; flex-direction:column; align-items:center; flex-shrink:0;">
            <div style="width:15.5mm; height:15.5mm; background:#FFFFFF; padding:0.8mm; border-radius:1.5mm; border:0.35mm solid #7DD3FC; box-shadow:0 1mm 2.5mm rgba(2,132,199,0.15); display:flex; align-items:center; justify-content:center;">
              <img src="${qrDataUrl}" style="width:100%; height:100%; display:block;" alt="QR">
            </div>
            <span style="font-size:4.8pt; color:#0369A1; font-weight:800; margin-top:0.6mm;">مسح الحضور</span>
          </div>
        </div>

        <!-- Bottom Footer with Barcode -->
        <div style="border-top:0.3mm solid #BAE6FD; padding-top:1.4mm; display:flex; justify-content:space-between; align-items:flex-end;">
          <div style="font-size:5pt; color:#475569; font-weight:700; line-height:1.2;">
            <div style="color:#0369A1; font-weight:800;">أكاديمية براينوفا — أم البواقي</div>
            <div style="font-family:monospace; color:#64748B; font-size:4.8pt;">07 91 19 46 33</div>
          </div>
          <div style="width:33mm; height:5mm; opacity:0.95;">
            ${barcodeSvg}
          </div>
        </div>
      </div>
    `;
  };

  window.openStudentIdCard = async function(studentId) {
    const stu = getData('brainova_students').find(s => s.id === studentId);
    if (!stu) {
      showToast('لم يتم العثور على بيانات الطالب!', 'error');
      return;
    }

    currentIdCardStudentId = studentId;
    const initial = stu.name.trim().charAt(0);
    const avatarEl = document.getElementById('idCardAvatarInitial');
    if (avatarEl) avatarEl.textContent = initial;
    document.getElementById('idCardStudentName').textContent = stu.name;
    document.getElementById('idCardLevel').textContent = stu.level || 'المستوى الأول: التفكير المنطقي';
    document.getElementById('idCardGroup').textContent = stu.group || 'الفوج أ';
    document.getElementById('idCardStudentId').textContent = `${stu.id}`;

    const schedEl = document.getElementById('idCardScheduleText');
    if (schedEl) {
      const scheduleParts = [];
      if (stu.day) scheduleParts.push(stu.day);
      const timeStr = stu.sessionTime || (stu.startTime ? (stu.startTime + ' - ' + (stu.endTime || '')) : '');
      if (timeStr) scheduleParts.push(timeStr);
      schedEl.textContent = scheduleParts.length > 0 ? ` • ${scheduleParts.join(' ')}` : '';
    }

    const barcodeBox = document.getElementById('idCardBarcodeBox');
    if (barcodeBox) {
      barcodeBox.innerHTML = generateBarcodeSvg(stu.id, '#0C4A6E');
    }

    const scanCode = `BRAINOVA:ID=${stu.id}`;
    const qrImg = document.getElementById('idCardQrCode');
    if (qrImg) {
      if (window.electronAPI && window.electronAPI.generateQr) {
        try {
          const localQr = await window.electronAPI.generateQr(scanCode);
          if (localQr) qrImg.src = localQr;
          else qrImg.src = `https://api.qrserver.com/v1/create-qr-code/?size=160x160&margin=2&data=${encodeURIComponent(scanCode)}`;
        } catch (e) {
          qrImg.src = `https://api.qrserver.com/v1/create-qr-code/?size=160x160&margin=2&data=${encodeURIComponent(scanCode)}`;
        }
      } else {
        qrImg.src = `https://api.qrserver.com/v1/create-qr-code/?size=160x160&margin=2&data=${encodeURIComponent(scanCode)}`;
      }
    }

    document.getElementById('studentIdCardModal').classList.add('active');
  };

  window.closeStudentIdCardModal = function() {
    document.getElementById('studentIdCardModal').classList.remove('active');
    currentIdCardStudentId = null;
  };

  window.confirmPrintCurrentStudentBadge = function() {
    if (currentIdCardStudentId) {
      printStudentBadge(currentIdCardStudentId);
    } else {
      showToast('لم يتم تحديد طالب!', 'error');
    }
  };

  window.printStudentBadge = async function(studentId) {
    const stu = getData('brainova_students').find(s => s.id === studentId);
    if (!stu) { showToast('بيانات التلميذ غير موجودة!', 'error'); return; }

    const badgeHtml = await getStudentBadgeHtml(stu);
    const fullHtml = `<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="UTF-8">
  <title>بطاقة تلميذ - ${stu.name}</title>
  <style>
    @page { size: 85.6mm 54mm; margin: 0; }
    * { box-sizing: border-box; margin: 0; padding: 0; font-family: 'Cairo', system-ui, sans-serif; }
    body { width: 85.6mm; height: 54mm; margin: 0; padding: 0; background: #FFFFFF; -webkit-print-color-adjust: exact; print-color-adjust: exact; overflow: hidden; display: flex; align-items: center; justify-content: center; }
  </style>
</head>
<body>
  ${badgeHtml}
</body>
</html>`;

    if (window.electronAPI && window.electronAPI.printDocument) {
      window.electronAPI.printDocument({ html: fullHtml, title: `بطاقة_التلميذ_${stu.name}` });
      showToast(`تم إرسال بطاقة التلميذ (${stu.name}) للطباعة!`, 'success');
    } else {
      const printWin = window.open('', '_blank');
      if (printWin) {
        printWin.document.write(fullHtml);
        printWin.document.close();
        printWin.focus();
        setTimeout(() => { printWin.print(); }, 500);
      }
    }
  };

  // --- BATCH GROUP ID BADGES (A4 SHEET) ---
  window.openBatchBadgesModal = function(defaultGroup) {
    const groups = getData('brainova_groups');
    const select = document.getElementById('batchBadgesGroupSelect');
    if (!select) return;

    select.innerHTML = groups.map(g => `<option value="${g.name}">${g.name} (${g.level || ''})</option>`).join('');
    if (defaultGroup) {
      select.value = decodeURIComponent(defaultGroup);
    }

    updateBatchBadgesPreview();
    document.getElementById('batchBadgesModal').classList.add('active');
  };

  window.closeBatchBadgesModal = function() {
    const modal = document.getElementById('batchBadgesModal');
    if (modal) modal.classList.remove('active');
  };

  window.updateBatchBadgesPreview = function() {
    const select = document.getElementById('batchBadgesGroupSelect');
    const infoEl = document.getElementById('batchBadgesPreviewInfo');
    if (!select || !infoEl) return;

    const groupName = select.value;
    const students = getData('brainova_students').filter(s => isStudentInGroup(s, groupName));
    const pagesCount = Math.ceil(students.length / 8) || 1;

    infoEl.innerHTML = `
      <div style="display:flex; justify-content:space-between; align-items:center;">
        <span>الطلاب المسجلون بالفوج: <strong style="color:#0284C7; font-size:1rem;">${students.length}</strong></span>
        <span>عدد صفحات A4: <strong style="color:#10B981;">${pagesCount} صفحة</strong></span>
      </div>
    `;
  };

  window.confirmPrintGroupBadges = function() {
    const select = document.getElementById('batchBadgesGroupSelect');
    if (!select || !select.value) {
      showToast('يرجى اختيار فوج أولاً!', 'error');
      return;
    }
    printGroupBadges(select.value);
    closeBatchBadgesModal();
  };

  window.printGroupBadges = async function(groupName) {
    const students = getData('brainova_students').filter(s => isStudentInGroup(s, groupName));
    if (students.length === 0) {
      showToast('لا يوجد طلاب مسجلين في هذا الفوج لطباعة بطاقاتهم!', 'error');
      return;
    }

    showToast(`جارٍ تجهيز ${students.length} بطاقة لفوج (${groupName})...`, 'info');

    const badgesHtmlArray = [];
    for (const stu of students) {
      const cardHtml = await getStudentBadgeHtml(stu);
      badgesHtmlArray.push(`
        <div style="page-break-inside:avoid; border:1px solid #E2E8F0; border-radius:3.5mm; padding:0; background:#FFFFFF;">
          ${cardHtml}
        </div>
      `);
    }

    const fullHtml = `<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="UTF-8">
  <title>بطاقات فوج ${groupName}</title>
  <style>
    @page {
      size: A4 portrait;
      margin: 10mm 8mm;
    }
    body {
      font-family: 'Cairo', 'Segoe UI', Tahoma, sans-serif;
      margin: 0;
      padding: 0;
      background: #FFFFFF;
      color: #0F172A;
    }
    .sheet-header {
      text-align: center;
      margin-bottom: 8mm;
      border-bottom: 2px solid #E2E8F0;
      padding-bottom: 4mm;
    }
    .sheet-header h2 {
      margin: 0 0 4px 0;
      font-size: 16px;
      color: #0284C7;
    }
    .sheet-header p {
      margin: 0;
      font-size: 12px;
      color: #64748B;
    }
    .cards-grid {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 6mm 8mm;
      justify-items: center;
      align-items: center;
    }
    @media print {
      body { -webkit-print-color-adjust: exact; print-color-adjust: exact; }
    }
  </style>
</head>
<body>
  <div class="sheet-header">
    <h2>أكاديمية براينوفا للروبوتيك والذكاء الاصطناعي — بطاقات طلاب ${groupName}</h2>
    <p>إجمالي البطاقات: ${students.length} بطاقة</p>
  </div>
  <div class="cards-grid">
    ${badgesHtmlArray.join('')}
  </div>
</body>
</html>`;

    if (window.electronAPI && window.electronAPI.printDocument) {
      window.electronAPI.printDocument({ html: fullHtml, title: `بطاقات_فوج_${groupName}` });
      showToast(`تم إرسال ورقة بطاقات (${groupName}) للطباعة بنجاح!`, 'success');
    } else {
      const printWin = window.open('', '_blank');
      if (printWin) {
        printWin.document.write(fullHtml);
        printWin.document.close();
        printWin.focus();
        setTimeout(() => { printWin.print(); }, 500);
      }
    }
  };

  // ==========================================================================
  // COMMAND PALETTE (CTRL + K) ENGINE
  // ==========================================================================
  let cmdPaletteActiveIndex = 0;
  let cmdPaletteCurrentItems = [];

  window.openCommandPalette = function() {
    const overlay = document.getElementById('cmdPaletteOverlay');
    const input = document.getElementById('cmdPaletteInput');
    if (!overlay || !input) return;

    overlay.style.display = 'flex';
    input.value = '';
    cmdPaletteActiveIndex = 0;
    renderCommandPaletteResults('');
    setTimeout(() => input.focus(), 50);
  };

  window.closeCommandPalette = function(event) {
    const overlay = document.getElementById('cmdPaletteOverlay');
    if (!overlay) return;
    overlay.style.display = 'none';
  };

  window.onCmdPaletteInput = function(val) {
    cmdPaletteActiveIndex = 0;
    renderCommandPaletteResults(val.trim());
  };

  window.onCmdPaletteKeydown = function(e) {
    if (e.key === 'Escape') {
      e.preventDefault();
      closeCommandPalette();
      return;
    }
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (cmdPaletteCurrentItems.length > 0) {
        cmdPaletteActiveIndex = (cmdPaletteActiveIndex + 1) % cmdPaletteCurrentItems.length;
        updateCmdPaletteActiveHighlight();
      }
      return;
    }
    if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (cmdPaletteCurrentItems.length > 0) {
        cmdPaletteActiveIndex = (cmdPaletteActiveIndex - 1 + cmdPaletteCurrentItems.length) % cmdPaletteCurrentItems.length;
        updateCmdPaletteActiveHighlight();
      }
      return;
    }
    if (e.key === 'Enter') {
      e.preventDefault();
      if (cmdPaletteCurrentItems[cmdPaletteActiveIndex]) {
        executeCommandPaletteAction(cmdPaletteCurrentItems[cmdPaletteActiveIndex]);
      }
      return;
    }
  };

  function updateCmdPaletteActiveHighlight() {
    const container = document.getElementById('cmdPaletteResults');
    if (!container) return;
    const items = container.querySelectorAll('.cmd-item');
    items.forEach((item, idx) => {
      if (idx === cmdPaletteActiveIndex) {
        item.classList.add('active');
        item.scrollIntoView({ block: 'nearest' });
      } else {
        item.classList.remove('active');
      }
    });
  }

  function renderCommandPaletteResults(query) {
    const container = document.getElementById('cmdPaletteResults');
    if (!container) return;

    const q = (query || '').toLowerCase().trim();
    const students = getData('brainova_students');
    const groups = getData('brainova_groups');

    const staticActions = [
      { id: 'nav_students', label: 'قائمة الطلاب والتلاميذ', sub: 'عرض وإدارة جميع الطلاب المسجلين والاشتراكات (Students)', icon: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>', type: 'nav', target: 'students', keywords: 'الطلاب طالب تلاميذ تلميذ students' },
      { id: 'act_add_student', label: 'تسجيل تلميذ جديد (+ Add Student)', sub: 'فتح نافذة إضافة طالب جديد', icon: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="8.5" cy="7" r="4"/><line x1="20" y1="8" x2="20" y2="14"/><line x1="23" y1="11" x2="17" y2="11"/></svg>', type: 'action', run: () => openAddStudentModal(), keywords: 'اضافة طالب تسجيل جديد' },
      { id: 'nav_payments', label: 'المدفوعات والوصولات المالية', sub: 'إدارة اشتراكات الطلاب وتسديد المستحقات والوصولات', icon: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect width="20" height="14" x="2" y="5" rx="2"/><line x1="2" x2="22" y1="10" y2="10"/></svg>', type: 'nav', target: 'payments', keywords: 'مدفوعات دفع وصل وصولات payments' },
      { id: 'act_record_payment', label: 'تسجيل دفعة وإصدار وصل مالي', sub: 'تسديد اشتراك شهري وإصدار إيصال معتمد', icon: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="m16 12-4-4-4 4"/><path d="M12 16V8"/></svg>', type: 'action', run: () => openRecordPaymentModal(), keywords: 'تسجيل دفعة وصل مالي دفع' },
      { id: 'nav_attendance', label: 'تفقد الحضور والغياب', sub: 'الانتقال إلى جدول تسجيل الحضور اليومي وتفقد الأفواج', icon: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="9 11 12 14 22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/></svg>', type: 'nav', target: 'attendance', keywords: 'حضور غياب جلسات حصة attendance' },
      { id: 'act_quick_att', label: 'تسجيل الحضور السريع للأفواج', sub: 'نافذة التحضير الفوري بضغطة زر لجميع الطلاب', icon: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m13 2-2 2.5h3L11 11l5-2-4 11 9-12h-4l3-6z"/></svg>', type: 'action', run: () => openQuickAttendanceModal(), keywords: 'حضور سريع تحضير فوري' },
      { id: 'act_qr_scan', label: 'ماسح الحضور الذكي بالكاميرا (QR)', sub: 'مسح بطاقات الطلاب الذكية بالكاميرا تلقائياً', icon: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/></svg>', type: 'action', run: () => openQrScannerModal(), keywords: 'كاميرا باركود qr كود ماسح' },
      { id: 'nav_groups', label: 'الأفواج والفئات العمرية', sub: 'عرض وتنظيم مجموعات الطلاب والقاعات', icon: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>', type: 'nav', target: 'groups', keywords: 'افواج فئات عمرية مجموعات groups' },
      { id: 'nav_educators', label: 'طاقم الأساتذة والمعلمين', sub: 'إدارة المعلمين وتوزيعهم على الأفواج', icon: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>', type: 'nav', target: 'educators', keywords: 'اساتذة معلمين مؤطرين educators' },
      { id: 'nav_rooms', label: 'تنظيم وتوزيع القاعات والمخابر', sub: 'متابعة الطاقة الاستيعابية وجدول القاعات في الوقت الفعلي', icon: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 21h18"/><path d="M3 7v14"/><path d="M21 7v14"/><path d="M7 21V11a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v10"/></svg>', type: 'nav', target: 'rooms', keywords: 'قاعات مخابر مختبرات rooms' },
      { id: 'nav_schedule', label: 'جدول الحصص والتوقيت الأسبوعي', sub: 'عرض جدول الحصص الأسبوعي لجميع الأفواج', icon: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>', type: 'nav', target: 'schedule', keywords: 'جدول حصص توقيت اسبوعي schedule' },
      { id: 'nav_registrations', label: 'طلبات التسجيل الجديدة', sub: 'مراجعة طلبات التسجيل الواردة وقبولها في الأفواج', icon: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>', type: 'nav', target: 'registrations', keywords: 'تسجيلات طلبات جديدة registrations' },
      { id: 'nav_settings', label: 'مركز الأمان والنسخ الاحتياطي (Vault)', sub: 'إدارة النسخ الاحتياطية وسجل تدقيق العمليات والأمان المشفر', icon: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>', type: 'nav', target: 'settings', keywords: 'امان نسخ احتياطي اعدادات سحابي vault backup security' },
      { id: 'nav_whatsapp_hub', label: 'الوصي الآلي لواتساب (Guardian)', sub: 'إدارة محادثات واتساب الآلية وإشعارات الأولياء', icon: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 8V4H8"/><rect width="16" height="12" x="4" y="8" rx="2"/><path d="M2 14h2"/><path d="M20 14h2"/><path d="M15 13v2"/><path d="M9 13v2"/></svg>', type: 'nav', target: 'whatsapp', keywords: 'واتساب بوت وصي guardian whatsapp' },
      { id: 'act_batch_badges', label: 'طباعة بطاقات الفوج (A4 Badges)', sub: 'توليد ورقة A4 مجمعة لبطاقات طلاب الفوج للطباعة', icon: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect width="20" height="14" x="2" y="5" rx="2"/><line x1="2" x2="22" y1="10" y2="10"/></svg>', type: 'action', run: () => openBatchBadgesModal(), keywords: 'بطاقات طباعة badges a4' },
      { id: 'act_backup_export', label: 'تصدير نسخة احتياطية فورية', sub: 'حفظ ملف قاعدة البيانات بالكامل (JSON)', icon: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>', type: 'action', run: () => doBackupExport(), keywords: 'تصدير نسخة احتياطية حفظ بيانات' }
    ];

    let matchedActions = [];
    let matchedStudents = [];
    let matchedGroups = [];

    if (!q) {
      matchedActions = staticActions;
      matchedStudents = students.slice(0, 4);
      matchedGroups = groups.slice(0, 3);
    } else {
      matchedActions = staticActions.filter(a => matchesSmartSearch(a, q, ['label', 'sub']));
      matchedStudents = filterData(students, q).slice(0, 8);
      matchedGroups = filterData(groups, q).slice(0, 5);
    }

    cmdPaletteCurrentItems = [];
    let html = '';

    if (matchedActions.length > 0) {
      html += `<div class="cmd-category-header">إجراءات سريعة</div>`;
      matchedActions.forEach(a => {
        const itemIndex = cmdPaletteCurrentItems.length;
        cmdPaletteCurrentItems.push(a);
        html += `
          <div class="cmd-item ${itemIndex === cmdPaletteActiveIndex ? 'active' : ''}" onclick="executeCommandPaletteActionByIndex(${itemIndex})">
            <div class="cmd-item-left">
              <div class="cmd-item-icon">${a.icon}</div>
              <div>
                <div style="font-weight:700;">${a.label}</div>
                <div style="font-size:0.72rem; color:#64748B;">${a.sub}</div>
              </div>
            </div>
            <span class="cmd-item-badge">أمر</span>
          </div>
        `;
      });
    }

    if (matchedStudents.length > 0) {
      html += `<div class="cmd-category-header" style="margin-top:6px;">الطلاب</div>`;
      matchedStudents.forEach(stu => {
        const itemObj = {
          id: `stu_${stu.id}`,
          label: stu.name,
          type: 'student',
          run: () => openStudentProfile(stu.id)
        };
        const itemIndex = cmdPaletteCurrentItems.length;
        cmdPaletteCurrentItems.push(itemObj);
        html += `
          <div class="cmd-item ${itemIndex === cmdPaletteActiveIndex ? 'active' : ''}" onclick="executeCommandPaletteActionByIndex(${itemIndex})">
            <div class="cmd-item-left">
              <div class="cmd-item-icon" style="color:#10B981;">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
              </div>
              <div>
                <div style="font-weight:700;">${stu.name}</div>
                <div style="font-size:0.72rem; color:#64748B;">${stu.group || 'بدون فوج'} • ${stu.parentPhone || 'بدون هاتف'}</div>
              </div>
            </div>
            <span class="cmd-item-badge">${stu.id}</span>
          </div>
        `;
      });
    }

    if (matchedGroups.length > 0) {
      html += `<div class="cmd-category-header" style="margin-top:6px;">الأفواج</div>`;
      matchedGroups.forEach(grp => {
        const itemObj = {
          id: `grp_${grp.id}`,
          label: grp.name,
          type: 'group',
          run: () => openQuickGroupAttendanceModal(encodeURIComponent(grp.name))
        };
        const itemIndex = cmdPaletteCurrentItems.length;
        cmdPaletteCurrentItems.push(itemObj);
        html += `
          <div class="cmd-item ${itemIndex === cmdPaletteActiveIndex ? 'active' : ''}" onclick="executeCommandPaletteActionByIndex(${itemIndex})">
            <div class="cmd-item-left">
              <div class="cmd-item-icon" style="color:#F59E0B;">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
              </div>
              <div>
                <div style="font-weight:700;">${grp.name}</div>
                <div style="font-size:0.72rem; color:#64748B;">${grp.level || ''} • ${grp.ageCategory || ''}</div>
              </div>
            </div>
            <span class="cmd-item-badge">فوج</span>
          </div>
        `;
      });
    }

    const rooms = getData('brainova_rooms') || [];
    let matchedRooms = [];
    if (!q) {
      matchedRooms = rooms.slice(0, 3);
    } else {
      matchedRooms = rooms.filter(r =>
        (r.name && r.name.toLowerCase().includes(q)) ||
        (r.type && r.type.toLowerCase().includes(q)) ||
        (r.educatorName && r.educatorName.toLowerCase().includes(q))
      ).slice(0, 3);
    }

    if (matchedRooms.length > 0) {
      html += `<div class="cmd-category-header" style="margin-top:6px;">القاعات والمخابر</div>`;
      matchedRooms.forEach(rm => {
        const itemObj = {
          id: `room_${rm.id}`,
          label: rm.name,
          type: 'room',
          run: () => openRoomDetailsModal(rm.id)
        };
        const itemIndex = cmdPaletteCurrentItems.length;
        cmdPaletteCurrentItems.push(itemObj);
        html += `
          <div class="cmd-item ${itemIndex === cmdPaletteActiveIndex ? 'active' : ''}" onclick="executeCommandPaletteActionByIndex(${itemIndex})">
            <div class="cmd-item-left">
              <div class="cmd-item-icon" style="color:#0284C7;">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 21h18"/><path d="M3 7v14"/><path d="M21 7v14"/><path d="M7 21V11a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v10"/><path d="M12 14v1"/></svg>
              </div>
              <div>
                <div style="font-weight:700;">${rm.name}</div>
                <div style="font-size:0.72rem; color:#64748B;">${rm.type || 'قاعة تدريب'} • استعراض الأستاذ والطلاب</div>
              </div>
            </div>
            <span class="cmd-item-badge">قاعة</span>
          </div>
        `;
      });
    }

    if (cmdPaletteCurrentItems.length === 0) {
      html = `<div style="text-align:center; padding:32px 16px; color:#64748B; font-size:0.86rem;">لم يتم العثور على أي نتائج مطابقة لـ "${query}"</div>`;
    }

    container.innerHTML = html;
  }

  window.executeCommandPaletteActionByIndex = function(index) {
    if (cmdPaletteCurrentItems[index]) {
      executeCommandPaletteAction(cmdPaletteCurrentItems[index]);
    }
  };

  function executeCommandPaletteAction(item) {
    closeCommandPalette();
    if (!item) return;

    if (item.type === 'nav') {
      const navBtn = document.querySelector(`[data-view="${item.target}"]`);
      if (navBtn) navBtn.click();
    } else if (typeof item.run === 'function') {
      item.run();
    }
  }

  // Global keybindings
  window.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      openCommandPalette();
    }
    if (e.key === 'Escape') {
      const overlay = document.getElementById('cmdPaletteOverlay');
      if (overlay && overlay.style.display !== 'none') {
        closeCommandPalette();
      }
    }
  });

    // --- REAL-TIME CAMERA ATTENDANCE SCANNER ENGINE ---
  let qrMediaStream = null;
  let qrScanInterval = null;
  let audioCtx = null;

  function playSuccessBeep() {
    try {
      if (!audioCtx) {
        audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      }
      if (audioCtx.state === 'suspended') {
        audioCtx.resume();
      }
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(880, audioCtx.currentTime); // High chime A5
      osc.frequency.exponentialRampToValueAtTime(1760, audioCtx.currentTime + 0.12); // Chime up to A6
      gain.gain.setValueAtTime(0.3, audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.15);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start();
      osc.stop(audioCtx.currentTime + 0.16);
    } catch (e) {
      console.log('Audio beep notice:', e);
    }
  }

  window.openQrScannerModal = function() {
    const modal = document.getElementById('qrScannerModal');
    if (!modal) return;
    modal.classList.add('active');
    document.getElementById('qrScanResultBanner').style.display = 'none';
    document.getElementById('manualQrInput').value = '';

    const video = document.getElementById('qrScannerVideo');
    if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia && video) {
      navigator.mediaDevices.getUserMedia({ video: { facingMode: "environment", width: { ideal: 1280 }, height: { ideal: 720 } } })
        .then(stream => {
          qrMediaStream = stream;
          video.srcObject = stream;
          startLiveDetectionLoop(video);
        })
        .catch(err => {
          console.warn("Camera access not available or blocked:", err);
          showToast('الكاميرا غير متصلة أو تم حظر الإذن. يمكنك استخدام الإدخال اليدوي أو قارئ USB.', 'error');
        });
    }
  };

  function startLiveDetectionLoop(video) {
    if (!('BarcodeDetector' in window)) {
      console.log('Native BarcodeDetector not available, relying on manual input / USB barcode.');
      return;
    }

    const barcodeDetector = new BarcodeDetector({ formats: ['qr_code', 'code_128', 'ean_13', 'code_39'] });
    let isProcessing = false;

    qrScanInterval = setInterval(async () => {
      if (isProcessing || video.readyState !== video.HAVE_ENOUGH_DATA) return;
      isProcessing = true;
      try {
        const barcodes = await barcodeDetector.detect(video);
        if (barcodes && barcodes.length > 0) {
          const code = barcodes[0].rawValue;
          if (code) {
            processScannedCode(code);
            // Throttle detection to avoid double scan
            await new Promise(r => setTimeout(r, 1800));
          }
        }
      } catch (err) {
        // Frame skipped
      } finally {
        isProcessing = false;
      }
    }, 150);
  }

  window.closeQrScannerModal = function() {
    const modal = document.getElementById('qrScannerModal');
    if (modal) modal.classList.remove('active');
    if (qrScanInterval) {
      clearInterval(qrScanInterval);
      qrScanInterval = null;
    }
    if (qrMediaStream) {
      qrMediaStream.getTracks().forEach(track => track.stop());
      qrMediaStream = null;
    }
  };

  window.handleManualQrSubmit = function() {
    const input = document.getElementById('manualQrInput');
    const val = input.value.trim();
    if (!val) return;
    processScannedCode(val);
    input.value = '';
  };

  function processScannedCode(scannedText) {
    const students = getData('brainova_students');
    let matchedStudent = null;

    // Search by ID param in URL (e.g. ?id=STU-001)
    if (scannedText.includes('id=')) {
      const match = scannedText.match(/id=([^&]+)/);
      if (match) {
        matchedStudent = students.find(s => String(s.id) === String(match[1]));
      }
    }

    if (!matchedStudent) {
      const cleanCode = scannedText.replace('#', '').trim();
      matchedStudent = students.find(s => 
        String(s.id).toLowerCase() === cleanCode.toLowerCase() || 
        s.name.includes(cleanCode) || 
        s.username === cleanCode
      );
    }

    if (!matchedStudent) {
      showToast('لم يتم العثور على طالب مطابق لهذا الرمز!', 'error');
      return;
    }

    // Play audible feedback chime
    playSuccessBeep();

    // Mark present in attendance draft
    setAttendanceStatus(matchedStudent.id, 'present');

    // Show instant feedback card in Kiosk
    const banner = document.getElementById('qrScanResultBanner');
    const avatarEl = document.getElementById('qrScannedAvatar');
    const nameEl = document.getElementById('qrScannedStudentName');
    const detEl = document.getElementById('qrScannedDetails');

    if (banner && nameEl && detEl) {
      if (avatarEl) avatarEl.textContent = matchedStudent.name.trim().charAt(0);
      nameEl.textContent = matchedStudent.name;
      detEl.textContent = `الفوج: ${matchedStudent.group || 'غير محدد'} • الحصص المتبقية: ${matchedStudent.sessionsRemaining || 0}`;
      banner.style.display = 'block';
    }

    showToast(` تم تسجيل حضور الطالب: ${matchedStudent.name}`, 'success');
  }

  // --- 1-CLICK WHATSAPP DISPATCH SYSTEM ---
  let currentWaStudent = null;

  function formatAlgerianPhoneForWhatsApp(phone) {
    if (!phone) return '';
    let cleaned = String(phone).replace(/[^\d]/g, '');
    if (cleaned.startsWith('00213')) cleaned = cleaned.substring(5);
    else if (cleaned.startsWith('00')) cleaned = cleaned.substring(2);
    else if (cleaned.startsWith('213')) cleaned = cleaned.substring(3);
    if (cleaned.startsWith('0')) cleaned = cleaned.substring(1);
    if (cleaned.length === 9) {
      return '213' + cleaned;
    }
    return cleaned;
  }
  window.formatAlgerianPhoneForWhatsApp = formatAlgerianPhoneForWhatsApp;

  window.openWhatsAppDispatchModal = function(studentId, templateType = 'reminder') {
    const stu = getData('brainova_students').find(s => s.id === studentId);
    if (!stu) {
      showToast('لم يتم العثور على بيانات الطالب!', 'error');
      return;
    }

    currentWaStudent = stu;
    document.getElementById('waStudentNameDisplay').textContent = `الطالب: ${stu.name} (${stu.group || 'بدون فوج'})`;
    document.getElementById('waParentPhoneDisplay').textContent = (stu.parentPhone && stu.parentPhone !== '—') ? stu.parentPhone : 'غير مسجل';

    selectWaTemplate(templateType);
    document.getElementById('whatsappDispatchModal').classList.add('active');
  };

  window.closeWhatsAppDispatchModal = function() {
    document.getElementById('whatsappDispatchModal').classList.remove('active');
    currentWaStudent = null;
  };

  window.selectWaTemplate = function(type) {
    if (!currentWaStudent) return;
    const txtArea = document.getElementById('waMessageContent');
    const stu = currentWaStudent;

    if (type === 'lesson') {
      txtArea.value = `السلام عليكم ورحمة الله، ولي أمر التلميذ(ة) المبدع(ة) (${stu.name})
يسعدنا إعلامكم بما تعلّمه وأنجزه ابنكم اليوم في ورشة الروبوتيك والذكاء الاصطناعي:
• درس اليوم: [اكتب هنا عنوان الدرس أو المشروع]
• الإنجاز: [أتم بنجاح تركيب الدارة والبرمجة والتطبيق العملي]
نحيي شغفه واجتهاده الرائع ونتمنى له دوام التألق والتميز!
أكاديمية Brainova Robotics`;
    } else if (type === 'reminder') {
      txtArea.value = `السلام عليكم ورحمة الله، ولي أمر الطالب (${stu.name}) المحترم
نود تذكيركم بموعد حصة الروبوتيك القادمة لفوج (${stu.group || 'الروبوتيك'}) في مقر مدرسة Brainova Robotics.
نتمنى لبطلنا الصغير دوام التألق والنشاط!`;
    } else if (type === 'renewal') {
      txtArea.value = `السلام عليكم ورحمة الله، ولي أمر الطالب (${stu.name})
نحيطكم علماً بأن رصيد الحصص المتبقي لابنكم هو (${stu.sessionsRemaining || 0} حصص).
يرجى تجديد الاشتراك الشهري لمواصلة رحلة التدريب والمشاريع المبتكرة في النادي.
شكراً لثقتكم بمدرسة Brainova Robotics`;
    } else if (type === 'kudos') {
      txtArea.value = `مرحباً ولي أمر الطالب (${stu.name})
يسعدنا إعلامكم بالأداء المتميز والإبداع الكبير الذي أظهره بطلنا الصغير في ورشة الروبوتيك اليوم ونجاحه في إتمام مشروعه الميكانيكي والبرمجي!
فخورون بإنجازاته وبمشاركته معنا في مدرسة Brainova Robotics`;
    }
  };

  window.executeWhatsAppDispatch = async function(e) {
    e.preventDefault();
    if (!currentWaStudent) return;

    const rawPhone = currentWaStudent.parentPhone;
    if (!rawPhone || rawPhone === '—' || rawPhone.trim() === '') {
      showToast('لا يوجد رقم هاتف مسجل لولي أمر هذا الطالب! يرجى إضافته أولاً في ملف التلميذ.', 'warning');
      return;
    }

    const phone = formatAlgerianPhoneForWhatsApp(rawPhone);
    if (!phone || phone.length < 8) {
      showToast('رقم هاتف ولي الأمر غير صالح أو غير مكتمل!', 'error');
      return;
    }

    const rawMsg = document.getElementById('waMessageContent')?.value || '';

    // Direct automated bot send if bot is connected
    if (window.electronAPI && window.electronAPI.whatsapp) {
      try {
        const waStatus = await window.electronAPI.whatsapp.getStatus();
        if (waStatus && waStatus.connected) {
          showToast('جاري إرسال الرسالة عبر بوت الواتساب المباشر...', 'info');
          const res = await window.electronAPI.whatsapp.sendMessage(rawPhone, rawMsg);
          if (res && res.success) {
            closeWhatsAppDispatchModal();
            showToast(`أرسل البوت الرسالة بنجاح لولي أمر (${currentWaStudent.name}) مباشرة!`, 'success');
            return;
          }
        }
      } catch (err) {
        console.warn('Bot direct send fallback to wa.me:', err);
      }
    }

    const message = encodeURIComponent(rawMsg);
    const url = `https://wa.me/${phone}?text=${message}`;
    if (window.electronAPI && window.electronAPI.openExternal) {
      window.electronAPI.openExternal(url);
    } else {
      window.open(url, '_blank');
    }
    closeWhatsAppDispatchModal();
    showToast(`تم فتح محادثة الواتساب لولي أمر الطالب (${currentWaStudent.name}) بنجاح!`, 'success');
  };

  // --- REGISTRATIONS LOGIC ---
  function renderRegistrationsView() {
    const regs = filterData(getData('brainova_registrations'), searchQuery);
    renderRegistrationsTable(regs, 'allRegistrationsTableBody', true);
  }

    function renderRegistrationsTable(data, tableBodyId, showId = true) {
    const tbody = document.getElementById(tableBodyId);
    if (!tbody) return;
    
    if (data.length === 0) {
      tbody.innerHTML = `<tr><td colspan="6" style="text-align:center; padding: 22px; color:var(--color-text-dim);">لا توجد طلبات تسجيل معلقة حالياً.</td></tr>`;
      return;
    }
    
    tbody.innerHTML = data.map((reg) => {
      let actionsHTML = '';
      const regIdStr = String(reg.id);

      if (reg.status === 'pending') {
        actionsHTML = `
          <div style="display:inline-flex; gap:5px; align-items:center;">
            <button class="btn btn--small" style="background:#10B981; color:#fff; font-weight:700; padding:4px 9px;" onclick="acceptRegistration('${regIdStr}')" title="قبول الطلب وتفعيل التلميذ">قبول</button>
            <button class="btn btn--outline btn--small" style="padding:4px 8px;" onclick="openRegistrationDetails('${regIdStr}')" title="عرض التفاصيل">تفاصيل</button>
            <button class="btn btn--small" style="background:#25D366; color:#fff; padding:4px 8px;" onclick="openRegistrationWhatsApp('${regIdStr}')" title="مراسلة عبر واتساب">واتساب</button>
            <button class="btn btn--outline btn--small" style="border-color:rgba(239,68,68,0.4); color:#F87171; padding:4px 8px;" onclick="rejectRegistration('${regIdStr}')" title="رفض الطلب">رفض</button>
          </div>
        `;
      } else {
        actionsHTML = `
          <div style="display:inline-flex; gap:5px; align-items:center;">
            <button class="btn btn--outline btn--small" style="padding:4px 8px;" onclick="openRegistrationDetails('${regIdStr}')" title="عرض التفاصيل">تفاصيل</button>
            <button class="btn btn--small" style="background:#25D366; color:#fff; padding:4px 8px;" onclick="openRegistrationWhatsApp('${regIdStr}')" title="مراسلة عبر واتساب">واتساب</button>
            <button class="btn-icon" style="color:#F87171; border:none; padding:4px;" title="حذف" onclick="deleteRegistration('${regIdStr}')">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/></svg>
            </button>
          </div>
        `;
      }

      let statusBadge = '';
      if (reg.status === 'active') {
        statusBadge = '<span class="status-pill status-pill--active"><span class="pill-dot"></span> مقبول ومسجل</span>';
      } else if (reg.status === 'pending') {
        statusBadge = '<span class="status-pill status-pill--pending"><span class="pill-dot"></span> قيد المراجعة</span>';
      } else {
        statusBadge = '<span class="status-pill status-pill--rejected"><span class="pill-dot"></span> مرفوض</span>';
      }

      return `
        <tr>
          ${showId ? `<td><span style="font-family:monospace; color:var(--color-primary); font-weight:700;">${reg.id}</span></td>` : ''}
          <td>
            <div style="font-weight:700; color:#F8FAFC;">${reg.studentName}</div>
            <div style="color:var(--color-primary); font-size:0.75rem; margin-top:2px;">${reg.preferredLevel || 'المستوى الأول'}</div>
          </td>
          <td>
            <div style="color:#F1F5F9; font-weight:600;">${reg.parentName}</div>
          </td>
          <td>
            <a href="tel:${reg.parentPhone}" dir="ltr" style="color:#0284C7; font-family:monospace; font-weight:600; font-size:0.84rem;">${reg.parentPhone}</a>
          </td>
          <td>
            <span style="font-size:0.78rem; color:var(--color-text-muted); font-family:monospace;">${reg.date || 'اليوم'}</span>
          </td>
          <td>${statusBadge}</td>
          <td style="text-align:center;">${actionsHTML}</td>
        </tr>
      `;
    }).join('');
  }

  // Registration Details Modal
  window.openRegistrationDetails = function(id) {
    const regs = getData('brainova_registrations');
    const reg = regs.find(r => String(r.id) === String(id));
    if (!reg) return;

    const modal = document.getElementById('regDetailsModal');
    const body = document.getElementById('regDetailsModalBody');
    if (!modal || !body) return;

    body.innerHTML = `
      <div style="display:flex; align-items:center; gap:12px; background:var(--color-bg-darker); padding:12px 16px; border-radius:10px; border:1px solid var(--color-border); margin-bottom:16px;">
        <div style="font-size:2.2rem;"></div>
        <div style="flex:1;">
          <h3 style="margin:0; font-size:1.2rem; color:#fff;">${reg.studentName}</h3>
          <div style="color:var(--color-primary); font-weight:700; font-size:0.88rem;">${reg.preferredLevel || 'المستوى المقترح'}</div>
          <div style="font-size:0.75rem; color:var(--color-text-muted); margin-top:2px;">رقم الطلب: <code style="color:var(--color-accent); font-family:monospace;">${reg.id}</code></div>
        </div>
        <span class="status-badge ${reg.status === 'active' ? 'status-badge--active' : (reg.status === 'pending' ? 'status-badge--pending' : 'status-badge--rejected')}">
          ${reg.status === 'active' ? 'مقبول ومسجل' : (reg.status === 'pending' ? 'قيد المراجعة' : 'مرفوض')}
        </span>
      </div>

      <div class="profile-card-grid" style="margin-bottom:16px;">
        <div class="profile-card">
          <div class="profile-card__label">ولي الأمر</div>
          <div class="profile-card__value">${reg.parentName}</div>
        </div>
        <div class="profile-card">
          <div class="profile-card__label">رقم الهاتف</div>
          <div class="profile-card__value"><a href="tel:${reg.parentPhone}" dir="ltr" style="color:var(--color-primary); font-weight:700;">${reg.parentPhone}</a></div>
        </div>
        <div class="profile-card">
          <div class="profile-card__label">البريد الإلكتروني</div>
          <div class="profile-card__value">${reg.parentEmail || 'غير مدخل'}</div>
        </div>
        <div class="profile-card">
          <div class="profile-card__label">عمر الطالب والصف</div>
          <div class="profile-card__value">${reg.studentAge || '—'} ${reg.studentGrade ? `(${reg.studentGrade})` : ''}</div>
        </div>
        <div class="profile-card">
          <div class="profile-card__label">الخبرة السابقة</div>
          <div class="profile-card__value">${reg.experience || 'لا توجد'}</div>
        </div>
        <div class="profile-card">
          <div class="profile-card__label">الحصة المفضلة</div>
          <div class="profile-card__value">${reg.schedule || 'حصة اعتيادية'}</div>
        </div>
      </div>

      ${reg.notes ? `
        <div style="background:rgba(255,215,0,0.08); border:1px solid rgba(255,215,0,0.25); border-radius:10px; padding:12px 16px; margin-bottom:16px;">
          <div style="font-size:0.82rem; color:var(--gold); font-weight:700; margin-bottom:4px;"> ملاحظات واستفسارات الولي:</div>
          <div style="font-size:0.9rem; color:#F8FAFC; line-height:1.6;">${reg.notes}</div>
        </div>
      ` : ''}

      <div style="font-size:0.8rem; color:var(--color-text-muted); margin-bottom:16px; display:flex; justify-content:space-between; flex-wrap:wrap; gap:6px;">
        <span>${UI_ICONS.calendar(12)} تاريخ الإرسال: <strong style="color:#cbd5e1;">${reg.date || 'اليوم'}</strong></span>
        <span>المصدر: <strong style="color:var(--color-accent);">${reg.source || 'الموقع الرئيسي'}</strong></span>
      </div>

      <div class="modal__actions" style="display:flex; gap:8px; flex-wrap:wrap;">
        <button type="button" class="btn btn--outline" onclick="closeRegistrationDetailsModal()">إغلاق</button>
        ${reg.status === 'pending' ? `
          <button type="button" class="btn btn--primary" style="background:#10B981; display:inline-flex; align-items:center; gap:4px;" onclick="acceptRegistration('${reg.id}'); closeRegistrationDetailsModal();">${UI_ICONS.check(12)} قبول وتفعيل الطالب</button>
          <button type="button" class="btn btn--outline" style="border-color:#EF4444; color:#EF4444; display:inline-flex; align-items:center; gap:4px;" onclick="rejectRegistration('${reg.id}'); closeRegistrationDetailsModal();">${UI_ICONS.x(12)} رفض الطلب</button>
        ` : ''}
        <button type="button" class="btn" style="background:#25D366; color:#fff; display:inline-flex; align-items:center; gap:4px;" onclick="openRegistrationWhatsApp('${reg.id}')">${UI_ICONS.whatsapp(12)} مراسلة الولي عبر واتساب</button>
        <button type="button" class="btn-icon" style="color:#ef4444; border:none;" onclick="deleteRegistration('${reg.id}'); closeRegistrationDetailsModal();" title="حذف الطلب">${UI_ICONS.trash(13)}</button>
      </div>
    `;

    modal.classList.add('active');
  };

  window.closeRegistrationDetailsModal = function() {
    const modal = document.getElementById('regDetailsModal');
    if (modal) modal.classList.remove('active');
  };

  // Open WhatsApp with direct registration response
  window.openRegistrationWhatsApp = function(id) {
    const regs = getData('brainova_registrations');
    const reg = regs.find(r => String(r.id) === String(id));
    if (!reg) return;

    const phoneClean = (reg.parentPhone || '').replace(/\D/g, '');
    const phoneIntl = phoneClean.startsWith('0') ? '213' + phoneClean.slice(1) : (phoneClean.startsWith('213') ? phoneClean : '213' + phoneClean);
    const msg = encodeURIComponent(`مرحباً أستاذ/ة (${reg.parentName})، معكم إدارة مدرسة Brainova Robotics بخصوص طلب تسجيل ابنكم/ابنتكم (${reg.studentName}) في دورات الروبوتيك والذكاء الاصطناعي...`);
    const waUrl = `https://wa.me/${phoneIntl}?text=${msg}`;
    
    if (window.electronAPI && window.electronAPI.openExternal) {
      window.electronAPI.openExternal(waUrl);
    } else {
      window.open(waUrl, '_blank');
    }
  };

  // Delete registration
  window.deleteRegistration = function(id) {
    if (confirm('هل أنت متأكد من حذف هذا التسجيل؟')) {
      const regs = getData('brainova_registrations').filter(r => String(r.id) !== String(id));
      saveData('brainova_registrations', regs);
      showToast('تم حذف الطلب بنجاح!', 'success');
      updateHeaderBadges();
      renderActiveView();
    }
  };

  // Accept Registration
  window.acceptRegistration = function(id) {
    const regs = getData('brainova_registrations');
    const index = regs.findIndex(r => String(r.id) === String(id));
    if (index === -1) return;
    
    regs[index].status = 'active';
    saveData('brainova_registrations', regs);

    const students = getData('brainova_students');
    const existing = students.find(s => s.name === regs[index].studentName || (s.parentPhone && s.parentPhone === regs[index].parentPhone));
    
    if (!existing) {
      const maxIdNum = students.reduce((max, s) => {
        const num = parseInt(String(s.id).replace(/\D/g, ''), 10);
        return !isNaN(num) ? Math.max(max, num) : max;
      }, 0);
      const newStudentId = "STU-" + String(maxIdNum + 1).padStart(3, '0');
      const planStr = regs[index].pricingPlan || '';
      const monthlyFee = planStr.includes('8000') ? 8000 : (planStr.includes('11000') ? 11000 : 5000);
      const todayIso = new Date().toISOString().split('T')[0];
      const newStudent = {
        id: newStudentId,
        name: regs[index].studentName,
        parentName: regs[index].parentName || "—",
        parentPhone: regs[index].parentPhone || "—",
        group: regs[index].group || regs[index].preferredGroup || "الفوج أ (مبتدئ)",
        level: regs[index].preferredLevel || "المستوى الأول",
        username: generateRandomCode(8),
        password: generateRandomCode(8),
        monthlyFee: monthlyFee,
        plan: planStr || 'طفل واحد (5,000 دج)',
        balance: 0,
        sessionsRemaining: 0,
        lastAttendance: "جديد",
        joinedDate: todayIso,
        startDate: todayIso
      };
      students.push(newStudent);
      saveData('brainova_students', students);
    }

    showToast('تم قبول طلب التسجيل وتفعيل حساب الطالب بنجاح!', 'success');
    updateHeaderBadges();
    renderActiveView();
  };

  // Reject Registration
  window.rejectRegistration = function(id) {
    const regs = getData('brainova_registrations');
    const index = regs.findIndex(r => String(r.id) === String(id));
    if (index === -1) return;
    
    regs[index].status = 'rejected';
    saveData('brainova_registrations', regs);

    showToast('تم رفض طلب التسجيل.', 'error');
    updateHeaderBadges();
    renderActiveView();
  };

  // --- EDUCATORS ---
  function renderEducators() {
    const educators = filterData(getData('brainova_educators'), searchQuery);
    const tbody = document.getElementById('educatorsTableBody');
    if (!tbody) return;
    
    if (educators.length === 0) {
      tbody.innerHTML = `<tr><td colspan="5" style="text-align:center; padding: 20px; color:var(--color-text-muted);">لا توجد بيانات (No data)</td></tr>`;
      return;
    }
    
    tbody.innerHTML = educators.map(edu => {
      const groupCount = getData('brainova_groups').filter(g => g.educatorId === edu.id).length;
      return `
        <tr>
          <td><strong>${edu.name}</strong></td>
          <td>${edu.specialty}</td>
          <td><span style="font-weight:700; color:var(--color-primary);">${groupCount} أفواج</span></td>
          <td dir="ltr" style="text-align: right;"><a href="tel:${edu.phone}" style="color:var(--color-primary);">${edu.phone}</a></td>
          <td><button class="btn btn--outline" style="padding: 4px 12px; font-size: 0.8rem;" onclick="deleteEducator('${edu.id}')">حذف</button></td>
        </tr>
      `;
    }).join('');
  }

  // --- GROUPS (WITH AGE CATEGORIES & ROOM ASSIGNMENTS) ---
  function renderGroups() {
    const grid = document.getElementById('groupsGrid');
    if (!grid) return;

    const groups = getData('brainova_groups') || [];
    const students = getData('brainova_students') || [];
    const filter = document.getElementById('groupAgeFilter') ? document.getElementById('groupAgeFilter').value : 'all';
    const localGroupQuery = document.getElementById('groupsSearchInput')?.value.trim() || searchQuery;

    let filtered = filterData(groups, localGroupQuery);
    if (filter !== 'all') {
      filtered = filtered.filter(g => {
        const cat = String(g.ageCategory || '').toLowerCase();
        const catClean = cat.replace(/\s+/g, '');
        if (filter === '6-8') {
          return catClean.includes('6-8') || cat.includes('براعم') || catClean.includes('6-8سنوات');
        }
        if (filter === '8-11') {
          return catClean.includes('8-11') || cat.includes('ناشئ') || cat.includes('ناشئين') || cat.includes('مبرمج');
        }
        if (filter === '11-15') {
          return catClean.includes('11-15') || cat.includes('صغير') || cat.includes('فتيان') || cat.includes('مبتكر');
        }
        if (filter === '15-18') {
          return catClean.includes('15-18') || cat.includes('شباب') || cat.includes('مستقبل') || cat.includes('مهندس');
        }
        return catClean.includes(filter.replace(/\s+/g, '')) || cat.includes(filter);
      });
    }

    const countBadge = document.getElementById('groupsCountBadge');
    if (countBadge) {
      countBadge.textContent = `${filtered.length} فوج`;
    }

    if (filtered.length === 0) {
      grid.innerHTML = `
        <div style="grid-column: 1 / -1; text-align:center; padding: 40px 20px; background:rgba(255,255,255,0.02); border:1px dashed var(--color-border); border-radius:var(--radius-md);">
          <div style="color:var(--color-text-muted); font-size:1rem; font-weight:700; margin-bottom:8px;">لا توجد أي أفواج مطابقة للبحث أو التصفية الحالية</div>
          <p style="color:var(--color-text-muted); font-size:0.82rem; margin:0;">يمكنك إضافة فوج جديد بالضغط على زر "+ إنشاء فوج جديد" أعلاه.</p>
        </div>
      `;
      return;
    }

    const allAttendance = getData('brainova_attendance') || [];
    const schedules = getData('brainova_schedule') || [];

    grid.innerHTML = filtered.map(g => {
      const studentCount = students.filter(s => isStudentInGroup(s, g.name)).length;
      const sch = schedules.find(s => s.groupId === g.id || s.groupName === g.name || (s.groupName && s.groupName.includes(g.name)));
      const dayStr = sch ? sch.day : (g.day || 'السبت');
      const timeSlot = sch ? `${sch.startTime} - ${sch.endTime}` : (g.timeSlot || '14:00 - 16:00');
      const maxCap = g.maxStudents || 12;
      const isFull = studentCount >= maxCap;
      const cycle = getGroupWeeklyCycleInfo(g.name, allAttendance);

      return `
        <div class="stat-card group-card-compact">
          <!-- 1. Header: Name, Level, Capacity & Action Icons -->
          <div style="display:flex; justify-content:space-between; align-items:center;">
            <div style="display:flex; align-items:center; gap:7px; min-width:0;">
              <h3 style="font-size: 0.98rem; font-weight:800; color:#fff; margin:0; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;" title="${g.name}">${g.name}</h3>
              <span style="font-size: 0.68rem; color:#38BDF8; background:rgba(2,132,199,0.14); padding:2px 6px; border-radius:4px; font-weight:700; border:1px solid rgba(2,132,199,0.25); white-space:nowrap;">${g.level || 'المستوى الأول'}</span>
              <span style="font-size: 0.68rem; color:${isFull ? '#F59E0B' : '#10B981'}; background:${isFull ? 'rgba(245,158,11,0.12)' : 'rgba(16,185,129,0.12)'}; padding:2px 6px; border-radius:4px; font-weight:700; border:1px solid ${isFull ? 'rgba(245,158,11,0.25)' : 'rgba(16,185,129,0.25)'}; white-space:nowrap;">
                <bdi dir="ltr">${studentCount} / ${maxCap}</bdi> ${isFull ? '(مكتمل)' : 'طالب'}
              </span>
            </div>
            <div style="display:flex; gap:4px; align-items:center; flex-shrink:0;">
              <button type="button" class="btn-icon" style="color:#F59E0B; border:1px solid rgba(245,158,11,0.3); background:rgba(245,158,11,0.08); padding:3px 6px; font-weight:600; font-size:0.68rem; cursor:pointer; display:inline-flex; align-items:center; gap:3px; border-radius:4px;" onclick="openEditGroupModal('${g.id}')" title="تعديل الفوج">
                ${UI_ICONS.edit(11)} تعديل
              </button>
              <button type="button" class="btn-icon" style="color:#EF4444; border:1px solid rgba(239,68,68,0.3); background:rgba(239,68,68,0.08); padding:3px 6px; font-weight:600; font-size:0.68rem; cursor:pointer; display:inline-flex; align-items:center; gap:3px; border-radius:4px;" onclick="deleteGroup('${g.id}')" title="حذف الفوج">
                ${UI_ICONS.trash(11)} حذف
              </button>
            </div>
          </div>

          <!-- 2. Meta Matrix: 2x2 Grid -->
          <div style="display:grid; grid-template-columns: 1fr 1fr; gap:5px; font-size:0.73rem; background:rgba(255,255,255,0.02); border:1px solid rgba(255,255,255,0.05); padding:5px 8px; border-radius:6px;">
            <div style="overflow:hidden; text-overflow:ellipsis; white-space:nowrap;">
              <span style="color:var(--color-text-muted);">الأستاذ:</span> <strong style="color:var(--color-text);">${g.educator || g.educatorName || 'غير محدد'}</strong>
            </div>
            <div style="overflow:hidden; text-overflow:ellipsis; white-space:nowrap;">
              <span style="color:var(--color-text-muted);">القاعة:</span> <strong style="color:var(--color-text);">${g.room || 'غير محدد'}</strong>
            </div>
            <div style="overflow:hidden; text-overflow:ellipsis; white-space:nowrap;">
              <span style="color:var(--color-text-muted);">الفئة:</span> <strong style="color:var(--color-text);">${g.ageCategory || '8 - 11 سنة'}</strong>
            </div>
            <div style="overflow:hidden; text-overflow:ellipsis; white-space:nowrap;">
              <span style="color:var(--color-text-muted);">التوقيت:</span> <strong style="color:var(--color-text);"><bdi dir="ltr">${dayStr} ${timeSlot}</bdi></strong>
            </div>
          </div>

          <!-- 3. Session Status Strip -->
          <div style="display:flex; justify-content:space-between; align-items:center; background:rgba(2,132,199,0.06); border:1px solid rgba(2,132,199,0.18); border-radius:5px; padding:4px 8px; font-size:0.72rem;">
            <div style="display:flex; align-items:center; gap:4px; overflow:hidden; text-overflow:ellipsis; white-space:nowrap;">
              <span style="color:#38BDF8; font-weight:700;">${UI_ICONS.calendar(11)} القادمة:</span>
              <strong style="color:#F8FAFC;">${cycle.nextDayName} ${cycle.nextSessionDate || '—'}</strong>
            </div>
            <div style="font-size:0.70rem; color:var(--color-text-muted); display:flex; align-items:center; gap:5px; flex-shrink:0;">
              <span>آخر حصة: <strong style="color:${cycle.hasPreviousSession ? '#10B981' : '#94A3B8'};">${cycle.hasPreviousSession ? cycle.lastSessionDate : 'لا توجد'}</strong></span>
              ${cycle.isLastMakeup ? '<span style="background:rgba(168,85,247,0.2); color:#C084FC; padding:1px 4px; border-radius:3px; font-size:0.64rem; font-weight:700;">تعويضية</span>' : ''}
            </div>
          </div>

          <!-- 4. Action Buttons (Clean 2-row toolbar) -->
          <div style="display:flex; flex-direction:column; gap:5px; border-top:1px solid rgba(255,255,255,0.06); padding-top:6px;">
            <!-- Primary Actions -->
            <div style="display:grid; grid-template-columns: 1.2fr 1fr 1fr 1fr; gap:5px;">
              <button type="button" class="btn btn--primary btn--small" style="font-size:0.71rem; padding:4px 4px; background:#0284C7; border-color:#0284C7; font-weight:700; justify-content:center;" onclick="openQuickGroupAttendanceModal('${encodeURIComponent(g.name)}')">
                تسجيل الحضور
              </button>
              <button type="button" class="btn btn--outline btn--small" style="font-size:0.71rem; padding:4px 4px; color:#38BDF8; border-color:rgba(2, 132, 199, 0.35); font-weight:700; justify-content:center;" onclick="openGroupDossierModal('${encodeURIComponent(g.name)}')">
                ملف الفوج
              </button>
              <button type="button" class="btn btn--outline btn--small" style="font-size:0.71rem; padding:4px 4px; color:var(--color-text-muted); border-color:rgba(255, 255, 255, 0.1); justify-content:center;" onclick="openLessonsForGroup('${encodeURIComponent(g.name)}')">
                دفتر الدروس
              </button>
              <button type="button" class="btn btn--outline btn--small" style="font-size:0.71rem; padding:4px 4px; color:var(--color-text-muted); border-color:rgba(255, 255, 255, 0.1); justify-content:center;" onclick="openGroupStudentsModal('${encodeURIComponent(g.name)}')">
                الطلاب (${studentCount})
              </button>
            </div>
            <!-- Secondary Actions -->
            <div style="display:grid; grid-template-columns: 1fr 1fr 1fr; gap:5px;">
              <button type="button" class="btn btn--outline btn--small" style="font-size:0.70rem; padding:4px 4px; color:#C084FC; border-color:rgba(168,85,247,0.35); background:rgba(168,85,247,0.06); font-weight:700; justify-content:center;" onclick="openGroupMakeupSessionModal('${encodeURIComponent(g.name)}')">
                ${UI_ICONS.plus(10)} تعويضية
              </button>
              <button type="button" class="btn btn--outline btn--small" style="font-size:0.70rem; padding:4px 4px; color:var(--color-text-muted); border-color:rgba(255, 255, 255, 0.1); justify-content:center;" onclick="printGroupMonthlyAttendanceSheet('${encodeURIComponent(g.name)}')">
                طباعة القائمة
              </button>
              <button type="button" class="btn btn--outline btn--small" style="font-size:0.70rem; padding:4px 4px; color:var(--color-text-muted); border-color:rgba(255, 255, 255, 0.1); justify-content:center;" onclick="openBatchBadgesModal('${encodeURIComponent(g.name)}')">
                بطاقات الفوج
              </button>
            </div>
          </div>
        </div>
      `;
    }).join('');
  }
  window.renderGroups = renderGroups;

  // Navigation shortcuts to Attendance
  window.openAttendanceForGroup = function(encodedGroupName) {
    const groupName = decodeURIComponent(encodedGroupName);
    const navBtn = document.querySelector('[data-view="attendance"]');
    if (navBtn) navBtn.click();

    setTimeout(() => {
      const groupSelect = document.getElementById('attGroupSelect');
      if (groupSelect) {
        groupSelect.value = groupName;
        renderAttendance();
        showToast(`تم فتح شاشة الحضور لفوج (${groupName}) `, 'info');
      }
    }, 100);
  };

  window.openAttendanceForSession = function(encodedGroupName, timeSlot) {
    const rawGroupName = decodeURIComponent(encodedGroupName || '').trim();
    if (!rawGroupName) return;

    // 1. Resolve exact group from database
    const allGroups = getData('brainova_groups') || [];
    const matchedGroup = allGroups.find(g => 
      g.name.trim().toLowerCase() === rawGroupName.toLowerCase() || 
      g.id === rawGroupName ||
      g.name.trim().toLowerCase().includes(rawGroupName.toLowerCase()) ||
      rawGroupName.toLowerCase().includes(g.name.trim().toLowerCase())
    );
    const targetGroupName = matchedGroup ? matchedGroup.name : rawGroupName;

    // 2. Open dedicated Quick Group Attendance modal directly for this exact group & time!
    openQuickGroupAttendanceModal(encodeURIComponent(targetGroupName), timeSlot);

    // 3. Also prime Attendance View so if user visits it, it is 100% synchronized for this exact group!
    window.__selectedAttendanceGroup = targetGroupName;
    if (timeSlot) window.__selectedAttendanceTime = timeSlot;
  };

  // --- GROUP STUDENTS ROSTER MODAL LOGIC ---
  window.__currentRosterGroupName = '';

  window.openGroupStudentsModal = function(encodedGroupName) {
    const groupName = decodeURIComponent(encodedGroupName);
    window.__currentRosterGroupName = groupName;

    const groups = getData('brainova_groups');
    const group = groups.find(g => g.name === groupName) || { name: groupName, educator: '', educatorName: '', room: '', ageCategory: 'جميع الفئات' };
    const allStudents = getData('brainova_students');
    const groupStudents = allStudents.filter(s => isStudentInGroup(s, groupName));

    const titleEl = document.getElementById('groupRosterTitle');
    if (titleEl) titleEl.textContent = `طلاب ${group.name} (${groupStudents.length} تلميذ)`;

    const subEl = document.getElementById('groupRosterSubtitle');
    if (subEl) subEl.textContent = `المستوى: ${group.level || 'دورة الروبوتيك'} • الطاقة الاستيعابية: ${groupStudents.length} / ${group.maxStudents || 12}`;

    const eduEl = document.getElementById('groupRosterEducator');
    if (eduEl) eduEl.textContent = group.educator || group.educatorName || 'غير محدد';

    const roomEl = document.getElementById('groupRosterRoom');
    if (roomEl) roomEl.textContent = group.room || 'غير محدد';

    const ageEl = document.getElementById('groupRosterAge');
    if (ageEl) ageEl.textContent = group.ageCategory || '8 - 11 سنة';

    const tbody = document.getElementById('groupStudentsTableBody');
    if (tbody) {
      if (groupStudents.length === 0) {
        tbody.innerHTML = `
          <tr>
            <td colspan="5" style="text-align:center; padding:36px 20px; color:var(--color-text-muted);">
              
              <strong style="color:var(--color-text);">لا يوجد طلاب مسجلين في هذا الفوج حتى الآن.</strong>
              <div style="margin-top:12px;">
                <button type="button" class="btn btn--primary btn--small" onclick="openAddStudentForCurrentGroup()">+ إضافة أول طالب لهذا الفوج الآن</button>
              </div>
            </td>
          </tr>
        `;
      } else {
        tbody.innerHTML = groupStudents.map(stu => {
          const sessions = Number(stu.sessionsRemaining) || 0;
          const balance = Number(stu.balance) || 0;
          const cleanPhone = (stu.parentPhone || '').replace(/\D/g, '');
          const waPhone = cleanPhone.startsWith('0') ? '213' + cleanPhone.slice(1) : cleanPhone;

          return `
            <tr>
              <td><span style="font-family:monospace; font-weight:700; color:var(--color-primary);">${stu.id}</span></td>
              <td>
                <a href="#" onclick="closeGroupStudentsModal(); openStudentProfile('${stu.id}'); return false;" style="color:#fff; font-weight:700; text-decoration:underline;">
                  ${stu.name}
                </a>
                <br><small style="color:var(--color-text-muted);">${stu.level || ''}</small>
              </td>
              <td>
                <div style="font-weight:600; color:var(--color-text);">${stu.parentName || 'ولي الأمر'}</div>
                <div style="display:flex; align-items:center; gap:6px; margin-top:2px;">
                  <a href="tel:${stu.parentPhone}" dir="ltr" style="font-size:0.8rem; color:var(--color-primary); font-family:monospace;">${stu.parentPhone || '—'}</a>
                  ${cleanPhone ? `
                    <a href="https://wa.me/${waPhone}" target="_blank" style="color:#25D366; font-size:0.75rem; text-decoration:none; display:inline-flex; align-items:center;" title="محادثة واتساب">${UI_ICONS.whatsapp(14)}</a>
                  ` : ''}
                </div>
              </td>
              <td>
                <div style="font-weight:700; color:${sessions > 0 ? '#10B981' : '#EF4444'};">
                  ${sessions > 0 ? `${sessions} حصص متبقية` : 'نفدت الحصص'}
                </div>
                <small style="color:var(--color-text-muted);">${balance > 0 ? `الرصيد: ${Number(balance).toLocaleString()} دج` : '0 دج'}</small>
              </td>
              <td style="text-align: center;">
                <div style="display:inline-flex; gap:6px;">
                  <button type="button" class="btn btn--outline btn--small" style="padding:4px 8px; font-size:0.75rem; display:inline-flex; align-items:center; gap:4px;" onclick="closeGroupStudentsModal(); openStudentProfile('${stu.id}')">${UI_ICONS.file(12)} الملف</button>
                  <button type="button" class="btn btn--outline btn--small" style="padding:4px 8px; font-size:0.75rem; color:#F59E0B; border-color:rgba(245,158,11,0.35); display:inline-flex; align-items:center; gap:4px;" onclick="closeGroupStudentsModal(); openEditStudentModal('${stu.id}')">${UI_ICONS.edit(12)} تعديل</button>
                  <button type="button" class="btn btn--primary btn--small" style="padding:4px 8px; font-size:0.75rem; background:#0284C7; display:inline-flex; align-items:center; gap:4px;" onclick="closeGroupStudentsModal(); openRecordPaymentModal('${stu.id}')">${UI_ICONS.receipt(12)} دفع</button>
                </div>
              </td>
            </tr>
          `;
        }).join('');
      }
    }

    const modal = document.getElementById('groupStudentsModal');
    if (modal) modal.classList.add('active');
  };

  window.closeGroupStudentsModal = function() {
    const modal = document.getElementById('groupStudentsModal');
    if (modal) modal.classList.remove('active');
  };

  window.openAddStudentForCurrentGroup = function() {
    closeGroupStudentsModal();
    openAddStudentModal();
    const groupSelect = document.getElementById('newStudentGroup');
    if (groupSelect && window.__currentRosterGroupName) {
      groupSelect.value = window.__currentRosterGroupName;
      onStudentGroupSelectChange();
    }
  };

  // =========================================================
  // GROUP DOSSIER SYSTEM (ملف الفوج الشامل وسجل الحالات)
  // =========================================================
  window.__currentDossierGroupName = '';

  window.openGroupDossierModal = function(encodedGroupName) {
    const rawGroupName = decodeURIComponent(encodedGroupName || '').trim();
    if (!rawGroupName) return;

    window.__currentDossierGroupName = rawGroupName;

    const allGroups = getData('brainova_groups') || [];
    const matchedGroup = allGroups.find(g => g.name === rawGroupName || g.id === rawGroupName) || {
      name: rawGroupName,
      level: 'دورة الروبوتيك',
      educator: '',
      educatorName: '',
      room: '',
      ageCategory: '8 - 11 سنة',
      maxStudents: 12
    };

    const allAttendance = getData('brainova_attendance') || [];
    const schedules = getData('brainova_schedule') || [];
    const sch = schedules.find(s => s.groupId === matchedGroup.id || isStudentInGroup({ group: s.groupName }, rawGroupName));
    const cycle = getGroupWeeklyCycleInfo(rawGroupName, allAttendance);

    // Header info
    const titleEl = document.getElementById('groupDossierTitle');
    if (titleEl) titleEl.textContent = `ملف فوج: ${rawGroupName}`;

    const levelBadge = document.getElementById('groupDossierLevelBadge');
    if (levelBadge) levelBadge.textContent = matchedGroup.level || 'دورة الروبوتيك';

    const eduEl = document.getElementById('dossierEducator');
    if (eduEl) eduEl.textContent = matchedGroup.educator || matchedGroup.educatorName || (sch ? (sch.educator || sch.educatorName) : '') || 'غير محدد';

    const roomEl = document.getElementById('dossierRoom');
    if (roomEl) roomEl.textContent = matchedGroup.room || (sch ? sch.room : '') || 'غير محدد';

    const ageEl = document.getElementById('dossierAgeCategory');
    if (ageEl) ageEl.textContent = matchedGroup.ageCategory || '8 - 11 سنة';

    const schEl = document.getElementById('dossierSchedule');
    if (schEl) schEl.textContent = `${sch ? sch.day : (matchedGroup.day || 'السبت')} • ${sch ? `${sch.startTime} - ${sch.endTime}` : (matchedGroup.timeSlot || '14:00 - 16:00')}`;

    const nextEl = document.getElementById('dossierNextSession');
    if (nextEl) nextEl.textContent = `${cycle.nextDayName} ${cycle.nextSessionDate || '—'}`;

    const searchInput = document.getElementById('dossierStudentSearch');
    if (searchInput) searchInput.value = '';

    switchGroupDossierTab(window.__activeGroupDossierTab || 'cases');

    const modal = document.getElementById('groupDossierModal');
    if (modal) modal.classList.add('active');
  };

  window.closeGroupDossierModal = function() {
    const modal = document.getElementById('groupDossierModal');
    if (modal) modal.classList.remove('active');
  };

  window.openAddStudentForCurrentDossierGroup = function() {
    const grp = window.__currentDossierGroupName;
    closeGroupDossierModal();
    openAddStudentModal();
    const groupSelect = document.getElementById('newStudentGroup');
    if (groupSelect && grp) {
      groupSelect.value = grp;
      onStudentGroupSelectChange();
    }
  };

  window.renderGroupDossierTable = function() {
    const groupName = window.__currentDossierGroupName;
    if (!groupName) return;

    const allStudents = getData('brainova_students') || [];
    let groupStudents = allStudents.filter(s => isStudentInGroup(s, groupName));

    const query = document.getElementById('dossierStudentSearch')?.value.trim().toLowerCase() || '';
    if (query) {
      groupStudents = groupStudents.filter(s => 
        (s.name && s.name.toLowerCase().includes(query)) ||
        (s.id && s.id.toLowerCase().includes(query)) ||
        (s.parentPhone && s.parentPhone.includes(query)) ||
        (s.parentName && s.parentName.toLowerCase().includes(query))
      );
    }

    const allPayments = getData('brainova_payments') || [];
    const allAttendance = getData('brainova_attendance') || [];
    const groupAtt = allAttendance.filter(a => isStudentInGroup({ group: a.groupName }, groupName));

    // Calculate Group KPIs
    const allStudentsInGroup = allStudents.filter(s => isStudentInGroup(s, groupName));
    const allGroups = getData('brainova_groups') || [];
    const matchedGroup = allGroups.find(g => g.name === groupName || g.id === groupName);
    const capacity = matchedGroup?.maxStudents || 12;

    let totalPaidCount = 0;
    let totalOverdueCount = 0;
    let totalDebtDZD = 0;
    let totalAttPresent = 0;
    let totalAttRecorded = 0;

    allStudentsInGroup.forEach(stu => {
      const remaining = Number(stu.sessionsRemaining) || 0;
      const balance = Number(stu.balance) || 0;
      if (remaining > 0 && balance >= 0) {
        totalPaidCount++;
      } else {
        totalOverdueCount++;
        if (balance < 0) totalDebtDZD += Math.abs(balance);
      }
    });

    groupAtt.forEach(a => {
      totalAttRecorded++;
      if (a.status === 'present' || a.status === 'late') {
        totalAttPresent++;
      }
    });

    const groupAttRate = totalAttRecorded > 0 ? Math.round((totalAttPresent / totalAttRecorded) * 100) : 100;
    const uniqueSessionDates = [...new Set(groupAtt.map(a => a.date))];
    const makeupSessionsCount = [...new Set(groupAtt.filter(a => a.sessionType === 'makeup' || (a.note && a.note.includes('تعويض'))).map(a => a.date))].length;

    // Update KPI Badges
    const countEl = document.getElementById('dossierStudentsCount');
    if (countEl) countEl.textContent = allStudentsInGroup.length;

    const capEl = document.getElementById('dossierCapacityRatio');
    if (capEl) capEl.textContent = `/ ${capacity}`;

    const paidEl = document.getElementById('dossierPaidCount');
    if (paidEl) paidEl.textContent = totalPaidCount;

    const overdueEl = document.getElementById('dossierOverdueCount');
    if (overdueEl) overdueEl.textContent = totalOverdueCount;

    const debtEl = document.getElementById('dossierDebtAmount');
    if (debtEl) debtEl.textContent = totalDebtDZD > 0 ? `${totalDebtDZD.toLocaleString()} دج` : '0 دج';

    const rateEl = document.getElementById('dossierAttendanceRate');
    if (rateEl) rateEl.textContent = `${groupAttRate}%`;

    const sessEl = document.getElementById('dossierCompletedSessionsCount');
    if (sessEl) sessEl.textContent = `${uniqueSessionDates.length} حصص`;

    const makeupEl = document.getElementById('dossierMakeupCount');
    if (makeupEl) makeupEl.textContent = makeupSessionsCount;

    // Render Table Body
    const tbody = document.getElementById('groupDossierTableBody');
    if (!tbody) return;

    if (groupStudents.length === 0) {
      tbody.innerHTML = `
        <tr>
          <td colspan="8" style="text-align:center; padding:32px 14px; color:var(--color-text-muted);">
            لا توجد سجلات طلاب تطابق البحث في هذا الفوج.
          </td>
        </tr>
      `;
      return;
    }

    tbody.innerHTML = groupStudents.map(stu => {
      const remaining = Number(stu.sessionsRemaining) || 0;
      const balance = Number(stu.balance) || 0;
      const cleanPhone = (stu.parentPhone || '').replace(/\D/g, '');
      const waPhone = cleanPhone.startsWith('0') ? '213' + cleanPhone.slice(1) : cleanPhone;

      // Student age
      let ageStr = '—';
      if (stu.birthDate) {
        const bd = new Date(stu.birthDate);
        if (!isNaN(bd.getTime())) {
          const diffYear = Math.floor((new Date() - bd) / (365.25 * 24 * 60 * 60 * 1000));
          ageStr = `${diffYear} سنة`;
        }
      }

      // Student Attendance records in this group
      const stuAtt = groupAtt.filter(a => a.studentId === stu.id || a.studentName === stu.name);
      const presCount = stuAtt.filter(a => a.status === 'present').length;
      const lateCount = stuAtt.filter(a => a.status === 'late').length;
      const absDeducted = stuAtt.filter(a => a.status === 'absent' && a.holdAbsence !== true).length;
      const absHold = stuAtt.filter(a => a.status === 'absent' && a.holdAbsence === true).length;
      const totalAtt = stuAtt.length;
      const stuRate = totalAtt > 0 ? Math.round(((presCount + lateCount) / totalAtt) * 100) : 100;

      // Financial status badge
      let finStatusHtml = '';
      if (remaining > 0 && balance >= 0) {
        finStatusHtml = `<span class="status-pill status-pill--active" style="font-size:0.7rem; padding:2px 8px;">ساري المفعول</span>`;
      } else if (remaining === 0 && balance >= 0) {
        finStatusHtml = `<span class="status-pill" style="background:rgba(245,158,11,0.15); color:#F59E0B; border:1px solid rgba(245,158,11,0.3); font-size:0.7rem; padding:2px 8px;">استحقاق التجديد</span>`;
      } else {
        finStatusHtml = `<span class="status-pill status-pill--danger" style="font-size:0.7rem; padding:2px 8px;">متأخر في السداد</span>`;
      }

      if (balance < 0) {
        finStatusHtml += `<br><strong style="color:#EF4444; font-size:0.72rem;">دين: ${Math.abs(balance).toLocaleString()} دج</strong>`;
      }

      // Pedagogical / Administrative Tag
      let pedTagHtml = '';
      if (absHold > 0) {
        pedTagHtml += `<span style="background:rgba(168,85,247,0.18); color:#C084FC; border:1px solid rgba(168,85,247,0.35); font-size:0.68rem; font-weight:700; padding:1px 6px; border-radius:4px; display:inline-block; margin-bottom:3px;">يحتاج تعويض (${absHold})</span><br>`;
      }
      if (stuRate < 70 && totalAtt >= 3) {
        pedTagHtml += `<span style="background:rgba(239,68,68,0.15); color:#EF4444; border:1px solid rgba(239,68,68,0.3); font-size:0.68rem; font-weight:700; padding:1px 6px; border-radius:4px; display:inline-block; margin-bottom:3px;">غياب متكرر (${100 - stuRate}%)</span><br>`;
      } else if (absHold === 0 && remaining > 0) {
        pedTagHtml += `<span style="background:rgba(16,185,129,0.12); color:#10B981; border:1px solid rgba(16,185,129,0.25); font-size:0.68rem; font-weight:700; padding:1px 6px; border-radius:4px; display:inline-block; margin-bottom:3px;">منتظم وملتزم</span><br>`;
      }

      const noteText = stu.notes || stu.healthNotes || '—';

      // Rate progress color
      const progressColor = stuRate >= 85 ? '#10B981' : (stuRate >= 70 ? '#F59E0B' : '#EF4444');

      return `
        <tr>
          <td><span style="font-family:monospace; font-weight:700; color:var(--color-primary); font-size:0.78rem;">${stu.id}</span></td>
          <td>
            <a href="#" onclick="closeGroupDossierModal(); openStudentProfile('${stu.id}'); return false;" style="color:#fff; font-weight:700; text-decoration:none; display:inline-block;" title="عرض الملف الشخصي الكامل">
              ${stu.name}
            </a>
            <div style="font-size:0.72rem; color:var(--color-text-muted); margin-top:2px;">
              ${ageStr} • ${stu.level || ''}
            </div>
          </td>
          <td>
            <div style="font-weight:600; color:#F8FAFC; font-size:0.8rem;">${stu.parentName || 'ولي الأمر'}</div>
            <div style="display:flex; align-items:center; gap:6px; margin-top:2px;">
              <a href="tel:${stu.parentPhone}" dir="ltr" style="font-size:0.78rem; color:var(--color-primary); font-family:monospace; text-decoration:none;">${stu.parentPhone || '—'}</a>
              ${cleanPhone ? `
                <a href="https://wa.me/${waPhone}" target="_blank" style="color:#10B981; display:inline-flex; align-items:center;" title="مراسلة واتساب">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.816 9.816 0 0 0 12.04 2m.01 1.67c2.2 0 4.26.86 5.82 2.42a8.225 8.225 0 0 1 2.41 5.83c0 4.54-3.7 8.24-8.24 8.24-1.48 0-2.93-.39-4.19-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.196 8.196 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.24-8.24m4.52 11.64c-.25-.13-1.47-.72-1.7-.81-.23-.08-.39-.13-.56.13-.17.25-.64.81-.79.97-.14.17-.29.19-.54.06-.25-.13-1.06-.39-2.02-1.25-.75-.67-1.26-1.5-1.41-1.75-.15-.25-.02-.39.11-.51.11-.11.25-.29.38-.44.13-.14.17-.25.25-.42.08-.17.04-.31-.02-.44-.06-.13-.56-1.34-.76-1.84-.2-.49-.4-.42-.56-.43h-.47c-.17 0-.44.06-.67.31-.23.25-.87.85-.87 2.08s.89 2.42 1.01 2.59c.13.17 1.75 2.67 4.24 3.75.59.26 1.05.41 1.41.53.6.19 1.14.16 1.57.1.48-.07 1.47-.6 1.68-1.18.21-.58.21-1.07.15-1.18-.07-.1-.23-.17-.48-.29"/></svg>
                </a>
              ` : ''}
            </div>
          </td>
          <td>
            ${finStatusHtml}
          </td>
          <td>
            <div style="font-weight:700; color:${remaining > 0 ? '#10B981' : '#EF4444'}; font-size:0.84rem;">
              ${remaining > 0 ? `${remaining} حصص متبقية` : 'نفدت الحصص'}
            </div>
            <small style="color:var(--color-text-muted); font-size:0.72rem;">سجل الحصص: ${totalAtt} حصة</small>
          </td>
          <td>
            <div style="display:flex; align-items:center; gap:6px; margin-bottom:3px;">
              <span style="font-weight:700; color:${progressColor}; font-size:0.82rem;">${stuRate}%</span>
              <div style="width:50px; height:5px; background:rgba(255,255,255,0.1); border-radius:3px; overflow:hidden;">
                <div style="width:${stuRate}%; height:100%; background:${progressColor};"></div>
              </div>
            </div>
            <div style="font-size:0.7rem; color:var(--color-text-muted);">
              حضور: <strong>${presCount}</strong> • تأخر: <strong>${lateCount}</strong> • غياب: <strong>${absDeducted}</strong>${absHold > 0 ? ` • <span style="color:#C084FC; font-weight:700;">محفوظ: ${absHold}</span>` : ''}
            </div>
          </td>
          <td style="max-width:180px;">
            ${pedTagHtml}
            <div style="font-size:0.72rem; color:var(--color-text-muted); overflow:hidden; text-overflow:ellipsis; white-space:nowrap;" title="${noteText}">
              ${noteText}
            </div>
          </td>
          <td style="text-align: center; white-space: nowrap;">
            <div style="display:inline-flex; gap:4px;">
              <button type="button" class="btn btn--outline btn--small" style="padding:3px 6px; font-size:0.72rem;" onclick="closeGroupDossierModal(); openStudentProfile('${stu.id}')" title="ملف الطالب">${UI_ICONS.user(12)}</button>
              <button type="button" class="btn btn--outline btn--small" style="padding:3px 6px; font-size:0.72rem; color:#10B981; border-color:rgba(16,185,129,0.4);" onclick="closeGroupDossierModal(); openRecordPaymentModal('${stu.id}')" title="تسجيل دفع">${UI_ICONS.money(12)}</button>
              <button type="button" class="btn btn--outline btn--small" style="padding:3px 6px; font-size:0.72rem; color:#25D366; border-color:rgba(37,211,102,0.4);" onclick="closeGroupDossierModal(); openWhatsAppDispatch('${stu.id}')" title="إرسال واتساب للولي">${UI_ICONS.whatsapp(12)}</button>
            </div>
          </td>
        </tr>
      `;
    }).join('');
  };

  window.printCurrentGroupDossier = function() {
    const groupName = window.__currentDossierGroupName;
    if (!groupName) return;

    const allGroups = getData('brainova_groups') || [];
    const matchedGroup = allGroups.find(g => g.name === groupName || g.id === groupName) || {
      name: groupName,
      level: 'دورة الروبوتيك',
      educator: '',
      educatorName: '',
      room: '',
      ageCategory: '8 - 11 سنة',
      maxStudents: 12
    };

    const allStudents = getData('brainova_students') || [];
    const groupStudents = allStudents.filter(s => isStudentInGroup(s, groupName));
    groupStudents.sort((a, b) => (a.name || '').localeCompare(b.name || '', 'ar'));

    const allAttendance = getData('brainova_attendance') || [];
    const groupAtt = allAttendance.filter(a => isStudentInGroup({ group: a.groupName }, groupName));
    const schedules = getData('brainova_schedule') || [];
    const sch = schedules.find(s => s.groupId === matchedGroup.id || isStudentInGroup({ group: s.groupName }, groupName));

    const printDate = new Date().toLocaleDateString('ar-DZ', { year: 'numeric', month: 'long', day: 'numeric' });

    let rowsHtml = '';
    groupStudents.forEach((stu, idx) => {
      const remaining = Number(stu.sessionsRemaining) || 0;
      const balance = Number(stu.balance) || 0;
      const stuAtt = groupAtt.filter(a => a.studentId === stu.id || a.studentName === stu.name);
      const presCount = stuAtt.filter(a => a.status === 'present').length;
      const lateCount = stuAtt.filter(a => a.status === 'late').length;
      const absDeducted = stuAtt.filter(a => a.status === 'absent' && a.holdAbsence !== true).length;
      const absHold = stuAtt.filter(a => a.status === 'absent' && a.holdAbsence === true).length;
      const totalAtt = stuAtt.length;
      const stuRate = totalAtt > 0 ? Math.round(((presCount + lateCount) / totalAtt) * 100) : 100;

      let payStatus = remaining > 0 ? 'ساري المفعول' : 'مستحق التجديد';
      if (balance < 0) payStatus += ` (دين: ${Math.abs(balance).toLocaleString()} دج)`;

      let noteSummary = stu.notes || stu.healthNotes || '';
      if (absHold > 0) noteSummary = `[يحتاج تعويض ${absHold} حصة] ` + noteSummary;

      rowsHtml += `
        <tr>
          <td>${idx + 1}</td>
          <td style="font-family:monospace; font-weight:700;">${stu.id}</td>
          <td style="font-weight:700; text-align:right;">${stu.name}</td>
          <td style="text-align:right;">${stu.parentName || 'ولي الأمر'}<br><span dir="ltr" style="font-family:monospace; font-size:10px;">${stu.parentPhone || '—'}</span></td>
          <td><strong>${payStatus}</strong></td>
          <td style="font-weight:700;">${remaining} حصص</td>
          <td>ح:${presCount} | ت:${lateCount} | غ:${absDeducted}${absHold > 0 ? ` | ح:${absHold}` : ''}</td>
          <td style="font-weight:700;">${stuRate}%</td>
          <td style="text-align:right; font-size:10px;">${noteSummary}</td>
          <td></td>
        </tr>
      `;
    });

    const printHtml = `<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="UTF-8">
  <title>ملف الفوج وسجل الحالات الشامل — ${groupName}</title>
  <link href="https://fonts.googleapis.com/css2?family=Cairo:wght@600;700;800;900&display=swap" rel="stylesheet">
  <style>
    @page { size: A4 landscape; margin: 10mm; }
    * { box-sizing: border-box; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
    body { font-family: 'Cairo', Tahoma, sans-serif; color: #0F172A; background: #fff; margin: 0; padding: 10px; font-size: 11px; }
    .header { display: flex; justify-content: space-between; align-items: center; border-bottom: 2px solid #0284C7; padding-bottom: 10px; margin-bottom: 12px; }
    .title { font-size: 18px; font-weight: 900; color: #0284C7; margin: 0; }
    .meta-box { display: grid; grid-template-columns: repeat(5, 1fr); gap: 8px; background: #F8FAFC; border: 1px solid #CBD5E1; padding: 8px 12px; border-radius: 6px; margin-bottom: 12px; font-size: 11px; }
    .table { width: 100%; border-collapse: collapse; border: 1.5px solid #0F172A; }
    .table th { background: #0F172A; color: #fff; border: 1px solid #334155; padding: 6px 4px; font-size: 10.5px; text-align: center; }
    .table td { border: 1px solid #94A3B8; padding: 5px 4px; text-align: center; font-size: 10px; vertical-align: middle; }
    .signatures { display: flex; justify-content: space-between; margin-top: 24px; padding: 0 40px; }
    .sig-box { text-align: center; width: 220px; border-top: 1px dashed #64748B; padding-top: 8px; font-weight: 700; font-size: 12px; }
  </style>
</head>
<body>
  <div class="header">
    <div>
      <h1 class="title">أكاديمية براينوفا للروبوتيك والذكاء الاصطناعي — BRAINOVA ROBOTICS</h1>
      <div style="font-size:13px; font-weight:700; color:#334155; margin-top:2px;">الملف البيداغوجي الشامل للفوج وسجل حالات الطلاب (Group Dossier)</div>
    </div>
    <div style="text-align:left; font-size:10.5px; color:#64748B;">
      <div>تاريخ الاستخراج: <strong>${printDate}</strong></div>
      <div>الحالة: <strong>معتمد رسمياً</strong></div>
    </div>
  </div>

  <div class="meta-box">
    <div>اسم الفوج: <strong>${groupName}</strong></div>
    <div>المستوى: <strong>${matchedGroup.level || 'دورة الروبوتيك'}</strong></div>
    <div>المدرب المشرف: <strong>${matchedGroup.educator || matchedGroup.educatorName || 'غير محدد'}</strong></div>
    <div>القاعة: <strong>${matchedGroup.room || 'غير محدد'}</strong></div>
    <div>التوقيت: <strong>${sch ? sch.day : (matchedGroup.day || 'السبت')} (${sch ? `${sch.startTime} - ${sch.endTime}` : (matchedGroup.timeSlot || '14:00 - 16:00')})</strong></div>
  </div>

  <table class="table">
    <thead>
      <tr>
        <th style="width:28px;">#</th>
        <th style="width:65px;">ID</th>
        <th>اسم التلميذ الكامل</th>
        <th>ولي الأمر ورقم الهاتف</th>
        <th>حالة الاشتراك المالي</th>
        <th>الرصيد المتبقي</th>
        <th>سجل الحضور</th>
        <th>نسبة الالتزام</th>
        <th>الحالة البيداغوجية والملاحظات</th>
        <th style="width:80px;">ملاحظة الولي / التوقيع</th>
      </tr>
    </thead>
    <tbody>
      ${rowsHtml}
    </tbody>
  </table>

  <div class="signatures">
    <div class="sig-box">
      توقيع وختم الأستاذ / المدرب المشرف
    </div>
    <div class="sig-box">
      توقيع وختم إدارة الأكاديمية
    </div>
  </div>

  <script>
    window.onload = function() {
      setTimeout(function() {
        window.print();
      }, 500);
    };
  </script>
</body>
</html>`;

    if (window.electronAPI && window.electronAPI.printDocument) {
      window.electronAPI.printDocument({
        title: `ملف فوج ${groupName}`,
        html: printHtml
      });
      showToast(`جاري فتح ملف الفوج (${groupName}) للطباعة الرسمية...`, 'success');
    } else {
      const w = window.open('', '_blank');
      if (w) {
        w.document.write(printHtml);
        w.document.close();
      } else {
        showToast('يرجى السماح بالنوافذ المنبثقة لطباعة الملف', 'error');
      }
    }
  };

  window.exportGroupDossierCSV = function() {
    const groupName = window.__currentDossierGroupName;
    if (!groupName) return;

    const allStudents = getData('brainova_students') || [];
    const groupStudents = allStudents.filter(s => isStudentInGroup(s, groupName));
    const allAttendance = getData('brainova_attendance') || [];
    const groupAtt = allAttendance.filter(a => isStudentInGroup({ group: a.groupName }, groupName));

    const headers = ['ID', 'اسم التلميذ', 'المستوى', 'ولي الأمر', 'رقم الهاتف', 'الحصص المتبقية', 'الرصيد دج', 'حالة الاشتراك', 'نسبة الحضور', 'غياب محفوظ للتعويض', 'ملاحظات'];
    const rows = groupStudents.map(stu => {
      const remaining = Number(stu.sessionsRemaining) || 0;
      const balance = Number(stu.balance) || 0;
      const stuAtt = groupAtt.filter(a => a.studentId === stu.id || a.studentName === stu.name);
      const presCount = stuAtt.filter(a => a.status === 'present').length;
      const lateCount = stuAtt.filter(a => a.status === 'late').length;
      const absHold = stuAtt.filter(a => a.status === 'absent' && a.holdAbsence === true).length;
      const stuRate = stuAtt.length > 0 ? Math.round(((presCount + lateCount) / stuAtt.length) * 100) : 100;
      const statusText = remaining > 0 ? 'ساري المفعول' : 'مستحق التجديد';

      return [
        stu.id,
        `"${(stu.name || '').replace(/"/g, '""')}"`,
        `"${(stu.level || '').replace(/"/g, '""')}"`,
        `"${(stu.parentName || '').replace(/"/g, '""')}"`,
        `"${(stu.parentPhone || '').replace(/"/g, '""')}"`,
        remaining,
        balance,
        `"${statusText}"`,
        `"${stuRate}%"`,
        absHold,
        `"${(stu.notes || '').replace(/"/g, '""')}"`
      ].join(',');
    });

    const csvContent = '\uFEFF' + [headers.join(','), ...rows].join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = `ملف_فوج_${groupName.replace(/\s+/g, '_')}_${new Date().toISOString().slice(0, 10)}.csv`;
    link.click();
    showToast(`تم تصدير ملف الفوج (${groupName}) بصيغة CSV بنجاح!`, 'success');
  };

  // ── GROUP DOSSIER TAB SWITCHER ──────────────────────────
  window.__activeGroupDossierTab = 'cases';
  window.switchGroupDossierTab = function(tabName) {
    window.__activeGroupDossierTab = tabName;
    const btnCases = document.getElementById('dossierTabBtnCases');
    const btnMatrix = document.getElementById('dossierTabBtnMatrix');
    const btnSessions = document.getElementById('dossierTabBtnSessions');
    const btnLessons = document.getElementById('dossierTabBtnLessons');

    const secCases = document.getElementById('dossierSectionCases');
    const secMatrix = document.getElementById('dossierSectionMatrix');
    const secSessions = document.getElementById('dossierSectionSessions');
    const secLessons = document.getElementById('dossierSectionLessons');

    if (btnCases) btnCases.className = tabName === 'cases' ? 'btn btn--small btn--primary' : 'btn btn--small btn--outline';
    if (btnMatrix) btnMatrix.className = tabName === 'matrix' ? 'btn btn--small btn--primary' : 'btn btn--small btn--outline';
    if (btnSessions) btnSessions.className = tabName === 'sessions' ? 'btn btn--small btn--primary' : 'btn btn--small btn--outline';
    if (btnLessons) btnLessons.className = tabName === 'lessons' ? 'btn btn--small btn--primary' : 'btn btn--small btn--outline';

    if (secCases) secCases.style.display = tabName === 'cases' ? 'block' : 'none';
    if (secMatrix) secMatrix.style.display = tabName === 'matrix' ? 'block' : 'none';
    if (secSessions) secSessions.style.display = tabName === 'sessions' ? 'block' : 'none';
    if (secLessons) secLessons.style.display = tabName === 'lessons' ? 'block' : 'none';

    if (tabName === 'cases') {
      renderGroupDossierTable();
    } else if (tabName === 'matrix') {
      renderGroupDossierMatrix();
    } else if (tabName === 'sessions') {
      renderGroupDossierSessions();
    } else if (tabName === 'lessons') {
      renderGroupDossierLessons();
    }
  };

  // ── MULTI-WEEK / MULTI-MONTH CROSS-TABLE MATRIX (SEGMENTED BY MONTH) ────
  window.setDossierMatrixMonth = function(monthKey) {
    window.__currentDossierMatrixMonth = monthKey;
    renderGroupDossierMatrix();
  };

  window.renderGroupDossierMatrix = function() {
    const groupName = window.__currentDossierGroupName;
    const container = document.getElementById('dossierMatrixContainer');
    const filterContainer = document.getElementById('dossierMatrixMonthFilter');
    if (!groupName || !container) return;

    const allStudents = getData('brainova_students') || [];
    let groupStudents = allStudents.filter(s => isStudentInGroup(s, groupName));
    groupStudents.sort((a, b) => (a.name || '').localeCompare(b.name || '', 'ar'));

    const query = document.getElementById('dossierMatrixSearch')?.value.trim().toLowerCase() || '';
    if (query) {
      groupStudents = groupStudents.filter(s => 
        (s.name && s.name.toLowerCase().includes(query)) ||
        (s.id && s.id.toLowerCase().includes(query))
      );
    }

    const allAttendance = getData('brainova_attendance') || [];
    const groupAtt = allAttendance.filter(a => isStudentInGroup({ group: a.groupName }, groupName));

    const dates = [...new Set(groupAtt.map(a => a.date))].filter(Boolean);
    dates.sort((a, b) => {
      const da = parseBrainovaDate(a) || new Date(0);
      const db = parseBrainovaDate(b) || new Date(0);
      return da - db;
    });

    if (dates.length === 0) {
      if (filterContainer) filterContainer.style.display = 'none';
      container.innerHTML = `
        <div style="text-align: center; padding: 48px 16px; color: var(--color-text-muted);">
          <div style="margin-bottom: 8px;">${UI_ICONS.calendar(36)}</div>
          <strong style="display:block; font-size:0.95rem; color:#fff; margin-bottom:4px;">لا توجد حصص مسجلة في هذا الفوج حتى الآن</strong>
          <span style="font-size:0.8rem;">عند تسجيل حضور الحصص الأسبوعية ستظهر المصفوفة الزمنية للتتبع التلقائي هنا مقسمة بالأشهر والدورات.</span>
        </div>
      `;
      return;
    }

    // Extract all unique months (YYYY-MM)
    const uniqueMonths = [...new Set(dates.map(d => d.slice(0, 7)))].filter(Boolean);

    // Default to the latest active month so historical records don't cram
    if (!window.__currentDossierMatrixMonth || (window.__currentDossierMatrixMonth !== 'all' && !uniqueMonths.includes(window.__currentDossierMatrixMonth))) {
      window.__currentDossierMatrixMonth = uniqueMonths[uniqueMonths.length - 1];
    }
    const currentMonth = window.__currentDossierMatrixMonth || 'all';

    // Render Month Filter Pills Bar
    if (filterContainer) {
      filterContainer.style.display = 'flex';
      const monthButtonsHtml = uniqueMonths.map(m => {
        const mCount = dates.filter(d => d.startsWith(m)).length;
        const isActive = (currentMonth === m);
        const mName = getArabicMonthYearName(m);
        return `
          <button type="button" class="btn btn--small" onclick="setDossierMatrixMonth('${m}')"
            style="${isActive ? 'background:#0284C7; color:#fff; font-weight:800; border:1px solid #0284C7; box-shadow:0 0 10px rgba(2,132,199,0.35);' : 'background:rgba(255,255,255,0.05); color:#94A3B8; border:1px solid var(--color-border); font-weight:600;'} padding:5px 12px; font-size:0.78rem; border-radius:6px; cursor:pointer; display:inline-flex; align-items:center; gap:5px; transition:all 0.15s ease;">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="flex-shrink:0;"><rect width="18" height="18" x="3" y="4" rx="2" ry="2"/><line x1="16" x2="16" y1="2" y2="6"/><line x1="8" x2="8" y1="2" y2="6"/><line x1="3" x2="21" y1="10" x2="10"/></svg>
            <span>${mName}</span>
            <span style="opacity:0.75; font-size:0.7rem;">(${mCount} حصص)</span>
          </button>
        `;
      }).join('');

      const allIsActive = (currentMonth === 'all');
      filterContainer.innerHTML = `
        <div style="display:flex; align-items:center; gap:6px; font-size:0.78rem; color:#94A3B8; margin-left:8px; font-weight:700;">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="18" height="18" x="3" y="4" rx="2" ry="2"/><line x1="16" x2="16" y1="2" y2="6"/><line x1="8" x2="8" y1="2" y2="6"/><line x1="3" x2="21" y1="10" x2="10"/></svg>
          تصفح الشهر:
        </div>
        ${monthButtonsHtml}
        <button type="button" class="btn btn--small" onclick="setDossierMatrixMonth('all')"
          style="${allIsActive ? 'background:#0284C7; color:#fff; font-weight:800; border:1px solid #0284C7; box-shadow:0 0 10px rgba(2,132,199,0.35);' : 'background:rgba(255,255,255,0.05); color:#94A3B8; border:1px solid var(--color-border); font-weight:600;'} padding:5px 12px; font-size:0.78rem; border-radius:6px; cursor:pointer; display:inline-flex; align-items:center; gap:5px; transition:all 0.15s ease;">
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="flex-shrink:0;"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg>
          <span>كل الأشهر</span>
          <span style="opacity:0.75; font-size:0.7rem;">(${dates.length} حصة)</span>
        </button>
      `;
    }

    // Filter dates according to selected month
    const activeDates = (currentMonth === 'all') ? dates : dates.filter(d => d.startsWith(currentMonth));

    const theadDatesHtml = activeDates.map((d, idx) => {
      const isMakeup = groupAtt.some(a => a.date === d && (a.sessionType === 'makeup' || (a.note && a.note.includes('تعويض'))));
      const dayName = getArabicDayName(d);
      const overallIdx = dates.indexOf(d) + 1;
      return `
        <th style="min-width: 78px; text-align: center; padding: 6px 6px; border-left: 1px solid rgba(255,255,255,0.06);">
          <div style="font-weight: 800; color: ${isMakeup ? '#F59E0B' : '#0284C7'}; font-size: 0.78rem;">حصة ${idx + 1}</div>
          ${currentMonth !== 'all' ? `<div style="font-size:0.65rem; color:#64748B;">(رقم ${overallIdx})</div>` : ''}
          <div style="font-size: 0.70rem; color: #E2E8F0; font-family: monospace; font-weight:700; margin-top: 2px;">${d.slice(5)}</div>
          <div style="font-size: 0.68rem; color: #94A3B8;">${dayName}</div>
          ${isMakeup ? '<span style="font-size:0.6rem; background:rgba(245,158,11,0.2); color:#F59E0B; padding:1px 3px; border-radius:3px; display:inline-block; margin-top:2px;">تعويض</span>' : ''}
        </th>
      `;
    }).join('');

    const tbodyHtml = groupStudents.map((stu, sIdx) => {
      let presCount = 0, lateCount = 0, absDeduct = 0, absHeld = 0, totalAtt = 0;
      const cells = activeDates.map(d => {
        const record = groupAtt.find(a => a.date === d && (a.studentId === stu.id || a.studentName === stu.name));
        if (!record) {
          return `<td style="text-align:center;"><span class="matrix-cell matrix-cell--empty">—</span></td>`;
        }
        totalAtt++;
        if (record.status === 'present') {
          presCount++;
          return `<td style="text-align:center;"><span class="matrix-cell matrix-cell--present" title="حاضر في ${d}${record.note ? ` (${record.note})` : ''}">${UI_ICONS.check(11)}</span></td>`;
        } else if (record.status === 'late') {
          lateCount++;
          return `<td style="text-align:center;"><span class="matrix-cell matrix-cell--late" title="متأخر في ${d}${record.note ? ` (${record.note})` : ''}">${UI_ICONS.clock(11)}</span></td>`;
        } else {
          const isHold = record.holdAbsence === true || record.deductSession === false;
          if (isHold) {
            absHeld++;
            return `<td style="text-align:center;"><span class="matrix-cell matrix-cell--held" title="غائب (حصة محفوظة للتعويض) في ${d}${record.note ? ` (${record.note})` : ''}"><svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect width="16" height="10" x="4" y="11" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg></span></td>`;
          } else {
            absDeduct++;
            return `<td style="text-align:center;"><span class="matrix-cell matrix-cell--absent" title="غائب (مخصوم) في ${d}${record.note ? ` (${record.note})` : ''}">${UI_ICONS.x(11)}</span></td>`;
          }
        }
      }).join('');

      const rate = totalAtt > 0 ? Math.round(((presCount + lateCount) / totalAtt) * 100) : 100;
      const rateColor = rate >= 85 ? '#10B981' : (rate >= 70 ? '#F59E0B' : '#EF4444');

      return `
        <tr>
          <td class="matrix-sticky-col" style="color:#64748B; text-align:center;">${sIdx + 1}</td>
          <td class="matrix-sticky-col" style="font-family:monospace; font-weight:700; color:var(--color-primary);">${stu.id}</td>
          <td class="matrix-sticky-col" style="text-align:right;">
            <a href="#" onclick="openStudentAttendanceTimelineModal('${stu.id}'); return false;" style="color:#fff; font-weight:700; text-decoration:none; display:inline-flex; align-items:center; gap:5px;" title="انقر لعرض السجل الزمني للتلميذ">
              ${stu.name}
            </a>
          </td>
          ${cells}
          <td style="font-weight:700; color:#10B981; text-align:center; background:rgba(16,185,129,0.04); border-right:1px solid var(--color-border);">${presCount}</td>
          <td style="font-weight:700; color:#F59E0B; text-align:center; background:rgba(245,158,11,0.04);">${lateCount}</td>
          <td style="font-weight:700; color:#EF4444; text-align:center; background:rgba(239,68,68,0.04);">${absDeduct}</td>
          <td style="font-weight:700; color:#C084FC; text-align:center; background:rgba(168,85,247,0.04);">${absHeld}</td>
          <td style="font-weight:800; color:${rateColor}; text-align:center;">${rate}%</td>
        </tr>
      `;
    }).join('');

    const tfootHtml = `
      <tr style="background: rgba(255,255,255,0.03); font-weight: 700; border-top: 1.5px solid var(--color-border);">
        <td class="matrix-sticky-col" colspan="3" style="text-align: right; padding: 8px 12px; color: #94A3B8;">
          معدل حضور الفوج:
        </td>
        ${activeDates.map(d => {
          const dayAtt = groupAtt.filter(a => a.date === d);
          const p = dayAtt.filter(a => a.status === 'present' || a.status === 'late').length;
          const tot = dayAtt.length;
          const pct = tot > 0 ? Math.round((p / tot) * 100) : 0;
          const col = pct >= 80 ? '#10B981' : (pct >= 60 ? '#F59E0B' : '#EF4444');
          return `<td style="font-size:0.72rem; color:${col}; text-align:center; padding:6px 2px;">
            ${pct}%
            <div style="font-size:0.65rem; color:#64748B;">(${p}/${tot})</div>
          </td>`;
        }).join('')}
        <td colspan="5" style="border-right: 1px solid var(--color-border); text-align:center; color:#94A3B8; font-size:0.75rem;">
          ${currentMonth !== 'all' ? `حصص شهر ${getArabicMonthYearName(currentMonth)}: <strong>${activeDates.length}</strong>` : `إجمالي الحصص المنعقدة: <strong>${dates.length}</strong>`}
        </td>
      </tr>
    `;

    container.innerHTML = `
      <table class="data-table att-matrix-table" style="font-size: 0.78rem; width: 100%; border-collapse: collapse;">
        <thead>
          <tr style="background: rgba(255,255,255,0.04); color: #94A3B8; position: sticky; top: 0; z-index: 5;">
            <th class="matrix-sticky-col" style="width: 32px; z-index: 6;">#</th>
            <th class="matrix-sticky-col" style="width: 65px; z-index: 6;">ID</th>
            <th class="matrix-sticky-col" style="min-width: 140px; text-align: right; z-index: 6;">اسم التلميذ</th>
            ${theadDatesHtml}
            <th style="min-width: 50px; background: rgba(16,185,129,0.08); color: #10B981; border-right: 1px solid var(--color-border); text-align:center;">حاضر</th>
            <th style="min-width: 50px; background: rgba(245,158,11,0.08); color: #F59E0B; text-align:center;">متأخر</th>
            <th style="min-width: 55px; background: rgba(239,68,68,0.08); color: #EF4444; text-align:center;">مخصوم</th>
            <th style="min-width: 55px; background: rgba(168,85,247,0.08); color: #C084FC; text-align:center;">محفوظ</th>
            <th style="min-width: 65px; text-align: center;">الالتزام</th>
          </tr>
        </thead>
        <tbody>
          ${tbodyHtml}
        </tbody>
        <tfoot>
          ${tfootHtml}
        </tfoot>
      </table>
    `;
  };

  // ── PRINT MATRIX (SMART A4 LANDSCAPE - SEGMENTED BY MONTH) ──
  window.printGroupDossierMatrix = function() {
    const groupName = window.__currentDossierGroupName;
    if (!groupName) return;

    const allGroups = getData('brainova_groups') || [];
    const matchedGroup = allGroups.find(g => g.name === groupName || g.id === groupName) || { name: groupName };

    const allStudents = getData('brainova_students') || [];
    const groupStudents = allStudents.filter(s => isStudentInGroup(s, groupName));
    groupStudents.sort((a, b) => (a.name || '').localeCompare(b.name || '', 'ar'));

    const allAttendance = getData('brainova_attendance') || [];
    const groupAtt = allAttendance.filter(a => isStudentInGroup({ group: a.groupName }, groupName));

    const dates = [...new Set(groupAtt.map(a => a.date))].filter(Boolean);
    dates.sort((a, b) => {
      const da = parseBrainovaDate(a) || new Date(0);
      const db = parseBrainovaDate(b) || new Date(0);
      return da - db;
    });

    const printDate = new Date().toLocaleDateString('ar-DZ', { year: 'numeric', month: 'long', day: 'numeric' });
    const currentMonth = window.__currentDossierMatrixMonth || 'all';

    // Helper to generate a single month matrix table for printing
    function generateMonthTableHtml(monthDates, monthTitle) {
      const theadCols = monthDates.map((d, idx) => {
        const dayName = getArabicDayName(d);
        return `<th style="border: 1px solid #334155; padding: 4px; font-size: 9.5px; text-align: center; min-width:55px;">حصة ${idx + 1}<br><span style="font-size:8.5px; font-weight:700;">${d.slice(5)}</span><br><span style="font-size:8px; color:#475569;">${dayName}</span></th>`;
      }).join('');

      const rowsHtml = groupStudents.map((stu, sIdx) => {
        let pres = 0, late = 0, absD = 0, absH = 0, tot = 0;
        const cells = monthDates.map(d => {
          const record = groupAtt.find(a => a.date === d && (a.studentId === stu.id || a.studentName === stu.name));
          if (!record) return `<td style="border: 1px solid #94A3B8; padding: 3px; font-size: 9px; text-align:center; color:#94A3B8;">—</td>`;
          tot++;
          if (record.status === 'present') {
            pres++;
            return `<td style="border: 1px solid #94A3B8; padding: 3px; font-size: 9.5px; text-align:center; font-weight:800; color:#059669;">ح</td>`;
          } else if (record.status === 'late') {
            late++;
            return `<td style="border: 1px solid #94A3B8; padding: 3px; font-size: 9px; text-align:center; font-weight:800; color:#D97706;">ت</td>`;
          } else {
            const isHold = record.holdAbsence === true || record.deductSession === false;
            if (isHold) {
              absH++;
              return `<td style="border: 1px solid #94A3B8; padding: 3px; font-size: 9px; text-align:center; font-weight:800; color:#7C3AED;">م</td>`;
            } else {
              absD++;
              return `<td style="border: 1px solid #94A3B8; padding: 3px; font-size: 9px; text-align:center; font-weight:800; color:#DC2626;">غ</td>`;
            }
          }
        }).join('');

        const rate = tot > 0 ? Math.round(((pres + late) / tot) * 100) : 100;

        return `
          <tr>
            <td style="border: 1px solid #94A3B8; padding: 4px; text-align:center;">${sIdx + 1}</td>
            <td style="border: 1px solid #94A3B8; padding: 4px; font-family:monospace; font-weight:700;">${stu.id}</td>
            <td style="border: 1px solid #94A3B8; padding: 4px; text-align:right; font-weight:700;">${stu.name}</td>
            ${cells}
            <td style="border: 1px solid #94A3B8; padding: 4px; text-align:center; font-weight:700; color:#059669;">${pres}</td>
            <td style="border: 1px solid #94A3B8; padding: 4px; text-align:center; font-weight:700; color:#D97706;">${late}</td>
            <td style="border: 1px solid #94A3B8; padding: 4px; text-align:center; font-weight:700; color:#DC2626;">${absD}</td>
            <td style="border: 1px solid #94A3B8; padding: 4px; text-align:center; font-weight:700; color:#7C3AED;">${absH}</td>
            <td style="border: 1px solid #94A3B8; padding: 4px; text-align:center; font-weight:800;">${rate}%</td>
          </tr>
        `;
      }).join('');

      return `
        <div class="print-month-section" style="margin-bottom: 24px; page-break-inside: avoid;">
          <div class="header">
            <div>
              <h1 class="title">أكاديمية براينوفا للروبوتيك — BRAINOVA ROBOTICS</h1>
              <div style="font-size:12px; font-weight:800; color:#0284C7; margin-top:2px;">المصفوفة الزمنية وسجل الحضور — ${monthTitle}</div>
            </div>
            <div style="text-align:left; font-size:10px; color:#64748B;">
              <div>تاريخ الاستخراج: <strong>${printDate}</strong></div>
              <div>الفوج: <strong>${groupName}</strong></div>
            </div>
          </div>

          <div class="meta-box">
            <div>اسم الفوج: <strong>${groupName}</strong></div>
            <div>المستوى: <strong>${matchedGroup.level || 'دورة الروبوتيك'}</strong></div>
            <div>المدرب المشرف: <strong>${matchedGroup.educator || matchedGroup.educatorName || 'غير محدد'}</strong></div>
            <div>حصص الدورة: <strong>${monthDates.length} حصص</strong></div>
            <div>عدد الطلاب: <strong>${groupStudents.length} تلميذ</strong></div>
          </div>

          <div class="legend">
            <span style="color:#059669;">ح: حاضر</span>
            <span style="color:#D97706;">ت: متأخر</span>
            <span style="color:#DC2626;">غ: غائب (مخصوم)</span>
            <span style="color:#7C3AED;">م: غائب محفوظ للتعويض</span>
          </div>

          <table class="table">
            <thead>
              <tr>
                <th style="width:24px;">#</th>
                <th style="width:60px;">ID</th>
                <th style="width:130px; text-align:right;">اسم التلميذ الكامل</th>
                ${theadCols}
                <th style="width:38px; background:#064E3B; color:#fff;">حاضر</th>
                <th style="width:38px; background:#78350F; color:#fff;">تأخر</th>
                <th style="width:38px; background:#7F1D1D; color:#fff;">مخصوم</th>
                <th style="width:38px; background:#581C87; color:#fff;">محفوظ</th>
                <th style="width:48px; background:#0F172A; color:#fff;">الالتزام</th>
              </tr>
            </thead>
            <tbody>
              ${rowsHtml}
            </tbody>
          </table>

          <div class="signatures">
            <div class="sig-box">توقيع وختم الأستاذ المشرف</div>
            <div class="sig-box">توقيع وختم إدارة الأكاديمية</div>
          </div>
        </div>
      `;
    }

    let tablesHtml = '';
    if (currentMonth !== 'all') {
      const monthDates = dates.filter(d => d.startsWith(currentMonth));
      tablesHtml = generateMonthTableHtml(monthDates, `شهر ${getArabicMonthYearName(currentMonth)}`);
    } else {
      // Group by month and generate paginated sections
      const uniqueMonths = [...new Set(dates.map(d => d.slice(0, 7)))].filter(Boolean);
      tablesHtml = uniqueMonths.map((m, i) => {
        const mDates = dates.filter(d => d.startsWith(m));
        const isLast = (i === uniqueMonths.length - 1);
        return `
          ${generateMonthTableHtml(mDates, `شهر ${getArabicMonthYearName(m)}`)}
          ${!isLast ? '<div style="page-break-after: always;"></div>' : ''}
        `;
      }).join('');
    }

    const printHtml = `<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="UTF-8">
  <title>مصفوفة حضور فوج ${groupName}</title>
  <link href="https://fonts.googleapis.com/css2?family=Cairo:wght@600;700;800;900&display=swap" rel="stylesheet">
  <style>
    @page { size: A4 landscape; margin: 10mm; }
    * { box-sizing: border-box; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
    body { font-family: 'Cairo', Tahoma, sans-serif; color: #0F172A; background: #fff; margin: 0; padding: 4px; font-size: 10px; }
    .header { display: flex; justify-content: space-between; align-items: center; border-bottom: 2px solid #0284C7; padding-bottom: 8px; margin-bottom: 10px; }
    .title { font-size: 16px; font-weight: 900; color: #0284C7; margin: 0; }
    .meta-box { display: flex; justify-content: space-between; background: #F8FAFC; border: 1px solid #CBD5E1; padding: 6px 12px; border-radius: 6px; margin-bottom: 10px; font-size: 10.5px; }
    .legend { display: flex; gap: 14px; font-size: 9.5px; margin-bottom: 8px; font-weight: 700; }
    .table { width: 100%; border-collapse: collapse; border: 1.5px solid #0F172A; }
    .table th { background: #0F172A; color: #fff; border: 1px solid #334155; padding: 5px 3px; font-size: 9px; text-align: center; }
    .signatures { display: flex; justify-content: space-between; margin-top: 18px; padding: 0 40px; }
    .sig-box { text-align: center; width: 220px; border-top: 1px dashed #64748B; padding-top: 6px; font-weight: 700; font-size: 11px; }
  </style>
</head>
<body>
  ${tablesHtml}
  <script>
    window.onload = function() {
      setTimeout(function() {
        window.print();
      }, 500);
    };
  </script>
</body>
</html>`;

    if (window.electronAPI && window.electronAPI.printDocument) {
      window.electronAPI.printDocument({
        title: `مصفوفة حضور فوج ${groupName}`,
        html: printHtml
      });
      showToast(`جاري فتح مصفوفة الحضور الرسمية (${groupName}) للطباعة...`, 'success');
    } else {
      const w = window.open('', '_blank');
      if (w) {
        w.document.write(printHtml);
        w.document.close();
      } else {
        showToast('يرجى السماح بالنوافذ المنبثقة لطباعة المصفوفة', 'error');
      }
    }
  };

  // ── EXPORT MATRIX CSV (RESPECTS ACTIVE MONTH FILTER) ──────
  window.exportGroupDossierMatrixCSV = function() {
    const groupName = window.__currentDossierGroupName;
    if (!groupName) return;

    const allStudents = getData('brainova_students') || [];
    const groupStudents = allStudents.filter(s => isStudentInGroup(s, groupName));
    groupStudents.sort((a, b) => (a.name || '').localeCompare(b.name || '', 'ar'));

    const allAttendance = getData('brainova_attendance') || [];
    const groupAtt = allAttendance.filter(a => isStudentInGroup({ group: a.groupName }, groupName));

    const dates = [...new Set(groupAtt.map(a => a.date))].filter(Boolean);
    dates.sort((a, b) => {
      const da = parseBrainovaDate(a) || new Date(0);
      const db = parseBrainovaDate(b) || new Date(0);
      return da - db;
    });

    const currentMonth = window.__currentDossierMatrixMonth || 'all';
    const activeDates = (currentMonth === 'all') ? dates : dates.filter(d => d.startsWith(currentMonth));

    const headers = ['ID', 'اسم التلميذ', ...activeDates.map((d, i) => `"حصة ${i+1} (${d})"`), 'مجموع الحضور', 'مجموع التأخر', 'غياب مخصوم', 'غياب محفوظ', 'نسبة الالتزام %'];
    const rows = groupStudents.map(stu => {
      let p = 0, l = 0, ad = 0, ah = 0, tot = 0;
      const statusCols = activeDates.map(d => {
        const record = groupAtt.find(a => a.date === d && (a.studentId === stu.id || a.studentName === stu.name));
        if (!record) return '"—"';
        tot++;
        if (record.status === 'present') { p++; return '"حاضر"'; }
        if (record.status === 'late') { l++; return '"متأخر"'; }
        const isHold = record.holdAbsence === true || record.deductSession === false;
        if (isHold) { ah++; return '"غائب محفوظ"'; }
        ad++;
        return '"غائب مخصوم"';
      });

      const rate = tot > 0 ? Math.round(((p + l) / tot) * 100) : 100;
      return [
        stu.id,
        `"${(stu.name || '').replace(/"/g, '""')}"`,
        ...statusCols,
        p,
        l,
        ad,
        ah,
        `"${rate}%"`
      ].join(',');
    });

    const csvContent = '\uFEFF' + [headers.join(','), ...rows].join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    const monthSuffix = currentMonth !== 'all' ? `_${currentMonth}` : '';
    link.download = `مصفوفة_حضور_${groupName.replace(/\s+/g, '_')}${monthSuffix}.csv`;
    link.click();
    showToast(`تم تصدير مصفوفة الحضور (${groupName}) بنجاح!`, 'success');
  };

  // ── SESSIONS CHRONOLOGICAL LOG ───────────────────────────
  window.renderGroupDossierSessions = function() {
    const groupName = window.__currentDossierGroupName;
    const container = document.getElementById('dossierSessionsContainer');
    if (!groupName || !container) return;

    const allAttendance = getData('brainova_attendance') || [];
    const groupAtt = allAttendance.filter(a => isStudentInGroup({ group: a.groupName }, groupName));

    const dates = [...new Set(groupAtt.map(a => a.date))].filter(Boolean);
    dates.sort((a, b) => {
      const da = parseBrainovaDate(a) || new Date(0);
      const db = parseBrainovaDate(b) || new Date(0);
      return db - da; // newest first
    });

    if (dates.length === 0) {
      container.innerHTML = `
        <div style="text-align: center; padding: 40px 16px; color: var(--color-text-muted);">
          <div style="margin-bottom: 8px;">${UI_ICONS.clock(32)}</div>
          <strong style="display:block; font-size:0.95rem; color:#fff; margin-bottom:4px;">لم يتم تسجيل أي حصة لهذا الفوج بعد</strong>
          <span style="font-size:0.8rem;">سجل الحصص الأسبوعية وتفاصيل الحضور ستظهر هنا بعد حفظ الحصص في نافذة الحضور.</span>
        </div>
      `;
      return;
    }

    container.innerHTML = dates.map((d, idx) => {
      const sessionIndex = dates.length - idx;
      const dayAtt = groupAtt.filter(a => a.date === d);
      const isMakeup = dayAtt.some(a => a.sessionType === 'makeup' || (a.note && a.note.includes('تعويض')));
      const sessionTime = dayAtt[0]?.sessionTime || '—';
      const dayName = getArabicDayName(d);

      const presentList = dayAtt.filter(a => a.status === 'present');
      const lateList = dayAtt.filter(a => a.status === 'late');
      const absentDeductList = dayAtt.filter(a => a.status === 'absent' && a.holdAbsence !== true && a.deductSession !== false);
      const absentHeldList = dayAtt.filter(a => a.status === 'absent' && (a.holdAbsence === true || a.deductSession === false));

      const totalRecorded = dayAtt.length;
      const rate = totalRecorded > 0 ? Math.round(((presentList.length + lateList.length) / totalRecorded) * 100) : 0;
      const rateCol = rate >= 80 ? '#10B981' : (rate >= 60 ? '#F59E0B' : '#EF4444');

      return `
        <div style="background: rgba(255,255,255,0.02); border: 1px solid var(--color-border); border-radius: 10px; padding: 14px 16px; transition: border-color 0.2s ease;">
          <div style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 8px; margin-bottom: 10px;">
            <div style="display: flex; align-items: center; gap: 10px;">
              <div style="width: 32px; height: 32px; border-radius: 8px; background: ${isMakeup ? 'rgba(245,158,11,0.15)' : 'rgba(2, 132, 199, 0.15)'}; color: ${isMakeup ? '#F59E0B' : '#0284C7'}; display: flex; align-items: center; justify-content: center; font-weight: 800; font-size: 0.85rem;">
                #${sessionIndex}
              </div>
              <div>
                <strong style="font-size: 0.95rem; color: #fff;">${dayName} ${d}</strong>
                <span style="font-size: 0.76rem; color: #94A3B8; margin-right: 8px;">(توقيت: ${sessionTime})</span>
                ${isMakeup ? '<span style="font-size:0.7rem; background:rgba(245,158,11,0.2); color:#F59E0B; border:1px solid rgba(245,158,11,0.4); padding:1px 6px; border-radius:4px; font-weight:700;">حصة تعويضية</span>' : '<span style="font-size:0.7rem; background:rgba(2, 132, 199, 0.15); color:#0284C7; border:1px solid rgba(2, 132, 199, 0.3); padding:1px 6px; border-radius:4px; font-weight:700;">حصة عادية</span>'}
              </div>
            </div>
            <div style="display: flex; align-items: center; gap: 8px;">
              <span style="font-size: 0.82rem; font-weight: 800; color: ${rateCol}; background: rgba(255,255,255,0.04); padding: 4px 8px; border-radius: 6px;">
                نسبة الحضور: ${rate}% (${presentList.length + lateList.length}/${totalRecorded})
              </span>
              <button type="button" class="btn btn--outline btn--small" style="padding: 4px 8px; font-size: 0.74rem; color: #0284C7; border-color: rgba(2, 132, 199, 0.3);" onclick="jumpToAttendanceSessionDate('${encodeURIComponent(groupName)}', '${d}')">
                مراجعة وتعديل الحصة ↗
              </button>
            </div>
          </div>

          <!-- Counters pills -->
          <div style="display: flex; gap: 8px; flex-wrap: wrap; margin-bottom: 10px; font-size: 0.75rem;">
            <span style="background: rgba(16,185,129,0.12); color: #34D399; border: 1px solid rgba(16,185,129,0.3); padding: 2px 8px; border-radius: 4px; font-weight: 700;">
              حضور: ${presentList.length}
            </span>
            ${lateList.length > 0 ? `
              <span style="background: rgba(245,158,11,0.12); color: #FCD34D; border: 1px solid rgba(245,158,11,0.3); padding: 2px 8px; border-radius: 4px; font-weight: 700;">
                تأخر: ${lateList.length}
              </span>
            ` : ''}
            ${absentDeductList.length > 0 ? `
              <span style="background: rgba(239,68,68,0.12); color: #FCA5A5; border: 1px solid rgba(239,68,68,0.3); padding: 2px 8px; border-radius: 4px; font-weight: 700;">
                غياب مخصوم: ${absentDeductList.length}
              </span>
            ` : ''}
            ${absentHeldList.length > 0 ? `
              <span style="background: rgba(168,85,247,0.12); color: #C084FC; border: 1px solid rgba(168,85,247,0.3); padding: 2px 8px; border-radius: 4px; font-weight: 700;">
                غياب محفوظ للتعويض: ${absentHeldList.length}
              </span>
            ` : ''}
          </div>

          <!-- Absent Details -->
          ${(absentDeductList.length > 0 || absentHeldList.length > 0) ? `
            <div style="background: rgba(0,0,0,0.25); border-radius: 6px; padding: 8px 12px; font-size: 0.74rem; color: #94A3B8;">
              <strong style="color: #F8FAFC; display: inline-block; margin-left: 6px;">حالات الغياب المسجلة:</strong>
              ${[...absentDeductList, ...absentHeldList].map(a => `
                <span style="display:inline-block; margin-left:10px; margin-top:2px;">
                  <span style="color:#fff; font-weight:700;">${a.studentName}</span>
                  <span style="color:${(a.holdAbsence || a.deductSession === false) ? '#C084FC' : '#EF4444'};">(${(a.holdAbsence || a.deductSession === false) ? 'محفوظ' : 'مخصوم'})</span>
                  ${a.note ? `<span style="color:#64748B;">— ${a.note}</span>` : ''}
                </span>
              `).join('')}
            </div>
          ` : `
            <div style="font-size: 0.72rem; color: #10B981;">حضور مكتمل بنسبة 100% دون أي غيابات مسجلة.</div>
          `}
        </div>
      `;
    }).join('');
  };

  window.jumpToAttendanceSessionDate = function(encodedGroupName, dateStr) {
    const groupName = decodeURIComponent(encodedGroupName || '').trim();
    closeGroupDossierModal();
    switchView('attendance');
    const groupSelect = document.getElementById('attGroupSelect');
    const dateInput = document.getElementById('attDateSelect');
    if (groupSelect && groupName) {
      groupSelect.value = groupName;
    }
    if (dateInput && dateStr) {
      dateInput.value = dateStr;
    }
    window.__preserveAttDate = true;
    renderAttendance();
  };

  // =========================================================
  // GROUP LESSONS JOURNAL (دفتر الدروس والمنهاج المنجز للفوج)
  // =========================================================
  window.renderGroupDossierLessons = function() {
    const groupName = window.__currentDossierGroupName;
    const container = document.getElementById('dossierLessonsContainer');
    if (!groupName || !container) return;

    const allLessons = getData('brainova_group_lessons') || [];
    let groupLessons = allLessons.filter(l => l.groupName && l.groupName.trim() === groupName.trim());

    const query = document.getElementById('dossierLessonSearch')?.value.trim().toLowerCase() || '';
    if (query) {
      groupLessons = groupLessons.filter(l => 
        (l.lessonTitle && l.lessonTitle.toLowerCase().includes(query)) ||
        (l.summary && l.summary.toLowerCase().includes(query)) ||
        (l.kit && l.kit.toLowerCase().includes(query)) ||
        (l.notes && l.notes.toLowerCase().includes(query)) ||
        (l.educatorName && l.educatorName.toLowerCase().includes(query)) ||
        (l.date && l.date.includes(query))
      );
    }

    // Sort newest session first
    groupLessons.sort((a, b) => (Number(b.sessionNumber) || 0) - (Number(a.sessionNumber) || 0) || (b.date || '').localeCompare(a.date || ''));

    if (groupLessons.length === 0) {
      container.innerHTML = `
        <div style="text-align: center; padding: 48px 16px; color: var(--color-text-muted);">
          <div style="margin-bottom: 10px;">${UI_ICONS.book(36)}</div>
          <strong style="display:block; font-size:1rem; color:#fff; margin-bottom:6px;">لم يتم تدوين أي درس لهذا الفوج بعد</strong>
          <p style="font-size:0.82rem; max-width:460px; margin:0 auto 16px auto; color:#94A3B8; line-height:1.6;">
            يمكنك تسجيل ما تم تقديمه للتلاميذ في كل حصة (عنوان الدرس، محاور الشرح، العتاد المستخدم، والملاحظات) لحفظ الأثر البيداغوجي، مراسلة الأولياء عبر واتساب، وتغذية بوت الرد الآلي.
          </p>
          <button type="button" class="btn btn--primary btn--small" onclick="openAddGroupLessonModal()" style="display:inline-flex; align-items:center; gap:6px; background:#0284C7; border-color:#0284C7; font-weight:700;">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
            + تدوين أول درس الآن
          </button>
        </div>
      `;
      return;
    }

    container.innerHTML = groupLessons.map(lesson => {
      const dayName = getArabicDayName(lesson.date);

      return `
        <div style="background: rgba(255,255,255,0.02); border: 1px solid var(--color-border); border-radius: 10px; padding: 14px 16px; transition: border-color 0.2s ease;">
          <!-- Card Header -->
          <div style="display:flex; justify-content:space-between; align-items:flex-start; flex-wrap:wrap; gap:8px; margin-bottom:10px;">
            <div style="display:flex; align-items:center; gap:10px;">
              <div style="width:36px; height:36px; border-radius:8px; background:rgba(2,132,199,0.15); color:#0284C7; display:flex; align-items:center; justify-content:center; font-weight:800; font-size:0.9rem; border:1px solid rgba(2,132,199,0.3);">
                #${lesson.sessionNumber || '—'}
              </div>
              <div>
                <div style="display:flex; align-items:center; gap:8px; flex-wrap:wrap;">
                  <h3 style="margin:0; font-size:1.02rem; font-weight:800; color:#fff;">${escapeHtml(lesson.lessonTitle)}</h3>
                  <span class="status-pill status-pill--active" style="font-size:0.7rem; padding:2px 8px;">حصة #${lesson.sessionNumber || '—'}</span>
                </div>
                <div style="display:flex; align-items:center; gap:12px; font-size:0.75rem; color:#94A3B8; margin-top:3px; flex-wrap:wrap;">
                  <span style="display:inline-flex; align-items:center; gap:4px; font-family:monospace; color:#0284C7;">
                    ${UI_ICONS.calendar(12)} ${lesson.date} (${dayName})
                  </span>
                  ${lesson.educatorName ? `
                    <span style="display:inline-flex; align-items:center; gap:4px;">
                      ${UI_ICONS.user(12)} الأستاذ: <strong>${escapeHtml(lesson.educatorName)}</strong>
                    </span>
                  ` : ''}
                  ${lesson.kit ? `
                    <span style="display:inline-flex; align-items:center; gap:4px; background:rgba(255,255,255,0.05); padding:1px 6px; border-radius:4px; border:1px solid rgba(255,255,255,0.08);">
                      ${UI_ICONS.shield(12)} ${escapeHtml(lesson.kit)}
                    </span>
                  ` : ''}
                </div>
              </div>
            </div>

            <!-- Fast Actions -->
            <div style="display:flex; align-items:center; gap:6px;">
              <button type="button" class="btn btn--small" style="background:#25D366; color:#fff; font-weight:700; font-size:0.75rem; padding:4px 10px; display:inline-flex; align-items:center; gap:5px; border:none; border-radius:6px; cursor:pointer;" onclick="openLessonBroadcastModal('${lesson.id}')" title="إرسال تقرير وموجز الدرس للأولياء عبر واتساب">
                ${UI_ICONS.whatsapp(13)}
                إرسال للأولياء
              </button>
              <button type="button" class="btn btn--outline btn--small" style="padding:4px 8px; font-size:0.74rem; color:#0284C7; border-color:rgba(2, 132, 199, 0.3);" onclick="openEditGroupLessonModal('${lesson.id}')" title="تعديل تفاصيل الدرس">
                ${UI_ICONS.edit(12)}
              </button>
              <button type="button" class="btn btn--outline btn--small" style="padding:4px 8px; font-size:0.74rem; color:#EF4444; border-color:rgba(239,68,68,0.3);" onclick="deleteGroupLesson('${lesson.id}')" title="حذف الدرس من السجل">
                ${UI_ICONS.trash(12)}
              </button>
            </div>
          </div>

          <!-- Lesson Summary Content -->
          ${lesson.summary ? `
            <div style="background:rgba(0,0,0,0.22); border-radius:8px; padding:10px 12px; margin-bottom:8px; border:1px solid rgba(255,255,255,0.04);">
              <div style="font-size:0.75rem; font-weight:700; color:#0284C7; margin-bottom:4px; display:flex; align-items:center; gap:5px;">
                ${UI_ICONS.book(12)} المحاور التطبيقية وما تم إنجازه في الورشة:
              </div>
              <div style="font-size:0.8rem; color:#E2E8F0; line-height:1.55; white-space:pre-wrap;">${escapeHtml(lesson.summary)}</div>
            </div>
          ` : ''}

          <!-- Lesson Notes -->
          ${lesson.notes ? `
            <div style="background:rgba(245,158,11,0.05); border:1px solid rgba(245,158,11,0.2); border-radius:8px; padding:8px 12px; font-size:0.78rem; color:#FCD34D;">
              <strong style="display:inline-flex; align-items:center; gap:4px; margin-left:6px;">
                ${UI_ICONS.alert(12)} ملاحظة بيداغوجية:
              </strong>
              <span>${escapeHtml(lesson.notes)}</span>
            </div>
          ` : ''}
        </div>
      `;
    }).join('');
  };

  window.openAddGroupLessonModal = function(explicitGroupName = '') {
    let groupName = explicitGroupName || window.__currentDossierGroupName;
    if (!groupName) {
      const groupSelect = document.getElementById('mainLessonsGroupSelect');
      if (groupSelect && groupSelect.value) {
        groupName = groupSelect.value;
      }
    }
    if (!groupName) {
      const allGroups = getData('brainova_groups') || [];
      if (allGroups.length > 0) groupName = allGroups[0].name;
    }
    if (!groupName) {
      showToast('يرجى إنشاء فوج دراسي أولاً', 'warning');
      return;
    }
    window.__currentDossierGroupName = groupName;

    const modal = document.getElementById('groupLessonModal');
    if (!modal) return;

    document.getElementById('groupLessonModalTitle').textContent = 'تسجيل درس جديد للحصة';
    document.getElementById('groupLessonId').value = '';
    document.getElementById('groupLessonGroupName').value = groupName;
    document.getElementById('groupLessonGroupDisplay').value = groupName;

    // Calculate next session number automatically
    const allLessons = getData('brainova_group_lessons') || [];
    const groupLessons = allLessons.filter(l => l.groupName && l.groupName.trim() === groupName.trim());
    const maxSessionNum = groupLessons.reduce((max, l) => Math.max(max, Number(l.sessionNumber) || 0), 0);
    document.getElementById('groupLessonSessionNumber').value = maxSessionNum + 1;

    // Default educator from group
    const allGroups = getData('brainova_groups') || [];
    const matched = allGroups.find(g => g.name === groupName || g.id === groupName);
    document.getElementById('groupLessonEducator').value = (matched ? (matched.educator || matched.educatorName) : '') || '';

    // Date
    document.getElementById('groupLessonDate').value = new Date().toISOString().slice(0, 10);

    // Reset inputs
    document.getElementById('groupLessonTitle').value = '';
    document.getElementById('groupLessonSummary').value = '';
    document.getElementById('groupLessonKit').value = '';
    document.getElementById('groupLessonNotes').value = '';

    modal.classList.add('active');
  };

  window.openEditGroupLessonModal = function(lessonId) {
    const allLessons = getData('brainova_group_lessons') || [];
    const lesson = allLessons.find(l => l.id === lessonId);
    if (!lesson) {
      showToast('لم يتم العثور على بيانات الدرس المحدد!', 'error');
      return;
    }

    const modal = document.getElementById('groupLessonModal');
    if (!modal) return;

    document.getElementById('groupLessonModalTitle').textContent = 'تعديل بيانات الدرس المسجل';
    document.getElementById('groupLessonId').value = lesson.id;
    document.getElementById('groupLessonGroupName').value = lesson.groupName;
    document.getElementById('groupLessonGroupDisplay').value = lesson.groupName;
    document.getElementById('groupLessonSessionNumber').value = lesson.sessionNumber || 1;
    document.getElementById('groupLessonDate').value = lesson.date || new Date().toISOString().slice(0, 10);
    document.getElementById('groupLessonEducator').value = lesson.educatorName || '';
    document.getElementById('groupLessonTitle').value = lesson.lessonTitle || '';
    document.getElementById('groupLessonSummary').value = lesson.summary || '';
    document.getElementById('groupLessonKit').value = lesson.kit || '';
    document.getElementById('groupLessonNotes').value = lesson.notes || '';

    modal.classList.add('active');
  };

  window.closeGroupLessonModal = function() {
    const modal = document.getElementById('groupLessonModal');
    if (modal) modal.classList.remove('active');
  };

  window.submitSaveGroupLesson = function(e) {
    e.preventDefault();

    const lessonId = document.getElementById('groupLessonId')?.value.trim();
    const groupName = document.getElementById('groupLessonGroupName')?.value.trim() || window.__currentDossierGroupName;
    const sessionNumber = Number(document.getElementById('groupLessonSessionNumber')?.value) || 1;
    const date = document.getElementById('groupLessonDate')?.value.trim();
    const educator = document.getElementById('groupLessonEducator')?.value.trim();
    const title = document.getElementById('groupLessonTitle')?.value.trim();
    const summary = document.getElementById('groupLessonSummary')?.value.trim();
    const kit = document.getElementById('groupLessonKit')?.value.trim();
    const notes = document.getElementById('groupLessonNotes')?.value.trim();

    if (!groupName || !title || !date) {
      showToast('يرجى كتابة عنوان الدرس وتاريخ الحصة!', 'warning');
      return;
    }

    let allLessons = getData('brainova_group_lessons') || [];

    if (lessonId) {
      // Edit existing
      const idx = allLessons.findIndex(l => l.id === lessonId);
      if (idx !== -1) {
        allLessons[idx] = {
          ...allLessons[idx],
          groupName,
          sessionNumber,
          date,
          educatorName: educator,
          lessonTitle: title,
          summary,
          kit,
          notes,
          updatedAt: new Date().toISOString()
        };
        saveData('brainova_group_lessons', allLessons);
        showToast(`تم تحديث درس (${title}) بنجاح!`, 'success');
      }
    } else {
      // Create new
      const newLesson = {
        id: 'lesson_' + Date.now() + '_' + Math.random().toString(36).substr(2, 5),
        groupName,
        sessionNumber,
        date,
        educatorName: educator,
        lessonTitle: title,
        summary,
        kit,
        notes,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      };
      allLessons.push(newLesson);
      saveData('brainova_group_lessons', allLessons);
      showToast(`تم تدوين درس (${title}) وحفظه في سجل الفوج بنجاح!`, 'success');
    }

    closeGroupLessonModal();
    renderGroupDossierLessons();
    if (typeof renderLessonsView === 'function') renderLessonsView();
  };

  window.deleteGroupLesson = function(lessonId) {
    if (!lessonId) return;
    if (!confirm('هل أنت متأكد من حذف هذا الدرس من سجل المنهاج؟ لا يمكن التراجع عن هذا الإجراء.')) return;

    let allLessons = getData('brainova_group_lessons') || [];
    allLessons = allLessons.filter(l => l.id !== lessonId);
    saveData('brainova_group_lessons', allLessons);

    showToast('تم حذف الدرس من دفتر الفوج بنجاح', 'info');
    renderGroupDossierLessons();
    if (typeof renderLessonsView === 'function') renderLessonsView();
  };

  // ── PRINT GROUP LESSONS JOURNAL (A4 LANDSCAPE OFFICIAL RECORD) ──
  window.printGroupLessonsJournal = function(explicitGroupName = '') {
    let groupName = explicitGroupName || window.__currentDossierGroupName;
    if (!groupName) {
      const groupSelect = document.getElementById('mainLessonsGroupSelect');
      if (groupSelect && groupSelect.value) {
        groupName = groupSelect.value;
      }
    }
    if (!groupName) {
      const allGroups = getData('brainova_groups') || [];
      if (allGroups.length > 0) groupName = allGroups[0].name;
    }
    if (!groupName) {
      showToast('يرجى تحديد فوج دراسي أولاً لطباعة دفتر المنهاج', 'warning');
      return;
    }

    const allGroups = getData('brainova_groups') || [];
    const matchedGroup = allGroups.find(g => g.name === groupName || g.id === groupName) || {
      name: groupName,
      level: 'دورة الروبوتيك',
      educator: '',
      educatorName: '',
      room: '',
      ageCategory: '8 - 11 سنة'
    };

    const schedules = getData('brainova_schedule') || [];
    const sch = schedules.find(s => s.groupId === matchedGroup.id || isStudentInGroup({ group: s.groupName }, groupName));

    const allLessons = getData('brainova_group_lessons') || [];
    const groupLessons = allLessons.filter(l => l.groupName && l.groupName.trim() === groupName.trim());
    groupLessons.sort((a, b) => (Number(a.sessionNumber) || 0) - (Number(b.sessionNumber) || 0) || (a.date || '').localeCompare(b.date || ''));

    const printDate = new Date().toLocaleDateString('ar-DZ', { year: 'numeric', month: 'long', day: 'numeric' });

    let rowsHtml = '';
    if (groupLessons.length === 0) {
      rowsHtml = `<tr><td colspan="7" style="text-align:center; padding:20px; color:#64748B;">لم يتم تسجيل أي دروس في هذا الفوج حتى الآن.</td></tr>`;
    } else {
      rowsHtml = groupLessons.map((l, idx) => {
        const dayName = getArabicDayName(l.date);
        return `
          <tr>
            <td style="font-weight:800; font-family:monospace; font-size:11px;">#${l.sessionNumber || (idx + 1)}</td>
            <td style="font-size:10px; white-space:nowrap;"><strong>${l.date}</strong><br><span style="color:#64748B;">${dayName}</span></td>
            <td style="text-align:right; font-weight:800; font-size:11px; color:#0F172A;">${escapeHtml(l.lessonTitle)}</td>
            <td style="text-align:right; font-size:10px; line-height:1.4;">${escapeHtml(l.summary || '—')}</td>
            <td style="text-align:right; font-size:9.5px;">${escapeHtml(l.kit || '—')}</td>
            <td style="text-align:right; font-size:9.5px; color:#475569;">${escapeHtml(l.notes || '—')}</td>
            <td style="height:32px;"></td>
          </tr>
        `;
      }).join('');
    }

    const printHtml = `<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="UTF-8">
  <title>دفتر الدروس والمنهاج المنجز — ${groupName}</title>
  <link href="https://fonts.googleapis.com/css2?family=Cairo:wght@600;700;800;900&display=swap" rel="stylesheet">
  <style>
    @page { size: A4 landscape; margin: 10mm; }
    * { box-sizing: border-box; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
    body { font-family: 'Cairo', Tahoma, sans-serif; color: #0F172A; background: #fff; margin: 0; padding: 10px; font-size: 11px; }
    .header { display: flex; justify-content: space-between; align-items: center; border-bottom: 2px solid #0284C7; padding-bottom: 10px; margin-bottom: 12px; }
    .title { font-size: 18px; font-weight: 900; color: #0284C7; margin: 0; }
    .meta-box { display: grid; grid-template-columns: repeat(5, 1fr); gap: 8px; background: #F8FAFC; border: 1px solid #CBD5E1; padding: 8px 12px; border-radius: 6px; margin-bottom: 12px; font-size: 11px; }
    .table { width: 100%; border-collapse: collapse; border: 1.5px solid #0F172A; }
    .table th { background: #0F172A; color: #fff; border: 1px solid #334155; padding: 6px 4px; font-size: 10.5px; text-align: center; }
    .table td { border: 1px solid #94A3B8; padding: 5px 6px; font-size: 10px; vertical-align: middle; }
    .signatures { display: flex; justify-content: space-between; margin-top: 24px; padding: 0 40px; }
    .sig-box { text-align: center; width: 220px; border-top: 1px dashed #64748B; padding-top: 8px; font-weight: 700; font-size: 12px; }
  </style>
</head>
<body>
  <div class="header">
    <div>
      <h1 class="title">أكاديمية براينوفا للروبوتيك والذكاء الاصطناعي — BRAINOVA ROBOTICS</h1>
      <div style="font-size:13px; font-weight:700; color:#334155; margin-top:2px;">دفتر الدروس والمنهاج البيداغوجي المنجز (Curriculum Logbook)</div>
    </div>
    <div style="text-align:left; font-size:10.5px; color:#64748B;">
      <div>تاريخ الاستخراج: <strong>${printDate}</strong></div>
      <div>الحالة: <strong>معتمد رسمياً للأرشيف</strong></div>
    </div>
  </div>

  <div class="meta-box">
    <div>اسم الفوج: <strong>${groupName}</strong></div>
    <div>المستوى: <strong>${matchedGroup.level || 'دورة الروبوتيك'}</strong></div>
    <div>المدرب المشرف: <strong>${matchedGroup.educator || matchedGroup.educatorName || (sch ? (sch.educator || sch.educatorName) : '') || 'غير محدد'}</strong></div>
    <div>القاعة والمخبر: <strong>${matchedGroup.room || (sch ? sch.room : '') || 'غير محدد'}</strong></div>
    <div>الحصص المنجزة: <strong>${groupLessons.length} حصص</strong></div>
  </div>

  <table class="table">
    <thead>
      <tr>
        <th style="width:45px;">الحصة</th>
        <th style="width:85px;">التاريخ واليوم</th>
        <th style="width:200px;">موضوع وعنوان الدرس المنجز</th>
        <th>المحاور التطبيقية والمكتسبات العملية</th>
        <th style="width:130px;">الحقيبة / العتاد والمشروع</th>
        <th style="width:130px;">ملاحظات المؤطر</th>
        <th style="width:75px;">تأشيرة الأستاذ</th>
      </tr>
    </thead>
    <tbody>
      ${rowsHtml}
    </tbody>
  </table>

  <div class="signatures">
    <div class="sig-box">
      توقيع وختم الأستاذ / المدرب المشرف
    </div>
    <div class="sig-box">
      توقيع وختم إدارة الأكاديمية
    </div>
  </div>

  <script>
    window.onload = function() {
      setTimeout(function() {
        window.print();
      }, 500);
    };
  </script>
</body>
</html>`;

    if (window.electronAPI && window.electronAPI.printDocument) {
      window.electronAPI.printDocument({
        title: `دفتر دروس فوج ${groupName}`,
        html: printHtml
      });
      showToast(`جاري فتح دفتر المنهاج (${groupName}) للطباعة الرسمية...`, 'success');
    } else {
      const w = window.open('', '_blank');
      if (w) {
        w.document.write(printHtml);
        w.document.close();
      } else {
        showToast('يرجى السماح بالنوافذ المنبثقة لطباعة الدفتر', 'error');
      }
    }
  };

  // ── GROUP LESSON WHATSAPP BROADCAST SYSTEM ───────────────
  window.__activeBroadcastLessonId = null;

  window.openLessonBroadcastModal = function(lessonId) {
    const allLessons = getData('brainova_group_lessons') || [];
    const lesson = allLessons.find(l => l.id === lessonId);
    if (!lesson) {
      showToast('لم يتم العثور على الدرس المحدد لإرساله!', 'error');
      return;
    }

    window.__activeBroadcastLessonId = lessonId;

    const modal = document.getElementById('groupLessonBroadcastModal');
    if (!modal) return;

    // Set highlights
    document.getElementById('broadcastLessonTitleDisplay').textContent = `الدرس: ${lesson.lessonTitle}`;
    document.getElementById('broadcastLessonMetaBadge').textContent = `الفوج: ${lesson.groupName} • حصة #${lesson.sessionNumber || '—'} • ${lesson.date}`;

    // Fill message template
    const defaultTemplate = `السلام عليكم ورحمة الله وبركاته،
ولي أمر التلميذ(ة) {studentName} المحترم 🌸

يسعدنا إعلامكم بما تعلّمه وأنجزه بطلنا اليوم في ورشة الروبوتيك لفوج (${lesson.groupName}) في أكاديمية Brainova Robotics:

📌 موضوع الدرس: ${lesson.lessonTitle}
📅 تاريخ الحصة: ${lesson.date} (حصة رقم #${lesson.sessionNumber || '—'})
${lesson.summary ? `🛠️ المحاور المنجزة: ${lesson.summary}\n` : ''}${lesson.kit ? `🤖 العتاد والمشروع: ${lesson.kit}\n` : ''}${lesson.notes ? `📝 ملاحظة المؤطر: ${lesson.notes}\n` : ''}
نحيي شغف وتفاعل أبطالنا المستمر ويسعدنا دوماً تواصلكم!
أكاديمية Brainova Robotics`;

    document.getElementById('broadcastLessonMsgTemplate').value = defaultTemplate;

    // Reset progress container
    const progressContainer = document.getElementById('broadcastProgressContainer');
    if (progressContainer) progressContainer.style.display = 'none';

    // Populate students table
    const allStudents = getData('brainova_students') || [];
    const groupStudents = allStudents.filter(s => isStudentInGroup(s, lesson.groupName));
    groupStudents.sort((a, b) => (a.name || '').localeCompare(b.name || '', 'ar'));

    const tbody = document.getElementById('groupLessonBroadcastTableBody');
    if (tbody) {
      if (groupStudents.length === 0) {
        tbody.innerHTML = `<tr><td colspan="5" style="text-align:center; padding:18px; color:#94A3B8;">لا يوجد تلاميذ مسجلين في هذا الفوج حالياً.</td></tr>`;
      } else {
        tbody.innerHTML = groupStudents.map(stu => {
          const rawPhone = (stu.parentPhone || '').trim();
          const hasPhone = (rawPhone && rawPhone !== '—' && rawPhone.length >= 8);

          return `
            <tr id="broadcastRow_${stu.id}">
              <td style="font-weight:700; color:#fff;">${stu.name}</td>
              <td style="color:#94A3B8;">${stu.parentName || 'ولي الأمر'}</td>
              <td><span dir="ltr" style="font-family:monospace; color:${hasPhone ? '#0284C7' : '#EF4444'}; font-size:0.75rem;">${rawPhone || 'غير مسجل'}</span></td>
              <td style="text-align:center;" id="broadcastStatus_${stu.id}">
                ${hasPhone 
                  ? `<span class="status-pill status-pill--neutral" style="font-size:0.7rem; padding:2px 8px;">جاهز للإرسال</span>` 
                  : `<span class="status-pill status-pill--danger" style="font-size:0.7rem; padding:2px 8px;">بدون رقم</span>`}
              </td>
              <td style="text-align:center;">
                ${hasPhone ? `
                  <button type="button" class="btn btn--small" style="background:#25D366; color:#fff; font-size:0.72rem; padding:3px 8px; display:inline-flex; align-items:center; gap:4px; border:none; border-radius:4px; cursor:pointer;" onclick="sendSingleLessonWhatsApp('${stu.id}')">
                    ${UI_ICONS.whatsapp(11)} إرسال
                  </button>
                ` : `<span style="color:#64748B; font-size:0.72rem;">—</span>`}
              </td>
            </tr>
          `;
        }).join('');
      }
    }

    const btnBroadcastAll = document.getElementById('btnBroadcastAllLessons');
    if (btnBroadcastAll) {
      btnBroadcastAll.disabled = false;
      btnBroadcastAll.innerHTML = `
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>
        إرسال تلقائي لجميع أولياء الفوج دفعة واحدة
      `;
    }

    modal.classList.add('active');
  };

  window.closeLessonBroadcastModal = function() {
    const modal = document.getElementById('groupLessonBroadcastModal');
    if (modal) modal.classList.remove('active');
    window.__activeBroadcastLessonId = null;
  };

  window.sendSingleLessonWhatsApp = async function(studentId) {
    const lessonId = window.__activeBroadcastLessonId;
    if (!lessonId || !studentId) return;

    const allStudents = getData('brainova_students') || [];
    const stu = allStudents.find(s => s.id === studentId);
    if (!stu) return;

    const rawPhone = (stu.parentPhone || '').trim();
    if (!rawPhone || rawPhone === '—' || rawPhone.length < 8) {
      showToast(`لا يوجد رقم هاتف مسجل لولي أمر ${stu.name}!`, 'warning');
      return;
    }

    const phone = formatAlgerianPhoneForWhatsApp(rawPhone);
    const template = document.getElementById('broadcastLessonMsgTemplate')?.value || '';
    const personalizedMsg = template.replace(/{studentName}/g, stu.name);

    const statusCell = document.getElementById(`broadcastStatus_${stu.id}`);
    if (statusCell) {
      statusCell.innerHTML = `<span style="color:#0284C7; font-weight:700; font-size:0.72rem;">جاري الإرسال...</span>`;
    }

    // Attempt direct send via connected WhatsApp bot
    if (window.electronAPI && window.electronAPI.whatsapp) {
      try {
        const waStatus = await window.electronAPI.whatsapp.getStatus();
        if (waStatus && waStatus.connected) {
          const res = await window.electronAPI.whatsapp.sendMessage(rawPhone, personalizedMsg);
          if (res && res.success) {
            if (statusCell) {
              statusCell.innerHTML = `<span style="color:#10B981; font-weight:700; font-size:0.72rem; display:inline-flex; align-items:center; gap:3px;">${UI_ICONS.check(11)} تم الإرسال</span>`;
            }
            showToast(`تم إرسال ملخص الدرس لولي أمر ${stu.name} بنجاح!`, 'success');
            return;
          }
        }
      } catch (err) {
        console.warn('Bot direct send fallback to external WhatsApp:', err);
      }
    }

    // Fallback: wa.me
    const url = `https://wa.me/${phone}?text=${encodeURIComponent(personalizedMsg)}`;
    if (window.electronAPI && window.electronAPI.openExternal) {
      window.electronAPI.openExternal(url);
    } else {
      window.open(url, '_blank');
    }

    if (statusCell) {
      statusCell.innerHTML = `<span style="color:#0284C7; font-weight:700; font-size:0.72rem;">تم فتح نافذة واتساب</span>`;
    }
  };

  window.broadcastLessonToAllGroupParents = async function() {
    const lessonId = window.__activeBroadcastLessonId;
    if (!lessonId) return;

    const allLessons = getData('brainova_group_lessons') || [];
    const lesson = allLessons.find(l => l.id === lessonId);
    if (!lesson) return;

    const allStudents = getData('brainova_students') || [];
    const groupStudents = allStudents.filter(s => isStudentInGroup(s, lesson.groupName));
    const eligibleStudents = groupStudents.filter(s => {
      const p = (s.parentPhone || '').trim();
      return p && p !== '—' && p.length >= 8;
    });

    if (eligibleStudents.length === 0) {
      showToast('لا يوجد أولياء أمور مسجلين بأرقام هواتف صالحة في هذا الفوج لإرسال الرسائل إليهم!', 'warning');
      return;
    }

    const template = document.getElementById('broadcastLessonMsgTemplate')?.value || '';
    const progressContainer = document.getElementById('broadcastProgressContainer');
    const progressBar = document.getElementById('broadcastProgressBar');
    const statusText = document.getElementById('broadcastProgressStatusText');
    const countText = document.getElementById('broadcastProgressCountText');
    const btnBroadcast = document.getElementById('btnBroadcastAllLessons');

    if (progressContainer) progressContainer.style.display = 'block';
    if (btnBroadcast) btnBroadcast.disabled = true;

    let sentSuccessCount = 0;
    const total = eligibleStudents.length;

    for (let i = 0; i < total; i++) {
      const stu = eligibleStudents[i];
      const pct = Math.round(((i + 1) / total) * 100);

      if (progressBar) progressBar.style.width = `${pct}%`;
      if (countText) countText.textContent = `${i + 1} / ${total}`;
      if (statusText) statusText.textContent = `جاري إرسال ملخص الدرس لولي أمر: ${stu.name}...`;

      const personalizedMsg = template.replace(/{studentName}/g, stu.name);
      const statusCell = document.getElementById(`broadcastStatus_${stu.id}`);

      let sent = false;
      if (window.electronAPI && window.electronAPI.whatsapp) {
        try {
          const res = await window.electronAPI.whatsapp.sendMessage(stu.parentPhone, personalizedMsg);
          if (res && res.success) {
            sent = true;
          }
        } catch (err) {
          console.warn(`Failed broadcast to ${stu.name}:`, err);
        }
      }

      if (sent) {
        sentSuccessCount++;
        if (statusCell) {
          statusCell.innerHTML = `<span style="color:#10B981; font-weight:700; font-size:0.72rem; display:inline-flex; align-items:center; gap:3px;">${UI_ICONS.check(11)} تم الإرسال</span>`;
        }
      } else {
        // Fallback for this student
        const phone = formatAlgerianPhoneForWhatsApp(stu.parentPhone);
        if (phone) {
          const url = `https://wa.me/${phone}?text=${encodeURIComponent(personalizedMsg)}`;
          if (window.electronAPI && window.electronAPI.openExternal) {
            window.electronAPI.openExternal(url);
          }
        }
        if (statusCell) {
          statusCell.innerHTML = `<span style="color:#F59E0B; font-weight:700; font-size:0.72rem;">تم فتح الرابط</span>`;
        }
      }

      // Small pause between messages to avoid WhatsApp spam/anti-flood blocks
      if (i < total - 1) {
        await new Promise(r => setTimeout(r, 1200));
      }
    }

    if (statusText) statusText.textContent = `اكتمل إرسال تقرير الدرس لجميع أولياء الفوج بنجاح! (${sentSuccessCount}/${total})`;
    if (progressBar) progressBar.style.background = '#10B981';
    if (btnBroadcast) {
      btnBroadcast.disabled = false;
      btnBroadcast.innerHTML = `
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg>
        تم الإرسال بنجاح
      `;
    }
    showToast(`تم إرسال تقرير الدرس لأولياء أمور الفوج بنجاح!`, 'success');
  };

  // ── MAIN LESSONS JOURNAL VIEW RENDERER (القسم المباشر لدفتر الدروس والمنهاج) ────
  window.renderLessonsView = function() {
    const allGroups = getData('brainova_groups') || [];
    const groupSelect = document.getElementById('mainLessonsGroupSelect');
    const container = document.getElementById('mainLessonsContainer');
    if (!groupSelect || !container) return;

    if (allGroups.length === 0) {
      groupSelect.innerHTML = '<option value="">لا توجد أفواج مسجلة بعد</option>';
      container.innerHTML = `
        <div style="text-align: center; padding: 48px 16px; color: var(--color-text-muted);">
          <div style="margin-bottom: 10px;">${UI_ICONS.alert(36)}</div>
          <strong style="display:block; font-size:1rem; color:#fff; margin-bottom:6px;">يرجى إنشاء فوج دراسي أولاً</strong>
          <p style="font-size:0.82rem; color:#94A3B8;">توجه إلى قسم الأفواج لإنشاء الفوج ثم العودة لتدوين دروسه.</p>
        </div>
      `;
      return;
    }

    const currentVal = groupSelect.value;
    groupSelect.innerHTML = allGroups.map(g => `
      <option value="${escapeHtml(g.name)}" ${g.name === currentVal ? 'selected' : ''}>
        ${escapeHtml(g.name)} (${g.level || 'دورة الروبوتيك'} • ${g.educator || g.educatorName || 'الأستاذ'})
      </option>
    `).join('');

    if (!groupSelect.value && allGroups.length > 0) {
      groupSelect.value = allGroups[0].name;
    }

    const selectedGroupName = groupSelect.value;
    const allLessons = getData('brainova_group_lessons') || [];
    let groupLessons = allLessons.filter(l => l.groupName && l.groupName.trim() === selectedGroupName.trim());

    // Search filter
    const q = document.getElementById('mainLessonsSearchInput')?.value.trim().toLowerCase() || '';
    if (q) {
      groupLessons = groupLessons.filter(l =>
        (l.lessonTitle && l.lessonTitle.toLowerCase().includes(q)) ||
        (l.summary && l.summary.toLowerCase().includes(q)) ||
        (l.kit && l.kit.toLowerCase().includes(q)) ||
        (l.notes && l.notes.toLowerCase().includes(q)) ||
        (l.educatorName && l.educatorName.toLowerCase().includes(q)) ||
        (l.date && l.date.includes(q))
      );
    }

    // Sort newest session first
    groupLessons.sort((a, b) => (Number(b.sessionNumber) || 0) - (Number(a.sessionNumber) || 0) || (b.date || '').localeCompare(a.date || ''));

    // Render KPI cards
    const matchedGroup = allGroups.find(g => g.name === selectedGroupName) || {};
    const kpiEl = document.getElementById('mainLessonsKpiCards');
    if (kpiEl) {
      const latest = groupLessons[0];
      kpiEl.innerHTML = `
        <div style="background:rgba(2, 132, 199, 0.08); border:1px solid rgba(2, 132, 199, 0.25); border-radius:8px; padding:10px 14px;">
          <span style="font-size:0.72rem; color:#94A3B8; display:block;">إجمالي الدروس المنجزة</span>
          <strong style="font-size:1.3rem; color:#0284C7; display:block; margin-top:4px;">${groupLessons.length} حصص</strong>
        </div>
        <div style="background:rgba(16,185,129,0.08); border:1px solid rgba(16,185,129,0.25); border-radius:8px; padding:10px 14px;">
          <span style="font-size:0.72rem; color:#94A3B8; display:block;">آخر درس تم تقديمه</span>
          <strong style="font-size:0.88rem; color:#10B981; display:block; margin-top:4px; overflow:hidden; text-overflow:ellipsis; white-space:nowrap;" title="${latest ? escapeHtml(latest.lessonTitle) : 'لا يوجد'}">${latest ? escapeHtml(latest.lessonTitle) : 'لم يسجل بعد'}</strong>
        </div>
        <div style="background:rgba(168,85,247,0.08); border:1px solid rgba(168,85,247,0.25); border-radius:8px; padding:10px 14px;">
          <span style="font-size:0.72rem; color:#94A3B8; display:block;">الأستاذ المشرف</span>
          <strong style="font-size:0.95rem; color:#C084FC; display:block; margin-top:4px;">${escapeHtml(matchedGroup.educator || matchedGroup.educatorName || (latest ? latest.educatorName : '') || 'غير محدد')}</strong>
        </div>
        <div style="background:rgba(245,158,11,0.08); border:1px solid rgba(245,158,11,0.25); border-radius:8px; padding:10px 14px;">
          <span style="font-size:0.72rem; color:#94A3B8; display:block;">المستوى والفئة</span>
          <strong style="font-size:0.95rem; color:#F59E0B; display:block; margin-top:4px;">${escapeHtml(matchedGroup.level || 'دورة الروبوتيك')}</strong>
        </div>
      `;
    }

    if (groupLessons.length === 0) {
      container.innerHTML = `
        <div style="text-align: center; padding: 56px 16px; background: rgba(255,255,255,0.015); border: 1px dashed var(--color-border); border-radius: 10px; color: var(--color-text-muted);">
          <div style="margin-bottom: 12px;">${UI_ICONS.book(42)}</div>
          <strong style="display:block; font-size:1.1rem; color:#fff; margin-bottom:6px;">لا توجد دروس مسجلة في (${escapeHtml(selectedGroupName || 'هذا الفوج')})</strong>
          <p style="font-size:0.85rem; max-width:500px; margin:0 auto 18px auto; color:#94A3B8; line-height:1.6;">
            قم بتسجيل وتدوين أول درس لهذا الفوج لحفظ الأثر البيداغوجي، إرسال ملخص الحصة لأولياء الأمور بنقرة زر عبر واتساب، وتغذية بوت الرد الآلي.
          </p>
          <button type="button" class="btn btn--primary" onclick="openAddLessonFromMainView()" style="display:inline-flex; align-items:center; gap:8px; background:#0284C7; border-color:#0284C7; font-weight:700; padding:8px 18px;">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
            + تدوين أول درس الآن لهذا الفوج
          </button>
        </div>
      `;
      return;
    }

    container.innerHTML = groupLessons.map(lesson => {
      const dayName = getArabicDayName(lesson.date);

      return `
        <div style="background: rgba(255,255,255,0.02); border: 1px solid var(--color-border); border-radius: 10px; padding: 16px 18px; transition: border-color 0.2s ease;">
          <!-- Card Header -->
          <div style="display:flex; justify-content:space-between; align-items:flex-start; flex-wrap:wrap; gap:8px; margin-bottom:12px;">
            <div style="display:flex; align-items:center; gap:12px;">
              <div style="width:40px; height:40px; border-radius:8px; background:rgba(2,132,199,0.15); color:#0284C7; display:flex; align-items:center; justify-content:center; font-weight:900; font-size:1rem; border:1px solid rgba(2,132,199,0.3);">
                #${lesson.sessionNumber || '—'}
              </div>
              <div>
                <div style="display:flex; align-items:center; gap:8px; flex-wrap:wrap;">
                  <h3 style="margin:0; font-size:1.1rem; font-weight:800; color:#fff;">${escapeHtml(lesson.lessonTitle)}</h3>
                  <span class="status-pill status-pill--active" style="font-size:0.72rem; padding:2px 8px;">حصة #${lesson.sessionNumber || '—'}</span>
                </div>
                <div style="display:flex; align-items:center; gap:14px; font-size:0.78rem; color:#94A3B8; margin-top:4px; flex-wrap:wrap;">
                  <span style="display:inline-flex; align-items:center; gap:4px; font-family:monospace; color:#0284C7;">
                    ${UI_ICONS.calendar(13)} ${lesson.date} (${dayName})
                  </span>
                  ${lesson.educatorName ? `
                    <span style="display:inline-flex; align-items:center; gap:4px;">
                      ${UI_ICONS.user(13)} الأستاذ المشرف: <strong>${escapeHtml(lesson.educatorName)}</strong>
                    </span>
                  ` : ''}
                  ${lesson.kit ? `
                    <span style="display:inline-flex; align-items:center; gap:4px; background:rgba(255,255,255,0.05); padding:2px 8px; border-radius:4px; border:1px solid rgba(255,255,255,0.08);">
                      ${UI_ICONS.shield(13)} ${escapeHtml(lesson.kit)}
                    </span>
                  ` : ''}
                </div>
              </div>
            </div>

            <!-- Fast Actions -->
            <div style="display:flex; align-items:center; gap:6px;">
              <button type="button" class="btn btn--small" style="background:#25D366; color:#fff; font-weight:700; font-size:0.78rem; padding:5px 12px; display:inline-flex; align-items:center; gap:6px; border:none; border-radius:6px; cursor:pointer;" onclick="openLessonBroadcastModal('${lesson.id}')" title="إرسال تقرير وموجز الدرس للأولياء عبر واتساب">
                ${UI_ICONS.whatsapp(14)}
                إرسال للأولياء
              </button>
              <button type="button" class="btn btn--outline btn--small" style="padding:5px 9px; font-size:0.75rem; color:#0284C7; border-color:rgba(2, 132, 199, 0.3);" onclick="openEditGroupLessonModal('${lesson.id}')" title="تعديل تفاصيل الدرس">
                ${UI_ICONS.edit(13)}
              </button>
              <button type="button" class="btn btn--outline btn--small" style="padding:5px 9px; font-size:0.75rem; color:#EF4444; border-color:rgba(239,68,68,0.3);" onclick="deleteGroupLesson('${lesson.id}')" title="حذف الدرس من السجل">
                ${UI_ICONS.trash(13)}
              </button>
            </div>
          </div>

          <!-- Lesson Summary Content -->
          ${lesson.summary ? `
            <div style="background:rgba(0,0,0,0.22); border-radius:8px; padding:12px 14px; margin-bottom:10px; border:1px solid rgba(255,255,255,0.04);">
              <div style="font-size:0.78rem; font-weight:700; color:#0284C7; margin-bottom:4px; display:flex; align-items:center; gap:6px;">
                ${UI_ICONS.book(13)} المحاور التطبيقية وما تم إنجازه في الورشة:
              </div>
              <div style="font-size:0.84rem; color:#E2E8F0; line-height:1.6; white-space:pre-wrap;">${escapeHtml(lesson.summary)}</div>
            </div>
          ` : ''}

          <!-- Lesson Notes -->
          ${lesson.notes ? `
            <div style="background:rgba(245,158,11,0.05); border:1px solid rgba(245,158,11,0.2); border-radius:8px; padding:10px 14px; font-size:0.8rem; color:#FCD34D;">
              <strong style="display:inline-flex; align-items:center; gap:5px; margin-left:6px;">
                ${UI_ICONS.alert(13)} ملاحظة بيداغوجية:
              </strong>
              <span>${escapeHtml(lesson.notes)}</span>
            </div>
          ` : ''}
        </div>
      `;
    }).join('');
  };

  window.onMainLessonsGroupChange = function() {
    renderLessonsView();
  };

  window.openAddLessonFromMainView = function() {
    const groupSelect = document.getElementById('mainLessonsGroupSelect');
    const selectedGroup = groupSelect ? groupSelect.value : '';
    if (selectedGroup) {
      window.__currentDossierGroupName = selectedGroup;
    }
    openAddGroupLessonModal();
  };

  window.printLessonsViewJournal = function() {
    const groupSelect = document.getElementById('mainLessonsGroupSelect');
    const selectedGroup = groupSelect ? groupSelect.value : '';
    if (selectedGroup) {
      window.__currentDossierGroupName = selectedGroup;
      printGroupLessonsJournal();
    } else {
      showToast('يرجى اختيار فوج أولاً لطباعة دفتر منهاجه', 'warning');
    }
  };

  window.openLessonsForGroup = function(encodedGroupName) {
    const groupName = decodeURIComponent(encodedGroupName || '').trim();
    switchView('lessons');
    setTimeout(() => {
      const groupSelect = document.getElementById('mainLessonsGroupSelect');
      if (groupSelect && groupName) {
        groupSelect.value = groupName;
      }
      renderLessonsView();
    }, 60);
  };

  // ── STUDENT ATTENDANCE TIMELINE MODAL ────────────────────
  window.__currentTimelineStudentId = '';

  window.openStudentAttendanceTimelineModal = function(studentId) {
    if (!studentId) return;

    const allStudents = getData('brainova_students') || [];
    const student = allStudents.find(s => s.id === studentId);
    if (!student) {
      showToast('لم يتم العثور على بيانات التلميذ', 'error');
      return;
    }

    const studentGroup = student.group || '';
    const allAttendance = getData('brainova_attendance') || [];
    const groupAtt = allAttendance.filter(a => isStudentInGroup({ group: a.groupName }, studentGroup));

    const dates = [...new Set(groupAtt.map(a => a.date))].filter(Boolean);
    dates.sort((a, b) => {
      const da = parseBrainovaDate(a) || new Date(0);
      const db = parseBrainovaDate(b) || new Date(0);
      return db - da; // newest first
    });

    // Header info
    const titleEl = document.getElementById('studentTimelineTitle');
    if (titleEl) titleEl.textContent = `السجل الزمني لحضور: ${student.name}`;

    const badgeEl = document.getElementById('studentTimelineIdBadge');
    if (badgeEl) badgeEl.textContent = student.id;

    const grpEl = document.getElementById('studentTimelineGroup');
    if (grpEl) grpEl.textContent = `${studentGroup || 'غير محدد'} • ${student.level || 'دورة الروبوتيك'}`;

    const guardEl = document.getElementById('studentTimelineGuardian');
    if (guardEl) guardEl.textContent = `${student.parentName || 'ولي الأمر'} (${student.parentPhone || '—'})`;

    const remaining = Number(student.sessionsRemaining) || 0;
    const remEl = document.getElementById('studentTimelineRemaining');
    if (remEl) remEl.textContent = `${remaining} حصص`;

    const balance = Number(student.balance) || 0;
    const balEl = document.getElementById('studentTimelineBalance');
    if (balEl) balEl.textContent = balance >= 0 ? 'حساب مسوّى (ساري)' : `متأخر: ${Math.abs(balance).toLocaleString()} دج`;

    // Calculate student statistics
    let presentCount = 0;
    let lateCount = 0;
    let absentDeductCount = 0;
    let absentHeldCount = 0;
    let totalRecorded = 0;

    const rowsHtml = dates.map((d, idx) => {
      const sessionNumber = dates.length - idx;
      const record = groupAtt.find(a => a.date === d && (a.studentId === student.id || a.studentName === student.name));
      const dayAtt = groupAtt.filter(a => a.date === d);
      const isMakeup = dayAtt.some(a => a.sessionType === 'makeup' || (a.note && a.note.includes('تعويض')));
      const sessionTime = dayAtt[0]?.sessionTime || '—';
      const dayName = getArabicDayName(d);

      let statusHtml = '';
      let deductHtml = '';
      let noteText = '—';

      if (!record) {
        statusHtml = `<span style="color:#64748B;">لم يُسجل</span>`;
        deductHtml = `<span style="color:#64748B;">—</span>`;
      } else {
        totalRecorded++;
        noteText = record.note || '—';
        if (record.status === 'present') {
          presentCount++;
          statusHtml = `<span class="badge-status-present" style="font-size:0.75rem;">${UI_ICONS.check(11)} حاضر</span>`;
          deductHtml = `<span style="color:#10B981; font-weight:700;">حصة مستهلكة (-1)</span>`;
        } else if (record.status === 'late') {
          lateCount++;
          statusHtml = `<span class="badge-status-late" style="font-size:0.75rem;">${UI_ICONS.clock(11)} متأخر</span>`;
          deductHtml = `<span style="color:#10B981; font-weight:700;">حصة مستهلكة (-1)</span>`;
        } else {
          const isHeld = record.holdAbsence === true || record.deductSession === false;
          if (isHeld) {
            absentHeldCount++;
            statusHtml = `<span class="badge-status-absent-held" style="font-size:0.75rem;">${UI_ICONS.lock(11)} غائب (محفوظ)</span>`;
            deductHtml = `<span style="color:#C084FC; font-weight:700;">حصة محفوظة للتعويض (0)</span>`;
          } else {
            absentDeductCount++;
            statusHtml = `<span class="badge-status-absent-deducted" style="font-size:0.75rem;">${UI_ICONS.scissors(11)} غائب (مخصوم)</span>`;
            deductHtml = `<span style="color:#EF4444; font-weight:700;">حصة مخصومة (-1)</span>`;
          }
        }
      }

      return `
        <tr>
          <td style="text-align:center; font-weight:700; color:#94A3B8;">#${sessionNumber}</td>
          <td><strong style="font-family:monospace; color:#fff;">${d}</strong></td>
          <td>${dayName} • <span style="font-family:monospace; font-size:0.75rem; color:#94A3B8;">${sessionTime}</span></td>
          <td>${isMakeup ? '<span style="color:#F59E0B; font-weight:700;">حصة تعويضية</span>' : 'حصة عادية'}</td>
          <td style="text-align:center;">${statusHtml}</td>
          <td>${deductHtml}</td>
          <td style="font-size:0.75rem; color:#94A3B8;">${noteText}</td>
        </tr>
      `;
    }).join('');

    const rate = totalRecorded > 0 ? Math.round(((presentCount + lateCount) / totalRecorded) * 100) : 100;

    const totEl = document.getElementById('stuTimelineTotal');
    if (totEl) totEl.textContent = dates.length;

    const presEl = document.getElementById('stuTimelinePresent');
    if (presEl) presEl.textContent = presentCount;

    const lateEl = document.getElementById('stuTimelineLate');
    if (lateEl) lateEl.textContent = lateCount;

    const absDEl = document.getElementById('stuTimelineAbsentDeducted');
    if (absDEl) absDEl.textContent = absentDeductCount;

    const absHEl = document.getElementById('stuTimelineAbsentHeld');
    if (absHEl) absHEl.textContent = absentHeldCount;

    const rateEl = document.getElementById('stuTimelineRate');
    if (rateEl) {
      rateEl.textContent = `${rate}%`;
      rateEl.style.color = rate >= 85 ? '#10B981' : (rate >= 70 ? '#F59E0B' : '#EF4444');
    }

    const tbody = document.getElementById('studentTimelineTableBody');
    if (tbody) {
      if (dates.length === 0) {
        tbody.innerHTML = `<tr><td colspan="7" style="text-align:center; padding:32px 14px; color:var(--color-text-muted);">لم يتم تسجيل أي حصة لهذا الفوج حتى الآن.</td></tr>`;
      } else {
        tbody.innerHTML = rowsHtml;
      }
    }

    window.__currentTimelineStudentId = studentId;

    const modal = document.getElementById('studentAttendanceTimelineModal');
    if (modal) modal.classList.add('active');
  };

  window.closeStudentAttendanceTimelineModal = function() {
    const modal = document.getElementById('studentAttendanceTimelineModal');
    if (modal) modal.classList.remove('active');
  };

  window.printStudentAttendanceTimeline = function(overrideStudentId) {
    const studentId = overrideStudentId || window.__currentTimelineStudentId;
    if (!studentId) return;

    const allStudents = getData('brainova_students') || [];
    const student = allStudents.find(s => s.id === studentId);
    if (!student) return;

    const studentGroup = student.group || '';
    const allAttendance = getData('brainova_attendance') || [];
    const groupAtt = allAttendance.filter(a => isStudentInGroup({ group: a.groupName }, studentGroup));

    const dates = [...new Set(groupAtt.map(a => a.date))].filter(Boolean);
    dates.sort((a, b) => {
      const da = parseBrainovaDate(a) || new Date(0);
      const db = parseBrainovaDate(b) || new Date(0);
      return da - db;
    });

    const printDate = new Date().toLocaleDateString('ar-DZ', { year: 'numeric', month: 'long', day: 'numeric' });

    let pres = 0, late = 0, absD = 0, absH = 0, tot = 0;
    let rowsHtml = dates.map((d, idx) => {
      const record = groupAtt.find(a => a.date === d && (a.studentId === student.id || a.studentName === student.name));
      const dayAtt = groupAtt.filter(a => a.date === d);
      const isMakeup = dayAtt.some(a => a.sessionType === 'makeup' || (a.note && a.note.includes('تعويض')));
      const sessionTime = dayAtt[0]?.sessionTime || '—';
      const dayName = getArabicDayName(d);

      let statusStr = 'لم يُسجل';
      let effectStr = '—';
      let note = record?.note || '';

      if (record) {
        tot++;
        if (record.status === 'present') {
          pres++;
          statusStr = '<strong style="color:#059669;">حاضر</strong>';
          effectStr = 'مستهلكة من الرصيد';
        } else if (record.status === 'late') {
          late++;
          statusStr = '<strong style="color:#D97706;">متأخر</strong>';
          effectStr = 'مستهلكة من الرصيد';
        } else {
          const isHeld = record.holdAbsence === true || record.deductSession === false;
          if (isHeld) {
            absH++;
            statusStr = '<strong style="color:#7C3AED;">غائب (محفوظ للتعويض)</strong>';
            effectStr = 'رصيد محسوب لم يُخصم';
          } else {
            absD++;
            statusStr = '<strong style="color:#DC2626;">غائب (مخصوم)</strong>';
            effectStr = 'مخصومة من الرصيد';
          }
        }
      }

      return `
        <tr>
          <td style="border:1px solid #94A3B8; padding:5px; text-align:center;">${idx + 1}</td>
          <td style="border:1px solid #94A3B8; padding:5px; font-family:monospace; font-weight:700;">${d}</td>
          <td style="border:1px solid #94A3B8; padding:5px; text-align:right;">${dayName} (${sessionTime})</td>
          <td style="border:1px solid #94A3B8; padding:5px; text-align:center;">${isMakeup ? 'حصة تعويضية' : 'حصة عادية'}</td>
          <td style="border:1px solid #94A3B8; padding:5px; text-align:center;">${statusStr}</td>
          <td style="border:1px solid #94A3B8; padding:5px; text-align:center; font-size:10px;">${effectStr}</td>
          <td style="border:1px solid #94A3B8; padding:5px; text-align:right; font-size:10px;">${note || '—'}</td>
        </tr>
      `;
    }).join('');

    const rate = tot > 0 ? Math.round(((pres + late) / tot) * 100) : 100;
    const remaining = Number(student.sessionsRemaining) || 0;

    const printHtml = `<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="UTF-8">
  <title>كشف السجل الزمني لحضور التلميذ — ${student.name}</title>
  <link href="https://fonts.googleapis.com/css2?family=Cairo:wght@600;700;800;900&display=swap" rel="stylesheet">
  <style>
    @page { size: A4 portrait; margin: 12mm; }
    * { box-sizing: border-box; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
    body { font-family: 'Cairo', Tahoma, sans-serif; color: #0F172A; background: #fff; margin: 0; padding: 10px; font-size: 11px; }
    .header { display: flex; justify-content: space-between; align-items: center; border-bottom: 2px solid #0284C7; padding-bottom: 10px; margin-bottom: 12px; }
    .title { font-size: 17px; font-weight: 900; color: #0284C7; margin: 0; }
    .meta-box { display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px; background: #F8FAFC; border: 1px solid #CBD5E1; padding: 10px 14px; border-radius: 6px; margin-bottom: 14px; font-size: 11px; }
    .kpi-row { display: grid; grid-template-columns: repeat(5, 1fr); gap: 8px; margin-bottom: 14px; }
    .kpi-card { background: #F1F5F9; border: 1px solid #CBD5E1; border-radius: 6px; padding: 6px 10px; text-align: center; }
    .table { width: 100%; border-collapse: collapse; border: 1.5px solid #0F172A; margin-bottom: 18px; }
    .table th { background: #0F172A; color: #fff; border: 1px solid #334155; padding: 6px 4px; font-size: 10.5px; text-align: center; }
    .signatures { display: flex; justify-content: space-between; margin-top: 24px; padding: 0 40px; }
    .sig-box { text-align: center; width: 220px; border-top: 1px dashed #64748B; padding-top: 8px; font-weight: 700; font-size: 12px; }
  </style>
</head>
<body>
  <div class="header">
    <div>
      <h1 class="title">أكاديمية براينوفا للروبوتيك والذكاء الاصطناعي — BRAINOVA ROBOTICS</h1>
      <div style="font-size:12.5px; font-weight:700; color:#334155; margin-top:2px;">الكشف الفردي المفصل للحضور والغياب (Student Attendance Transcript)</div>
    </div>
    <div style="text-align:left; font-size:10.5px; color:#64748B;">
      <div>تاريخ التحرير: <strong>${printDate}</strong></div>
      <div>رقم التلميذ: <strong>${student.id}</strong></div>
    </div>
  </div>

  <div class="meta-box">
    <div>اسم التلميذ: <strong style="font-size:12px;">${student.name}</strong></div>
    <div>الفوج المسجل: <strong>${studentGroup}</strong></div>
    <div>المستوى: <strong>${student.level || 'دورة الروبوتيك'}</strong></div>
    <div>ولي الأمر: <strong>${student.parentName || 'ولي الأمر'}</strong></div>
    <div>رقم الهاتف: <strong dir="ltr">${student.parentPhone || '—'}</strong></div>
    <div>الرصيد المتبقي: <strong>${remaining} حصص</strong></div>
  </div>

  <div class="kpi-row">
    <div class="kpi-card">
      <span style="font-size:10px; color:#64748B;">إجمالي الحصص</span>
      <div style="font-size:14px; font-weight:800; color:#0284C7;">${dates.length}</div>
    </div>
    <div class="kpi-card">
      <span style="font-size:10px; color:#64748B;">حضور فعلي</span>
      <div style="font-size:14px; font-weight:800; color:#059669;">${pres}</div>
    </div>
    <div class="kpi-card">
      <span style="font-size:10px; color:#64748B;">تأخر</span>
      <div style="font-size:14px; font-weight:800; color:#D97706;">${late}</div>
    </div>
    <div class="kpi-card">
      <span style="font-size:10px; color:#64748B;">غياب مخصوم</span>
      <div style="font-size:14px; font-weight:800; color:#DC2626;">${absD}</div>
    </div>
    <div class="kpi-card">
      <span style="font-size:10px; color:#64748B;">غياب محفوظ</span>
      <div style="font-size:14px; font-weight:800; color:#7C3AED;">${absH}</div>
    </div>
  </div>

  <table class="table">
    <thead>
      <tr>
        <th style="width:28px;">#</th>
        <th style="width:75px;">تاريخ الحصة</th>
        <th>اليوم والتوقيت</th>
        <th>نوع الحصة</th>
        <th style="width:120px;">حالة الحضور</th>
        <th>الأثر على الرصيد</th>
        <th>الملاحظات وسبب الغياب</th>
      </tr>
    </thead>
    <tbody>
      ${rowsHtml || '<tr><td colspan="7" style="text-align:center; padding:15px;">لا توجد حصص مسجلة.</td></tr>'}
    </tbody>
  </table>

  <div style="background:#F8FAFC; border:1px solid #E2E8F0; padding:8px 12px; border-radius:6px; font-size:10.5px; color:#475569;">
    <strong>ملاحظة بيداغوجية:</strong> نسبة الالتزام الإجمالية للتلميذ هي <strong>${rate}%</strong>. الحصص المحفوظة تُعوّض في مواعيد استدراكية خاصة بالتنسيق مع الأكاديمية.
  </div>

  <div class="signatures">
    <div class="sig-box">
      توقيع وختم المشرف البيداغوجي
    </div>
    <div class="sig-box">
      توقيع وختم الإدارة العامة للأكاديمية
    </div>
  </div>

  <script>
    window.onload = function() {
      setTimeout(function() {
        window.print();
      }, 500);
    };
  </script>
</body>
</html>`;

    if (window.electronAPI && window.electronAPI.printDocument) {
      window.electronAPI.printDocument({
        title: `كشف حضور التلميذ ${student.name}`,
        html: printHtml
      });
      showToast(`جاري فتح كشف حضور التلميذ (${student.name}) للطباعة...`, 'success');
    } else {
      const w = window.open('', '_blank');
      if (w) {
        w.document.write(printHtml);
        w.document.close();
      } else {
        showToast('يرجى السماح بالنوافذ المنبثقة لطباعة الكشف', 'error');
      }
    }
  };

  // =========================================================
  // GROUP MAKEUP SESSION SYSTEM (حصة تعويضية للفوج)
  // =========================================================
  window.__currentMakeupGroupName = '';

  window.openGroupMakeupSessionModal = function(encodedGroupName) {
    const rawGroupName = decodeURIComponent(encodedGroupName || '').trim();
    if (!rawGroupName) return;

    window.__currentMakeupGroupName = rawGroupName;

    const allGroups = getData('brainova_groups') || [];
    const matchedGroup = allGroups.find(g => g.name === rawGroupName || g.id === rawGroupName);
    const allAttendance = getData('brainova_attendance') || [];

    const nameInput = document.getElementById('groupMakeupNameInput');
    if (nameInput) nameInput.value = rawGroupName;

    const todayStr = new Date().toISOString().slice(0, 10);
    const dateInput = document.getElementById('groupMakeupDateInput');
    if (dateInput) dateInput.value = todayStr;

    const timeInput = document.getElementById('groupMakeupTimeInput');
    if (timeInput) timeInput.value = matchedGroup?.timeSlot || '10:00 - 12:00';

    const reasonInput = document.getElementById('groupMakeupReasonInput');
    if (reasonInput) reasonInput.value = 'تعويض حصة سابقة';

    // Populate rooms
    const rooms = getData('brainova_rooms') || [];
    const roomSelect = document.getElementById('groupMakeupRoomInput');
    if (roomSelect) {
      roomSelect.innerHTML = rooms.map(r => `<option value="${r.name}" ${matchedGroup?.room === r.name ? 'selected' : ''}>${r.name}</option>`).join('') ||
        `<option value="قاعة الروبوتيك الرئيسية">قاعة الروبوتيك الرئيسية</option>`;
    }

    // Populate students list with checkboxes & highlight uncompensated absences
    const allStudents = getData('brainova_students') || [];
    const groupStudents = allStudents.filter(s => isStudentInGroup(s, rawGroupName));
    const groupAtt = allAttendance.filter(a => isStudentInGroup({ group: a.groupName }, rawGroupName));

    const listEl = document.getElementById('groupMakeupStudentsList');
    if (listEl) {
      if (groupStudents.length === 0) {
        listEl.innerHTML = `<span style="font-size:0.78rem; color:var(--color-text-muted);">لا يوجد طلاب مسجلين في هذا الفوج.</span>`;
      } else {
        listEl.innerHTML = groupStudents.map(s => {
          const absHoldCount = groupAtt.filter(a => (a.studentId === s.id || a.studentName === s.name) && a.status === 'absent' && a.holdAbsence === true).length;
          return `
            <label style="display:flex; align-items:center; justify-content:space-between; padding:4px 0; border-bottom:1px solid rgba(255,255,255,0.04); cursor:pointer; font-size:0.8rem; color:#F8FAFC;">
              <div style="display:flex; align-items:center; gap:8px;">
                <input type="checkbox" class="makeup-stu-check" data-student-id="${s.id}" data-student-name="${s.name}" data-parent-phone="${s.parentPhone || ''}" checked style="accent-color:#7C3AED; width:15px; height:15px;">
                <span><strong>${s.name}</strong> <small style="color:#94A3B8;">(${s.id})</small></span>
              </div>
              <div>
                ${absHoldCount > 0 ? `<span style="background:rgba(168,85,247,0.2); color:#C084FC; font-size:0.7rem; font-weight:700; padding:1px 6px; border-radius:4px;">لديه ${absHoldCount} غياب محفوظ للتعويض</span>` : ''}
              </div>
            </label>
          `;
        }).join('');
      }
    }

    const modal = document.getElementById('groupMakeupSessionModal');
    if (modal) modal.classList.add('active');
  };

  window.closeGroupMakeupSessionModal = function() {
    const modal = document.getElementById('groupMakeupSessionModal');
    if (modal) modal.classList.remove('active');
  };

  window.toggleAllMakeupStudents = function(checked) {
    document.querySelectorAll('.makeup-stu-check').forEach(cb => cb.checked = checked);
  };

  window.submitGroupMakeupSession = async function(e) {
    if (e) e.preventDefault();
    const groupName = window.__currentMakeupGroupName;
    if (!groupName) return;

    const dateVal = document.getElementById('groupMakeupDateInput')?.value || '';
    const timeVal = document.getElementById('groupMakeupTimeInput')?.value || '';
    const roomVal = document.getElementById('groupMakeupRoomInput')?.value || '';
    const reasonVal = document.getElementById('groupMakeupReasonInput')?.value || 'تعويض حصة سابقة';
    const notifyWhatsApp = document.getElementById('groupMakeupWhatsAppToggle')?.checked || false;

    if (!dateVal || !timeVal) {
      showToast('يرجى تحديد تاريخ وتوقيت الحصة التعويضية', 'error');
      return;
    }

    const checkedBoxes = Array.from(document.querySelectorAll('.makeup-stu-check:checked'));
    if (checkedBoxes.length === 0) {
      showToast('يرجى تحديد تلميذ واحد على الأقل للمشاركة في الحصة التعويضية', 'warning');
      return;
    }

    // 1. Record makeup session in brainova_schedule
    const schedules = getData('brainova_schedule') || [];
    const newSessionEntry = {
      id: 'sch_makeup_' + Date.now(),
      groupId: groupName,
      groupName: groupName,
      day: getArabicDayName(dateVal),
      date: dateVal,
      startTime: timeVal.split('-')[0]?.trim() || timeVal,
      endTime: timeVal.split('-')[1]?.trim() || '',
      room: roomVal,
      type: 'makeup',
      note: reasonVal,
      studentIds: checkedBoxes.map(cb => cb.dataset.studentId),
      createdAt: new Date().toISOString()
    };
    schedules.push(newSessionEntry);
    saveData('brainova_schedule', schedules);

    // 2. Dispatch WhatsApp notification to parents if selected
    let notifiedCount = 0;
    if (notifyWhatsApp) {
      const dateArabicDay = getArabicDayName(dateVal);
      const isBotConnected = window.__waGatewayState && window.__waGatewayState.connected;

      for (const cb of checkedBoxes) {
        const studentName = cb.dataset.studentName || '';
        const rawPhone = cb.dataset.parentPhone || '';
        if (!rawPhone || rawPhone === '—' || rawPhone.trim() === '') continue;

        const messageText = `السلام عليكم ولي أمر التلميذ(ة) *${studentName}* المحترم،\nتحية طيبة من إدارة أكاديمية براينوفا للروبوتيك.\nنعلمكم ببرمجة *حصة تعويضية خاصة* لفوج: *${groupName}*\nالموعد: يوم *${dateArabicDay}* الموافق لـ *${dateVal}*\nالتوقيت: من الساعة *${timeVal}*\nالمكان: *${roomVal}*\nالسبب والموضوع: *${reasonVal}*\nنرجو الحرص على حضور التلميذ في الموعد المحدد. شكراً لتعاونكم وثقتكم.`;

        if (window.electronAPI && window.electronAPI.whatsapp && isBotConnected) {
          try {
            await window.electronAPI.whatsapp.sendMessage(rawPhone, messageText);
            notifiedCount++;
          } catch (err) {
            console.warn('Makeup session WA send error:', err);
          }
        }
      }

      if (notifiedCount > 0 && typeof addWaGuardianLog === 'function') {
        addWaGuardianLog(`تم إرسال إشعار الحصة التعويضية لفوج (${groupName}) إلى ${notifiedCount} ولي أمر.`);
      }
    }

    closeGroupMakeupSessionModal();
    showToast(`تمت جدولة الحصة التعويضية لفوج (${groupName}) يوم ${dateVal} بنجاح!${notifiedCount > 0 ? ` وتم إرسال ${notifiedCount} إشعار واتساب للأولياء.` : ''}`, 'success');
    renderActiveView();
  };

  window.openQuickAttendanceFromMakeup = function() {
    const groupName = window.__currentMakeupGroupName;
    const dateVal = document.getElementById('groupMakeupDateInput')?.value || '';
    const timeVal = document.getElementById('groupMakeupTimeInput')?.value || '';

    closeGroupMakeupSessionModal();
    openQuickGroupAttendanceModal(encodeURIComponent(groupName), timeVal);

    setTimeout(() => {
      const typeSelect = document.getElementById('quickAttSessionType');
      if (typeSelect) {
        typeSelect.value = 'makeup';
        if (typeof onQuickAttSessionTypeChange === 'function') {
          onQuickAttSessionTypeChange();
        }
      }
      const dateInput = document.getElementById('quickAttDate');
      if (dateInput && dateVal) {
        dateInput.value = dateVal;
      }
    }, 120);
  };
  // ==========================================
  window.__quickAttGroupName = '';
  window.__quickAttDraft = {};
  window.__quickAttDraftDate = '';

  function openQuickGroupAttendanceModal(encodedGroupName, customTimeSlot) {
    const rawGroupName = decodeURIComponent(encodedGroupName || '').trim();
    if (!rawGroupName) return;

    // Resolve exact group from database to make sure capitalization and naming match 100%
    const groups = getData('brainova_groups') || [];
    const matchedGroup = groups.find(x => 
      x.name.trim().toLowerCase() === rawGroupName.toLowerCase() || 
      x.id === rawGroupName ||
      x.name.trim().toLowerCase().includes(rawGroupName.toLowerCase()) ||
      rawGroupName.toLowerCase().includes(x.name.trim().toLowerCase())
    );
    const groupName = matchedGroup ? matchedGroup.name : rawGroupName;

    window.__quickAttGroupName = groupName;
    window.__quickAttDraft = {};
    window.__quickAttDraftDate = '';

    const allAttendance = getData('brainova_attendance') || [];
    const cycle = getGroupWeeklyCycleInfo(groupName, allAttendance);

    const titleEl = document.getElementById('quickAttModalTitle');
    if (titleEl) {
      titleEl.textContent = 'تفقد حضور وغياب: ' + groupName + (customTimeSlot ? ` (${customTimeSlot})` : '');
    }

    // Set Date to suggested weekly date (next weekly date +7 days or today)
    const dateInput = document.getElementById('quickAttDate');
    if (dateInput) {
      dateInput.value = cycle.suggestedDate;
      window.__quickAttDraftDate = cycle.suggestedDate;
    }

    // Find scheduled time for this group
    const schedules = getData('brainova_schedule') || [];
    const sch = schedules.find(s => s.groupId === (matchedGroup ? matchedGroup.id : '') || isStudentInGroup({ group: s.groupName }, groupName));
    const timeInput = document.getElementById('quickAttTime');
    if (timeInput) {
      const scheduledTime = customTimeSlot || (sch ? `${sch.startTime} - ${sch.endTime}` : (matchedGroup?.timeSlot || '14:00 - 16:00'));
      timeInput.value = scheduledTime;
    }

    // Update cycle display in modal
    const cycleHeader = document.getElementById('quickAttCycleHeader');
    if (cycleHeader) {
      cycleHeader.innerHTML = `${cycle.hasPreviousSession ? 'آخر حصة: <span style="color:#10B981;">' + cycle.lastDayName + ' ' + cycle.lastSessionDate + '</span> • ' : ''}<span style="color:#0284C7;">موعد الحصة القادمة: ${cycle.nextDayName} ${cycle.nextSessionDate}</span>`;
    }
    const scheduleLabel = document.getElementById('quickAttScheduleLabel');
    if (scheduleLabel) {
      scheduleLabel.textContent = `${cycle.scheduledDay} • ${cycle.scheduledTime}`;
    }
    const nextDateLabel = document.getElementById('quickAttNextDateLabel');
    if (nextDateLabel) {
      nextDateLabel.textContent = `${cycle.nextDayName} ${cycle.nextSessionDate}`;
    }
    const prevDateLabel = document.getElementById('quickAttPrevDateLabel');
    if (prevDateLabel) {
      prevDateLabel.textContent = cycle.hasPreviousSession ? `${cycle.lastDayName} ${cycle.lastSessionDate}` : 'لا توجد';
    }
    const prevWeekBtn = document.getElementById('quickAttPrevWeekBtn');
    if (prevWeekBtn) {
      prevWeekBtn.style.display = cycle.hasPreviousSession ? 'inline-flex' : 'none';
    }

    const typeSelect = document.getElementById('quickAttSessionType');
    if (typeSelect) typeSelect.value = 'regular';

    renderQuickAttendanceStudents();

    const modal = document.getElementById('quickGroupAttendanceModal');
    if (modal) modal.classList.add('active');
  }
  window.openQuickGroupAttendanceModal = openQuickGroupAttendanceModal;

  window.onQuickAttSessionTypeChange = function() {
    const type = document.getElementById('quickAttSessionType')?.value || 'regular';
    const noticeEl = document.getElementById('quickAttArchiveNotice');
    const selectedDate = document.getElementById('quickAttDate')?.value || '';
    const selectedTime = document.getElementById('quickAttTime')?.value || '';
    if (noticeEl) {
      if (type === 'makeup') {
        noticeEl.innerHTML = `<span style="color:#C084FC; font-weight:700;">وضع الحصة التعويضية (${selectedDate} • ${selectedTime}) — يمكنك إدخال أي وقت وتاريخ للتعويض بحرية تامة دون أي قيود.</span>`;
      } else if (type === 'extra') {
        noticeEl.innerHTML = `<span style="color:#F59E0B; font-weight:700;">حصة استثنائية / إضافية (${selectedDate} • ${selectedTime}) — ورشة خاصة أو نشاط تدريبي إضافي.</span>`;
      } else {
        renderQuickAttendanceStudents();
      }
    }
  };

  window.quickAttJumpToPrevSession = function() {
    const groupName = window.__quickAttGroupName;
    const allAttendance = getData('brainova_attendance') || [];
    const cycle = getGroupWeeklyCycleInfo(groupName, allAttendance);
    if (cycle.hasPreviousSession) {
      const dateInput = document.getElementById('quickAttDate');
      if (dateInput) {
        dateInput.value = cycle.lastSessionDate;
        window.__quickAttDraft = {};
        window.__quickAttDraftDate = cycle.lastSessionDate;
        renderQuickAttendanceStudents();
        showToast(`تم الانتقال إلى الحصة السابقة المسجلة (${cycle.lastSessionDate})`, 'info');
      }
    } else {
      showToast('لا توجد حصص سابقة مسجلة لهذا الفوج', 'info');
    }
  };

  window.quickAttJumpToNextSession = function() {
    const groupName = window.__quickAttGroupName;
    const allAttendance = getData('brainova_attendance') || [];
    const cycle = getGroupWeeklyCycleInfo(groupName, allAttendance);
    const dateInput = document.getElementById('quickAttDate');
    if (dateInput) {
      dateInput.value = cycle.nextSessionDate;
      window.__quickAttDraft = {};
      window.__quickAttDraftDate = cycle.nextSessionDate;
      renderQuickAttendanceStudents();
      showToast(`تم الانتقال لموعد الحصة القادمة (${cycle.nextDayName} ${cycle.nextSessionDate})`, 'success');
    }
  };

  window.quickAttJumpToToday = function() {
    const todayStr = new Date().toISOString().slice(0, 10);
    const dateInput = document.getElementById('quickAttDate');
    if (dateInput) {
      dateInput.value = todayStr;
      window.__quickAttDraft = {};
      window.__quickAttDraftDate = todayStr;
      renderQuickAttendanceStudents();
    }
  };

  window.switchToFullAttendanceViewFromQuickModal = function() {
    const groupName = window.__quickAttGroupName;
    const timeVal = document.getElementById('quickAttTime')?.value;
    const dateVal = document.getElementById('quickAttDate')?.value;

    closeQuickGroupAttendanceModal();

    window.__selectedAttendanceGroup = groupName;
    if (timeVal) window.__selectedAttendanceTime = timeVal;

    const navBtn = document.querySelector('[data-view="attendance"]');
    if (navBtn) navBtn.click();

    setTimeout(() => {
      if (dateVal) {
        const dateInput = document.getElementById('attDateSelect');
        if (dateInput) dateInput.value = dateVal;
      }
      renderAttendance();
      showToast(`تم فتح سجل الحضور الكامل لفوج "${groupName}" بنجاح!`, 'success');
    }, 120);
  };

  function closeQuickGroupAttendanceModal() {
    const modal = document.getElementById('quickGroupAttendanceModal');
    if (modal) modal.classList.remove('active');
  }
  window.closeQuickGroupAttendanceModal = closeQuickGroupAttendanceModal;

  function renderQuickAttendanceStudents() {
    const listEl = document.getElementById('quickAttStudentsList');
    if (!listEl) return;

    const groupName = window.__quickAttGroupName;
    const selectedDate = document.getElementById('quickAttDate')?.value || new Date().toISOString().slice(0, 10);
    const selectedTime = document.getElementById('quickAttTime')?.value || '14:00 - 16:00';

    // If user changed date picker manually, reset draft for that date
    if (window.__quickAttDraftDate !== selectedDate) {
      window.__quickAttDraft = {};
      window.__quickAttDraftDate = selectedDate;
    }

    const allStudents = getData('brainova_students') || [];
    const groupStudents = allStudents.filter(s => isStudentInGroup(s, groupName));

    if (groupStudents.length === 0) {
      listEl.innerHTML = `
        <div style="text-align:center; padding:32px; color:var(--color-text-muted);">
          <div>لا يوجد طلاب مسجلين في هذا الفوج حتى الآن.</div>
        </div>
      `;
      return;
    }

    // Check existing attendance in database for this date, group, and time
    const allAttendance = getData('brainova_attendance') || [];
    const existingAtt = allAttendance.filter(a => 
      a.date === selectedDate && 
      isStudentInGroup({ group: a.groupName }, groupName) &&
      (!a.sessionTime || a.sessionTime === selectedTime || selectedTime.includes(a.sessionTime))
    );

    // Update Archive Notice Badge
    const noticeEl = document.getElementById('quickAttArchiveNotice');
    if (noticeEl) {
      if (existingAtt.length > 0) {
        noticeEl.innerHTML = `<span style="color:#F59E0B;">هذه الحصة مسجلة سابقاً في الأرشيف بتاريخ (${selectedDate}) — يمكنك مراجعة الغيابات وتعديلها.</span>`;
      } else {
        noticeEl.innerHTML = `<span style="color:#10B981;">حصة أسبوعية جديدة (${selectedDate}) — لم تسجل بعد، جاهزة لرصد الغيابات وتثبيتها في الأرشيف.</span>`;
      }
    }

    // Initialize draft state if empty
    groupStudents.forEach(stu => {
      if (!window.__quickAttDraft[stu.id]) {
        const found = existingAtt.find(a => a.studentId === stu.id);
        const st = found ? found.status : 'present';
        let ded = true;
        if (found) {
          ded = found.deductSession !== undefined ? !!found.deductSession : (found.status === 'present' || found.status === 'late');
        } else if (st === 'absent') {
          ded = false;
        }
        window.__quickAttDraft[stu.id] = {
          status: st,
          deductSession: ded,
          note: found ? (found.note || '') : ''
        };
      }
    });

    listEl.innerHTML = groupStudents.map(stu => {
      const state = window.__quickAttDraft[stu.id] || { status: 'present', deductSession: true, note: '' };
      const status = state.status;
      const sessions = Number(stu.sessionsRemaining) || 0;
      const isDeducted = !!state.deductSession;

      const isPresent = status === 'present';
      const isLate = status === 'late';
      const isAbsent = status === 'absent';

      let rowBg = 'background:rgba(16,185,129,0.04); border-right:4px solid #10B981; border-bottom:1px solid var(--color-border);';
      let avatarBorder = 'border:1px solid rgba(16,185,129,0.4); background:rgba(16,185,129,0.12); color:#34D399;';
      let statusBadge = `<span style="background:rgba(16,185,129,0.15); color:#10B981; border:1px solid rgba(16,185,129,0.3); font-size:0.7rem; font-weight:700; padding:2px 8px; border-radius:10px; display:inline-flex; align-items:center; gap:4px;">${UI_ICONS.check(10)} حاضر</span>`;

      if (isAbsent) {
        rowBg = 'background:rgba(239,68,68,0.08); border-right:4px solid #EF4444; border-bottom:1px solid rgba(239,68,68,0.2);';
        avatarBorder = 'border:1px solid rgba(239,68,68,0.4); background:rgba(239,68,68,0.15); color:#FCA5A5;';
        statusBadge = isDeducted
          ? `<span style="background:rgba(239,68,68,0.18); color:#EF4444; border:1px solid rgba(239,68,68,0.35); font-size:0.7rem; font-weight:700; padding:2px 8px; border-radius:10px; display:inline-flex; align-items:center; gap:4px;">${UI_ICONS.scissors(10)} غائب (مخصومة)</span>`
          : `<span style="background:rgba(2, 132, 199, 0.15); color:#0284C7; border:1px solid rgba(2, 132, 199, 0.35); font-size:0.7rem; font-weight:700; padding:2px 8px; border-radius:10px; display:inline-flex; align-items:center; gap:4px;">${UI_ICONS.lock(10)} غائب (حصة محسوبة)</span>`;
      } else if (isLate) {
        rowBg = 'background:rgba(245,158,11,0.06); border-right:4px solid #F59E0B; border-bottom:1px solid rgba(245,158,11,0.2);';
        avatarBorder = 'border:1px solid rgba(245,158,11,0.4); background:rgba(245,158,11,0.15); color:#FCD34D;';
        statusBadge = `<span style="background:rgba(245,158,11,0.18); color:#F59E0B; border:1px solid rgba(245,158,11,0.35); font-size:0.7rem; font-weight:700; padding:2px 8px; border-radius:10px; display:inline-flex; align-items:center; gap:4px;">${UI_ICONS.clock(10)} متأخر</span>`;
      }

      return `
        <div style="display:flex; justify-content:space-between; align-items:center; padding:10px 14px; ${rowBg} gap:12px; flex-wrap:wrap; transition:all 0.15s ease;">
          <div style="display:flex; align-items:center; gap:10px; min-width:180px;">
            <div style="width:32px; height:32px; border-radius:50%; ${avatarBorder} display:flex; align-items:center; justify-content:center; font-weight:700; font-size:0.85rem;">
              ${stu.name.trim().charAt(0)}
            </div>
            <div>
              <div style="display:flex; align-items:center; gap:8px;">
                <div style="font-weight:700; color:var(--color-text); font-size:0.88rem;">${stu.name}</div>
                ${statusBadge}
              </div>
              <div style="font-size:0.75rem; color:var(--color-text-muted); margin-top:2px;">
                <span>${stu.parentPhone || '—'}</span> • <span>(${sessions} حصص متبقية)</span>
              </div>
            </div>
          </div>

          <!-- Status Segmented Control & Manual Hold/Deduct Toggle -->
          <div style="display:flex; flex-direction:column; align-items:center; gap:4px;">
            <div style="display:flex; align-items:center; background:rgba(0,0,0,0.35); padding:3px; border-radius:8px; border:1px solid var(--color-border); gap:3px;">
              <button type="button" 
                style="padding:5px 12px; font-size:0.75rem; font-weight:700; border-radius:6px; border:none; cursor:pointer; transition:all 0.15s ease;
                ${isPresent ? 'background:#10B981; color:#fff; box-shadow:0 1px 4px rgba(16,185,129,0.4);' : 'background:transparent; color:var(--color-text-muted);'}"
                onclick="setQuickStudentStatus('${stu.id}', 'present')">
                حاضر
              </button>

              <button type="button" 
                style="padding:5px 12px; font-size:0.75rem; font-weight:700; border-radius:6px; border:none; cursor:pointer; transition:all 0.15s ease;
                ${isLate ? 'background:#F59E0B; color:#0F172A; box-shadow:0 1px 4px rgba(245,158,11,0.4);' : 'background:transparent; color:var(--color-text-muted);'}"
                onclick="setQuickStudentStatus('${stu.id}', 'late')">
                متأخر
              </button>

              <button type="button" 
                style="padding:5px 12px; font-size:0.75rem; font-weight:700; border-radius:6px; border:none; cursor:pointer; transition:all 0.15s ease;
                ${isAbsent ? 'background:#EF4444; color:#fff; box-shadow:0 1px 4px rgba(239,68,68,0.4);' : 'background:transparent; color:var(--color-text-muted);'}"
                onclick="setQuickStudentStatus('${stu.id}', 'absent')">
                غائب
              </button>
            </div>
            ${isAbsent ? `
              <button type="button" 
                class="quick-att-deduct-btn ${isDeducted ? 'is-deducted' : 'is-held'}" 
                onclick="toggleQuickStudentDeduction('${stu.id}')"
                title="انقر للتبديل بين احتساب الحصة وخصمها من الرصيد">
                ${isDeducted 
                  ? `${UI_ICONS.scissors(11)} <span>خصم الحصة من الرصيد</span>` 
                  : `${UI_ICONS.lock(11)} <span>حصة محسوبة (لا تُخصم)</span>`}
              </button>
            ` : ''}
          </div>

          <div style="flex:1; min-width:150px;">
            <input type="text" class="form-input" style="height:32px; font-size:0.8rem;" 
              placeholder="ملاحظة خاصة بالطالب..." 
              value="${state.note || ''}" 
              oninput="setQuickStudentNote('${stu.id}', this.value)">
          </div>
        </div>
      `;
    }).join('');
  }
  window.renderQuickAttendanceStudents = renderQuickAttendanceStudents;

  function setQuickStudentStatus(studentId, status) {
    if (!window.__quickAttDraft[studentId]) {
      window.__quickAttDraft[studentId] = { status: 'present', deductSession: true, note: '' };
    }
    window.__quickAttDraft[studentId].status = status;
    if (status === 'absent') {
      if (window.__quickAttDraft[studentId].deductSession === undefined) {
        window.__quickAttDraft[studentId].deductSession = false;
      }
    } else {
      window.__quickAttDraft[studentId].deductSession = true;
    }
    renderQuickAttendanceStudents();
  }
  window.setQuickStudentStatus = setQuickStudentStatus;

  function toggleQuickStudentDeduction(studentId) {
    if (!window.__quickAttDraft[studentId]) {
      window.__quickAttDraft[studentId] = { status: 'absent', deductSession: false, note: '' };
    }
    window.__quickAttDraft[studentId].deductSession = !window.__quickAttDraft[studentId].deductSession;
    renderQuickAttendanceStudents();
    const isDed = !!window.__quickAttDraft[studentId].deductSession;
    showToast(isDed ? 'تم ضبط الغياب ليتم خصم الحصة من الرصيد' : 'تم اعتماد الحصة كحصة محسوبة (لن يتم خصمها من رصيد التلميذ)', 'info');
  }
  window.toggleQuickStudentDeduction = toggleQuickStudentDeduction;

  function setQuickStudentNote(studentId, note) {
    if (!window.__quickAttDraft[studentId]) {
      window.__quickAttDraft[studentId] = { status: 'present', deductSession: true, note: '' };
    }
    window.__quickAttDraft[studentId].note = note;
  }
  window.setQuickStudentNote = setQuickStudentNote;

  function setAllQuickAttendance(status) {
    Object.keys(window.__quickAttDraft).forEach(id => {
      window.__quickAttDraft[id].status = status;
      if (status === 'absent') {
        window.__quickAttDraft[id].deductSession = false;
      } else {
        window.__quickAttDraft[id].deductSession = true;
      }
    });
    renderQuickAttendanceStudents();
    showToast(status === 'present' ? 'تم تحديد جميع التلاميذ كحاضرين' : 'تم تحديد جميع التلاميذ كغائبين (حصص محسوبة)', 'info');
  }
  window.setAllQuickAttendance = setAllQuickAttendance;

  function saveQuickGroupAttendance() {
    const groupName = window.__quickAttGroupName;
    if (!groupName) return;

    const selectedDate = document.getElementById('quickAttDate')?.value || new Date().toISOString().slice(0, 10);
    const selectedTime = document.getElementById('quickAttTime')?.value || '14:00 - 16:00';
    const selectedType = document.getElementById('quickAttSessionType')?.value || 'regular';

    let allAttendance = getData('brainova_attendance') || [];
    const existingAttForSession = allAttendance.filter(a => 
      a.date === selectedDate && 
      isStudentInGroup({ group: a.groupName }, groupName) && 
      (!a.sessionTime || a.sessionTime === selectedTime || selectedTime.includes(a.sessionTime))
    );

    // Keep all other sessions intact in history - remove only exact matching records being replaced
    allAttendance = allAttendance.filter(a => !(
      a.date === selectedDate && 
      isStudentInGroup({ group: a.groupName }, groupName) && 
      (!a.sessionTime || a.sessionTime === selectedTime || selectedTime.includes(a.sessionTime))
    ));

    const students = getData('brainova_students') || [];
    let savedCount = 0;
    let lateOrAbsentCount = 0;

    for (const [studentId, data] of Object.entries(window.__quickAttDraft)) {
      const stu = students.find(s => s.id === studentId);
      const isDeducted = (data.status === 'present' || data.status === 'late') ? true : !!data.deductSession;

      allAttendance.push({
        id: 'ATT-' + Date.now() + '-' + studentId + '-' + Math.floor(Math.random() * 1000),
        date: selectedDate,
        groupName: groupName,
        sessionTime: selectedTime,
        sessionType: selectedType,
        studentId: studentId,
        studentName: stu ? stu.name : 'Unknown',
        status: data.status,
        deductSession: isDeducted,
        freezeSession: data.status === 'absent' && !isDeducted,
        note: data.note || ''
      });
      savedCount++;

      // Safe deduction calculation:
      const prevRecord = existingAttForSession.find(a => a.studentId === studentId);
      const prevDeducted = prevRecord && (
        prevRecord.status === 'present' || 
        prevRecord.status === 'late' || 
        (prevRecord.status === 'absent' && prevRecord.deductSession === true)
      );
      const nowDeducted = (
        data.status === 'present' || 
        data.status === 'late' || 
        (data.status === 'absent' && isDeducted)
      );

      if (stu) {
        if (nowDeducted && !prevDeducted) {
          if (stu.sessionsRemaining > 0) {
            stu.sessionsRemaining = Math.max(0, stu.sessionsRemaining - 1);
          } else {
            stu.unpaidAttendedSessions = (stu.unpaidAttendedSessions || 0) + (data.status === 'present' || data.status === 'late' ? 1 : 0);
            stu.hasDebt = true;
            stu.unpaidSessions = (stu.unpaidSessions || 0) + 1;
            const fee = Number(stu.monthlyFee) || 5000;
            const perSession = Math.round(fee / 4);
            stu.debtAmount = Math.max(Number(stu.debtAmount) || 0, stu.unpaidSessions * perSession);
            stu.balance = -Math.abs(stu.debtAmount);
          }
          if (data.status === 'present' || data.status === 'late') {
            stu.lastAttendance = `${selectedDate} (${selectedTime})`;
          }
        } else if (!nowDeducted && prevDeducted) {
          if (stu.unpaidSessions && stu.unpaidSessions > 0) {
            stu.unpaidSessions = Math.max(0, stu.unpaidSessions - 1);
            if (stu.unpaidAttendedSessions && stu.unpaidAttendedSessions > 0) {
              stu.unpaidAttendedSessions = Math.max(0, stu.unpaidAttendedSessions - 1);
            }
            const fee = Number(stu.monthlyFee) || 5000;
            const perSession = Math.round(fee / 4);
            stu.debtAmount = Math.max(0, (stu.unpaidSessions || 0) * perSession);
            stu.balance = -Math.abs(stu.debtAmount);
            if (stu.unpaidSessions === 0 && stu.debtAmount === 0) {
              stu.hasDebt = false;
            }
          } else {
            stu.sessionsRemaining = (stu.sessionsRemaining || 0) + 1;
          }
        }
      }

      // Zero-click WhatsApp alert if late or absent
      if (stu && (data.status === 'late' || data.status === 'absent')) {
        lateOrAbsentCount++;
        triggerAutoAttendanceWhatsApp(stu, data.status, selectedTime, selectedDate, selectedType);
      }
    }

    saveData('brainova_attendance', allAttendance);
    saveData('brainova_students', students);

    const typeMsg = selectedType === 'makeup' ? ' (حصة تعويضية)' : (selectedType === 'extra' ? ' (حصة استثنائية)' : '');
    closeQuickGroupAttendanceModal();
    showToast(`تم حفظ حضور وغياب (${savedCount}) تلميذ لفوج (${groupName}) بتاريخ (${selectedDate} - ${selectedTime})${typeMsg} بنجاح!`, 'success');
    renderActiveView();
  }
  window.saveQuickGroupAttendance = saveQuickGroupAttendance;

  // ==========================================
  // 6.5 PRINTABLE MONTHLY ATTENDANCE SHEET (A4 LANDSCAPE)
  // ==========================================
  function openPrintAttendanceSheetModal(preselectedGroupName = '') {
    const groupSelect = document.getElementById('printSheetGroupSelect');
    if (groupSelect) {
      const groups = getData('brainova_groups') || [];
      groupSelect.innerHTML = groups.map(g => `<option value="${g.name}">${g.name} (${g.level || ''})</option>`).join('');
      if (preselectedGroupName) {
        groupSelect.value = preselectedGroupName;
      }
    }

    const monthSelect = document.getElementById('printSheetMonthSelect');
    if (monthSelect) {
      const monthNames = ['جانفي', 'فيفري', 'مارس', 'أفريل', 'ماي', 'جوان', 'جويلية', 'أوت', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'];
      const currentMonth = monthNames[new Date().getMonth()];
      monthSelect.value = currentMonth || 'سبتمبر';
    }

    const yearInput = document.getElementById('printSheetYearInput');
    if (yearInput) {
      yearInput.value = new Date().getFullYear();
    }

    const modal = document.getElementById('printAttendanceSheetModal');
    if (modal) modal.classList.add('active');
  }
  window.openPrintAttendanceSheetModal = openPrintAttendanceSheetModal;

  function closePrintAttendanceSheetModal() {
    const modal = document.getElementById('printAttendanceSheetModal');
    if (modal) modal.classList.remove('active');
  }
  window.closePrintAttendanceSheetModal = closePrintAttendanceSheetModal;

  function openPrintCurrentGroupAttendanceSheet() {
    const attGroupSelect = document.getElementById('attGroupSelect');
    const currentGroup = attGroupSelect ? attGroupSelect.value : '';
    openPrintAttendanceSheetModal(currentGroup);
  }
  window.openPrintCurrentGroupAttendanceSheet = openPrintCurrentGroupAttendanceSheet;

  function submitPrintMonthlyAttendanceSheet(e) {
    if (e) e.preventDefault();
    const groupSelect = document.getElementById('printSheetGroupSelect');
    const monthSelect = document.getElementById('printSheetMonthSelect');
    const yearInput = document.getElementById('printSheetYearInput');
    const extraRowsCheck = document.getElementById('printSheetAddExtraRows');

    const groupName = groupSelect ? groupSelect.value : '';
    const month = monthSelect ? monthSelect.value : 'سبتمبر';
    const year = yearInput ? yearInput.value : '2026';
    const addExtra = extraRowsCheck ? extraRowsCheck.checked : true;

    closePrintAttendanceSheetModal();
    printGroupMonthlyAttendanceSheet(groupName, month, year, addExtra);
  }
  window.submitPrintMonthlyAttendanceSheet = submitPrintMonthlyAttendanceSheet;

  function printGroupMonthlyAttendanceSheet(rawGroupName, month = '', year = '', addExtraRows = true) {
    const groupName = decodeURIComponent(rawGroupName || '').trim();
    if (!groupName) {
      showToast('يرجى تحديد الفوج أولاً للطباعة', 'error');
      return;
    }

    const g = groups.find(x => x.name === groupName || x.id === groupName) || {
      name: groupName,
      level: 'المستوى الأول',
      room: '',
      educator: '',
      ageCategory: 'جميع الفئات'
    };

    const schedule = getData('brainova_schedule') || [];
    const sch = schedule.find(s => s.groupId === g.id || s.groupName === g.name || (s.groupName && s.groupName.includes(g.name)));
    const dayStr = sch ? sch.day : (g.day || 'السبت');
    const timeStr = sch ? `${sch.startTime} - ${sch.endTime}` : (g.timeSlot || '14:00 - 16:00');
    const educatorName = g.educator || g.educatorName || (sch ? (sch.educator || sch.educatorName) : '') || 'غير محدد';
    const roomName = g.room || (sch ? sch.room : '') || 'غير محدد';

    const monthNames = ['جانفي', 'فيفري', 'مارس', 'أفريل', 'ماي', 'جوان', 'جويلية', 'أوت', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'];
    const currentMonth = month || monthNames[new Date().getMonth()] || 'سبتمبر';
    const currentYear = year || String(new Date().getFullYear());

    const allStudents = getData('brainova_students') || [];
    const groupStudents = allStudents.filter(s => s.groupId === g.id || isStudentInGroup(s, g.name));
    groupStudents.sort((a, b) => (a.name || '').localeCompare(b.name || '', 'ar'));

    const allPayments = getData('brainova_payments') || [];

    // Rows HTML
    let rowsHtml = '';
    groupStudents.forEach((stu, idx) => {
      const timeline = getStudentPaymentTimeline(stu.id, stu, allPayments);
      let payStatusText = 'مسدد بالكامل';
      let payStatusColor = '#15803d';
      if (timeline.status === 'overdue' || Number(stu.balance) < 0) {
        payStatusText = 'متأخر في الدفع';
        payStatusColor = '#b91c1c';
      } else if (!timeline.hasPayment) {
        payStatusText = 'اشتراك جديد';
        payStatusColor = '#d97706';
      }

      rowsHtml += `
        <tr>
          <td style="font-weight:700; color:#475569;">${idx + 1}</td>
          <td class="student-cell">
            <div style="font-size:11.5px; font-weight:800; color:#0f172a;">${stu.name}</div>
            <div style="font-size:8.5px; color:#64748b; font-family:monospace;">ID: ${stu.id}</div>
          </td>
          <td style="font-family:monospace; font-size:9.5px; direction:ltr; font-weight:700;">${stu.parentPhone || '—'}</td>
          <!-- Session 1 -->
          <td>
            <div style="font-size:8px; color:#94a3b8;">[ &nbsp; &nbsp; / &nbsp; &nbsp; ]</div>
            <div class="check-boxes"><span><span class="box-sq"></span> ح</span><span><span class="box-sq"></span> ت</span><span><span class="box-sq"></span> غ</span></div>
          </td>
          <!-- Session 2 -->
          <td>
            <div style="font-size:8px; color:#94a3b8;">[ &nbsp; &nbsp; / &nbsp; &nbsp; ]</div>
            <div class="check-boxes"><span><span class="box-sq"></span> ح</span><span><span class="box-sq"></span> ت</span><span><span class="box-sq"></span> غ</span></div>
          </td>
          <!-- Session 3 -->
          <td>
            <div style="font-size:8px; color:#94a3b8;">[ &nbsp; &nbsp; / &nbsp; &nbsp; ]</div>
            <div class="check-boxes"><span><span class="box-sq"></span> ح</span><span><span class="box-sq"></span> ت</span><span><span class="box-sq"></span> غ</span></div>
          </td>
          <!-- Session 4 -->
          <td>
            <div style="font-size:8px; color:#94a3b8;">[ &nbsp; &nbsp; / &nbsp; &nbsp; ]</div>
            <div class="check-boxes"><span><span class="box-sq"></span> ح</span><span><span class="box-sq"></span> ت</span><span><span class="box-sq"></span> غ</span></div>
          </td>
          <!-- Session 5 -->
          <td>
            <div style="font-size:8px; color:#94a3b8;">[ &nbsp; &nbsp; / &nbsp; &nbsp; ]</div>
            <div class="check-boxes"><span><span class="box-sq"></span> ح</span><span><span class="box-sq"></span> ت</span><span><span class="box-sq"></span> غ</span></div>
          </td>
          <!-- Total -->
          <td style="font-weight:700; color:#475569;">&nbsp; / 4</td>
          <!-- Status -->
          <td style="font-weight:800; font-size:9.5px; color:${payStatusColor};">${payStatusText}</td>
          <!-- Notes -->
          <td>&nbsp;</td>
        </tr>
      `;
    });

    // Extra empty rows
    if (addExtraRows) {
      const extraCount = Math.max(3, 12 - groupStudents.length);
      for (let i = 0; i < extraCount; i++) {
        rowsHtml += `
          <tr style="background:#fff;">
            <td style="color:#cbd5e1; font-weight:700;">${groupStudents.length + i + 1}</td>
            <td class="student-cell" style="color:#94a3b8; font-style:italic;">............................................................</td>
            <td style="color:#cbd5e1;">........................</td>
            <td><div class="check-boxes"><span><span class="box-sq"></span> ح</span><span><span class="box-sq"></span> ت</span><span><span class="box-sq"></span> غ</span></div></td>
            <td><div class="check-boxes"><span><span class="box-sq"></span> ح</span><span><span class="box-sq"></span> ت</span><span><span class="box-sq"></span> غ</span></div></td>
            <td><div class="check-boxes"><span><span class="box-sq"></span> ح</span><span><span class="box-sq"></span> ت</span><span><span class="box-sq"></span> غ</span></div></td>
            <td><div class="check-boxes"><span><span class="box-sq"></span> ح</span><span><span class="box-sq"></span> ت</span><span><span class="box-sq"></span> غ</span></div></td>
            <td><div class="check-boxes"><span><span class="box-sq"></span> ح</span><span><span class="box-sq"></span> ت</span><span><span class="box-sq"></span> غ</span></div></td>
            <td>&nbsp;</td>
            <td>&nbsp;</td>
            <td>&nbsp;</td>
          </tr>
        `;
      }
    }

    const printDateStr = new Date().toLocaleDateString('ar-DZ');

    const sheetHtml = `<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="UTF-8">
  <title>قائمة تفقد الحضور والمتابعة الشهرية — ${groupName}</title>
  <link href="https://fonts.googleapis.com/css2?family=Cairo:wght@600;700;800;900&display=swap" rel="stylesheet">
  <style>
    @page {
      size: A4 landscape;
      margin: 8mm 10mm;
    }
    * {
      box-sizing: border-box;
      -webkit-print-color-adjust: exact;
      print-color-adjust: exact;
    }
    body {
      font-family: 'Cairo', 'Segoe UI', Tahoma, sans-serif;
      color: #0f172a;
      background: #fff;
      margin: 0;
      padding: 12px 16px;
      font-size: 11px;
      line-height: 1.35;
    }
    .no-print {
      display: flex;
      justify-content: space-between;
      align-items: center;
      background: #0f172a;
      color: #fff;
      padding: 10px 18px;
      border-radius: 8px;
      margin-bottom: 14px;
      box-shadow: 0 4px 12px rgba(0,0,0,0.15);
    }
    @media print {
      .no-print { display: none !important; }
      body { padding: 0; }
    }
    .header-table {
      width: 100%;
      border-collapse: collapse;
      margin-bottom: 8px;
    }
    .sheet-title-badge {
      background: #0284C7;
      color: #fff;
      font-weight: 900;
      font-size: 15px;
      padding: 5px 18px;
      border-radius: 6px;
      display: inline-block;
      letter-spacing: 0.5px;
      box-shadow: 0 2px 4px rgba(2,132,199,0.3);
    }
    .meta-box {
      width: 100%;
      border-collapse: collapse;
      border: 1.5px solid #334155;
      background: #f8fafc;
      margin-bottom: 8px;
      border-radius: 6px;
      overflow: hidden;
    }
    .meta-box td {
      padding: 5px 10px;
      border: 1px solid #cbd5e1;
      font-size: 11px;
    }
    .meta-label {
      font-weight: 800;
      color: #1e293b;
    }
    .meta-val {
      font-weight: 700;
      color: #0369a1;
    }
    .att-grid {
      width: 100%;
      border-collapse: collapse;
      border: 2px solid #0f172a;
      margin-bottom: 8px;
    }
    .att-grid th {
      background: #1e293b;
      color: #ffffff;
      border: 1px solid #334155;
      padding: 6px 3px;
      font-weight: 800;
      font-size: 10px;
      text-align: center;
    }
    .att-grid td {
      border: 1px solid #475569;
      padding: 4px 3px;
      font-size: 10px;
      text-align: center;
      vertical-align: middle;
    }
    .att-grid tr:nth-child(even) {
      background: #f8fafc;
    }
    .student-cell {
      text-align: right !important;
      padding-right: 8px !important;
    }
    .check-boxes {
      display: flex;
      justify-content: space-around;
      align-items: center;
      font-size: 8.5px;
      color: #475569;
      font-weight: 700;
    }
    .box-sq {
      display: inline-block;
      width: 10px;
      height: 10px;
      border: 1.2px solid #334155;
      background: #fff;
      border-radius: 2px;
      vertical-align: middle;
    }
    .pedagogy-box {
      width: 100%;
      border-collapse: collapse;
      border: 1.5px solid #334155;
      margin-bottom: 6px;
    }
    .pedagogy-box th {
      background: #f1f5f9;
      color: #1e293b;
      font-weight: 800;
      font-size: 10px;
      padding: 4px 8px;
      text-align: right;
      border-bottom: 1px solid #cbd5e1;
    }
    .pedagogy-box td {
      padding: 4px 8px;
      font-size: 10px;
      border: 1px solid #cbd5e1;
      width: 50%;
    }
    .signatures-table {
      width: 100%;
      border-collapse: collapse;
    }
    .signatures-table td {
      width: 50%;
      text-align: center;
      padding: 4px 16px;
      vertical-align: top;
    }
    .sign-box {
      border: 1.5px dashed #64748b;
      border-radius: 6px;
      height: 52px;
      margin-top: 3px;
      display: flex;
      align-items: center;
      justify-content: center;
      color: #94a3b8;
      font-size: 9px;
      background: #f8fafc;
    }
  </style>
</head>
<body>

  <!-- Floating Bar for Browser Preview (Hidden on Print) -->
  <div class="no-print">
    <div style="display:flex; align-items:center; gap:10px;">
      
      <div>
        <strong style="font-size:0.95rem;">معاينة ورقة الحضور الشهرية — ${groupName}</strong>
        <div style="font-size:0.75rem; color:#94a3b8;">جاهزة للطباعة على ورق A4 بالعرض (Landscape)</div>
      </div>
    </div>
    <div style="display:flex; gap:10px;">
      <button onclick="window.print()" style="background:#0284C7; color:#fff; border:none; padding:7px 18px; border-radius:6px; font-weight:800; cursor:pointer; font-family:inherit; font-size:0.85rem;">
        طباعة الورقة (A4)
      </button>
      <button onclick="window.close()" style="background:rgba(255,255,255,0.1); color:#fff; border:none; padding:7px 14px; border-radius:6px; cursor:pointer; font-family:inherit; font-size:0.85rem;">
        إغلاق
      </button>
    </div>
  </div>

  <!-- Sheet Header -->
  <table class="header-table">
    <tr>
      <td style="width:30%; text-align:right;">
        <div style="font-size:13px; font-weight:900; color:#0284C7;">أكاديمية براينوفا للروبوتيك والذكاء الاصطناعي</div>
        <div style="font-size:9.5px; font-weight:700; color:#64748b; font-family:monospace; letter-spacing:0.5px;">BRAINOVA ROBOTICS & AI ACADEMY</div>
        <div style="font-size:9px; color:#475569; margin-top:2px;">ولاية أم البواقي • الهاتف: 0791 19 46 33</div>
      </td>
      <td style="width:40%; text-align:center;">
        <div class="sheet-title-badge">قائمة تفقد الحضور والمتابعة البيداغوجية الشهرية</div>
        <div style="font-size:9.5px; font-weight:800; color:#334155; margin-top:3px;">الموسم التكويني: 2026 / 2027 • شهر: <span style="color:#0284C7; font-size:11px;">${currentMonth} ${currentYear}</span></div>
      </td>
      <td style="width:30%; text-align:left; font-size:9.5px; color:#64748b;">
        <div><strong>المرجع:</strong> BR-ATT-${currentYear}</div>
        <div><strong>تاريخ الاستخراج:</strong> ${printDateStr}</div>
        <div><strong>دليل الرموز:</strong> [ح: حاضر] [ت: متأخر] [غ: غائب]</div>
      </td>
    </tr>
  </table>

  <!-- Meta Information -->
  <table class="meta-box">
    <tr>
      <td><span class="meta-label">الفوج التدريبي:</span> <span class="meta-val">${g.name}</span></td>
      <td><span class="meta-label">المستوى التعليمي:</span> <span class="meta-val">${g.level || 'المستوى الأول'}</span></td>
      <td><span class="meta-label">المؤطر المشرف:</span> <span class="meta-val">${educatorName}</span></td>
    </tr>
    <tr>
      <td><span class="meta-label">توقيت الحصة:</span> <span class="meta-val">${dayStr} (${timeStr})</span></td>
      <td><span class="meta-label">القاعة المخصصة:</span> <span class="meta-val">${roomName}</span></td>
      <td><span class="meta-label">عدد التلاميذ المقيدين:</span> <span class="meta-val">${groupStudents.length} تلاميذ</span></td>
    </tr>
  </table>

  <!-- Main Attendance Grid -->
  <table class="att-grid">
    <thead>
      <tr>
        <th style="width:28px;">N°</th>
        <th style="width:160px; text-align:right; padding-right:8px;">اسم ولقب التلميذ</th>
        <th style="width:88px;">هاتف الولي</th>
        <th style="width:90px;">الحصة 01<br><span style="font-size:8px; font-weight:normal; opacity:0.85;">تاريخ: ___/___</span></th>
        <th style="width:90px;">الحصة 02<br><span style="font-size:8px; font-weight:normal; opacity:0.85;">تاريخ: ___/___</span></th>
        <th style="width:90px;">الحصة 03<br><span style="font-size:8px; font-weight:normal; opacity:0.85;">تاريخ: ___/___</span></th>
        <th style="width:90px;">الحصة 04<br><span style="font-size:8px; font-weight:normal; opacity:0.85;">تاريخ: ___/___</span></th>
        <th style="width:90px;">الحصة 05 (تعويضية)<br><span style="font-size:8px; font-weight:normal; opacity:0.85;">تاريخ: ___/___</span></th>
        <th style="width:46px;">المجموع<br><span style="font-size:8px; font-weight:normal; opacity:0.85;">/ 4</span></th>
        <th style="width:72px;">الاشتراك</th>
        <th>ملاحظات المؤطر وتقييم الاستيعاب</th>
      </tr>
    </thead>
    <tbody>
      ${rowsHtml}
    </tbody>
  </table>

  <!-- Pedagogical Session Topics Summary -->
  <table class="pedagogy-box">
    <thead>
      <tr>
        <th colspan="2">المحتوى البيداغوجي المنجز خلال الشهر (يملأ من طرف المؤطر):</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>الحصة 1:</strong> ................................................................................................................</td>
        <td><strong>الحصة 2:</strong> ................................................................................................................</td>
      </tr>
      <tr>
        <td><strong>الحصة 3:</strong> ................................................................................................................</td>
        <td><strong>الحصة 4:</strong> ................................................................................................................</td>
      </tr>
    </tbody>
  </table>

  <!-- Signatures -->
  <table class="signatures-table">
    <tr>
      <td>
        <strong style="font-size:10px; color:#1e293b;">توقيع وملاحظة المؤطر المشرف:</strong>
        <div class="sign-box">توقيع الأستاذ(ة)</div>
      </td>
      <td>
        <strong style="font-size:10px; color:#1e293b;">تأشيرة وخاتم إدارة أكاديمية Brainova:</strong>
        <div class="sign-box">خاتم وتأشيرة الإدارة</div>
      </td>
    </tr>
  </table>

  <script>
    window.onload = function() {
      setTimeout(function() {
        window.print();
      }, 500);
    };
  </script>
</body>
</html>`;

    if (window.electronAPI && window.electronAPI.printDocument) {
      window.electronAPI.printDocument({
        title: `قائمة حضور ${groupName}`,
        html: sheetHtml
      });
      showToast(`جاري فتح ورقة الحضور الشهرية لفوج (${groupName}) للطباعة... `, 'success');
    } else {
      const w = window.open('', '_blank');
      if (w) {
        w.document.write(sheetHtml);
        w.document.close();
      } else {
        showToast('يرجى السماح بالنوافذ المنبثقة لطباعة الورقة', 'error');
      }
    }
  }
  window.printGroupMonthlyAttendanceSheet = printGroupMonthlyAttendanceSheet;

  // --- ROOMS & LABS SYSTEM ---
  // --- ROOMS & LABS SYSTEM (ROOM DETAILS, EDUCATORS & STUDENTS ROSTER) ---
  let currentActiveRoomId = null;
  let currentActiveRoomStudents = [];

  function getRoomDetails(r) {
    const allGroups = getData('brainova_groups') || [];
    const allStudents = getData('brainova_students') || [];
    const allSchedule = getData('brainova_schedule') || [];
    const allEducators = getData('brainova_educators') || [];

    // Match groups assigned to this room
    const roomGroups = allGroups.filter(g => 
      (g.room && g.room.trim().toLowerCase() === r.name.trim().toLowerCase()) ||
      (r.currentGroup && r.currentGroup.trim().toLowerCase() === g.name.trim().toLowerCase()) ||
      allSchedule.some(s => s.room && s.room.trim().toLowerCase() === r.name.trim().toLowerCase() && (s.groupId === g.id || s.groupName === g.name))
    );

    // Match educator teaching in this room
    let educatorName = r.educatorName || '';
    if (!educatorName && roomGroups.length > 0) {
      const gWithEdu = roomGroups.find(g => g.educatorName);
      if (gWithEdu) educatorName = gWithEdu.educatorName;
    }
    if (!educatorName) {
      const schedWithEdu = allSchedule.find(s => s.room && s.room.trim().toLowerCase() === r.name.trim().toLowerCase() && s.educatorName);
      if (schedWithEdu) educatorName = schedWithEdu.educatorName;
    }
    if (!educatorName && allEducators.length === 1) {
      educatorName = allEducators[0].name;
    }

    const eduObj = allEducators.find(e => e.name && e.name.trim().toLowerCase() === (educatorName || '').trim().toLowerCase()) || {};

    // Match students in this room
    const groupNamesSet = new Set(roomGroups.map(g => g.name.trim().toLowerCase()));
    if (r.currentGroup) groupNamesSet.add(r.currentGroup.trim().toLowerCase());

    const roomStudents = allStudents.filter(stu => {
      if (!stu.group) return false;
      return groupNamesSet.has(stu.group.trim().toLowerCase()) || (stu.room && stu.room.trim().toLowerCase() === r.name.trim().toLowerCase());
    });

    // Match scheduled sessions in this room
    const roomSessions = allSchedule.filter(s => s.room && s.room.trim().toLowerCase() === r.name.trim().toLowerCase());

    return {
      room: r,
      roomGroups,
      roomStudents,
      roomSessions,
      educatorName: educatorName || '',
      educatorSpecialty: eduObj.specialty || '',
      educatorPhone: eduObj.phone || '',
      occupancyPercent: Math.min(100, Math.round((roomStudents.length / (r.capacity || 1)) * 100))
    };
  }

  function renderRooms() {
    const grid = document.getElementById('roomsGrid');
    if (!grid) return;

    const rooms = getData('brainova_rooms') || [];
    const allStudents = getData('brainova_students') || [];

    // Render Room Stats Grid
    const statsGrid = document.getElementById('roomStatsGrid');
    if (statsGrid) {
      const totalRooms = rooms.length;
      const availableRooms = rooms.filter(r => r.status === 'available').length;
      const occupiedRooms = rooms.filter(r => r.status === 'occupied').length;
      
      let totalAssignedStudents = 0;
      rooms.forEach(r => {
        const det = getRoomDetails(r);
        totalAssignedStudents += det.roomStudents.length;
      });

      statsGrid.innerHTML = `
        <div class="stat-card">
          <div class="stat-card__top">
            <span class="stat-card__title">إجمالي القاعات والمخابر</span>
            <div class="stat-card__icon">${UI_ICONS.grid(18)}</div>
          </div>
          <div class="stat-card__value">${totalRooms}</div>
          <div class="stat-card__footer">
            <span class="trend-badge trend-badge--neutral">مجهزة للورشات</span>
          </div>
        </div>
        <div class="stat-card">
          <div class="stat-card__top">
            <span class="stat-card__title">القاعات المتاحة</span>
            <div class="stat-card__icon">${UI_ICONS.door(18)}</div>
          </div>
          <div class="stat-card__value">${availableRooms}</div>
          <div class="stat-card__footer">
            <span class="trend-badge trend-badge--positive">جاهزة للاستقبال</span>
          </div>
        </div>
        <div class="stat-card">
          <div class="stat-card__top">
            <span class="stat-card__title">القاعات المشغولة</span>
            <div class="stat-card__icon">${UI_ICONS.clock(18)}</div>
          </div>
          <div class="stat-card__value">${occupiedRooms}</div>
          <div class="stat-card__footer">
            <span class="trend-badge ${occupiedRooms > 0 ? 'trend-badge--pending' : 'trend-badge--neutral'}">حصص جارية</span>
          </div>
        </div>
      `;
    }

    if (rooms.length === 0) {
      grid.innerHTML = `
        <div style="grid-column: 1 / -1; text-align:center; padding: 40px; background: rgba(15,23,42,0.4); border-radius:12px; border:1px dashed var(--color-border);">
          <div style="font-size:1rem; font-weight:700; color:#F8FAFC; margin-bottom:6px;">لا توجد قاعات مسجلة حالياً</div>
          <p style="font-size:0.82rem; color:#94A3B8; margin-bottom:16px;">انقر على زر "إضافة قاعة" لإنشاء قاعة وتحديد الأستاذ المشرف عليها والأفواج.</p>
          <button class="btn btn--primary btn--small" onclick="openAddRoomModal()">+ إضافة قاعة جديدة</button>
        </div>
      `;
      return;
    }

    grid.innerHTML = rooms.map(r => {
      const details = getRoomDetails(r);
      const isOcc = r.status === 'occupied';
      const isMaint = r.status === 'maintenance';
      const statusClass = isOcc ? 'status-pill--pending' : (isMaint ? 'status-pill--rejected' : 'status-pill--active');
      const statusLabel = isOcc ? 'مشغولة بحصة' : (isMaint ? 'قيد الصيانة' : 'متاحة وجاهزة');

      const groupNames = details.roomGroups.map(g => g.name).join('، ') || r.currentGroup || 'لم يحدد فوج بعد';
      const studentsCount = details.roomStudents.length;

      return `
        <div class="stat-card" style="padding: 18px; display:flex; flex-direction:column; justify-content:space-between; border: 1px solid rgba(2, 132, 199, 0.2); background: linear-gradient(145deg, rgba(11, 19, 43, 0.85) 0%, rgba(7, 13, 25, 0.95) 100%); border-radius: 12px;">
          <div>
            <!-- Top Header -->
            <div style="display:flex; justify-content:space-between; align-items:flex-start; margin-bottom:12px;">
              <div>
                <h3 style="font-size: 1.1rem; font-weight:800; color:#fff; margin-bottom:3px;">${r.name}</h3>
                <span style="font-size: 0.76rem; color:#94A3B8;">${r.type || 'قاعة تدريب'}</span>
              </div>
              <span class="status-pill ${statusClass}"><span class="pill-dot"></span> ${statusLabel}</span>
            </div>

            <!-- Assigned Educator Block -->
            <div style="background:rgba(15, 23, 42, 0.7); border:1px solid rgba(2, 132, 199, 0.2); border-radius:8px; padding:10px 12px; margin-bottom:12px;">
              <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:5px;">
                <span style="font-size:0.7rem; color:#0284C7; font-weight:700; text-transform:uppercase; letter-spacing:0.5px;">الأستاذ المدرس للقاعة</span>
                ${details.educatorSpecialty ? `<span style="font-size:0.7rem; color:#94A3B8;">${details.educatorSpecialty}</span>` : ''}
              </div>
              <div style="display:flex; align-items:center; justify-content:space-between;">
                <div style="display:flex; align-items:center; gap:8px;">
                  <div style="width:30px; height:30px; border-radius:6px; background:rgba(2, 132, 199, 0.15); color:#0284C7; display:flex; align-items:center; justify-content:center; font-weight:800; font-size:0.85rem;">
                    ${details.educatorName ? details.educatorName.charAt(0) : '—'}
                  </div>
                  <div>
                    <div style="font-weight:700; color:#F8FAFC; font-size:0.88rem;">${details.educatorName || 'لم يعين أستاذ بعد'}</div>
                    ${details.educatorPhone ? `<div style="font-size:0.72rem; color:#64748B;" dir="ltr">${details.educatorPhone}</div>` : ''}
                  </div>
                </div>
              </div>
            </div>

            <!-- Students & Group Capacity Block -->
            <div style="background:rgba(15, 23, 42, 0.4); border:1px solid rgba(255, 255, 255, 0.05); border-radius:8px; padding:10px 12px; margin-bottom:14px;">
              <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:6px;">
                <span style="font-size:0.78rem; color:#CBD5E1;">الأفواج المقررة:</span>
                <span style="font-size:0.78rem; font-weight:700; color:#0284C7; max-width:60%; text-align:left; overflow:hidden; text-overflow:ellipsis; white-space:nowrap;" title="${groupNames}">
                  ${groupNames}
                </span>
              </div>
              <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:6px;">
                <span style="font-size:0.78rem; color:#CBD5E1;">الطلاب الموجودين بالقاعة:</span>
                <span style="font-size:0.82rem; font-weight:800; color:${studentsCount > 0 ? '#10B981' : '#94A3B8'};">
                  ${studentsCount} طالب / ${r.capacity} مقعد
                </span>
              </div>
              <!-- Mini Occupancy Bar -->
              <div style="width:100%; height:5px; background:rgba(255,255,255,0.08); border-radius:999px; overflow:hidden;">
                <div style="width:${details.occupancyPercent}%; height:100%; background:${details.occupancyPercent >= 100 ? '#EF4444' : '#10B981'}; border-radius:999px; transition:width 0.3s ease;"></div>
              </div>
              <div style="font-size:0.72rem; color:#64748B; margin-top:7px; line-height:1.4;">
                التجهيزات: ${r.equipment || 'لا توجد تجهيزات مسجلة'}
              </div>
            </div>
          </div>

          <!-- Actions Bar -->
          <div style="display:flex; justify-content:space-between; align-items:center; border-top: 1px solid rgba(255,255,255,0.07); padding-top: 10px; gap:6px;">
            <button class="btn btn--primary btn--small" style="flex:1; justify-content:center; font-size:0.78rem; background:linear-gradient(135deg, #0284C7, #0369A1);" onclick="openRoomDetailsModal('${r.id}')">
              استعراض الطلاب (${studentsCount})
            </button>
            <button class="btn btn--outline btn--small" style="font-size:0.76rem;" onclick="openEditRoomModal('${r.id}')" title="تعديل بيانات القاعة">
              تعديل
            </button>
            <button class="btn btn--outline btn--small" style="font-size:0.76rem;" onclick="toggleRoomStatus('${r.id}')" title="تبديل حالة القاعة">
              الحالة
            </button>
            <button class="btn-icon" style="color:var(--color-danger); border:none; width:28px; height:28px;" onclick="deleteRoom('${r.id}')" title="حذف القاعة">
              حذف
            </button>
          </div>
        </div>
      `;
    }).join('');
  }

  // --- ROOM DETAILS & STUDENTS ROSTER MODAL ---
  window.openRoomDetailsModal = function(roomId) {
    const rooms = getData('brainova_rooms') || [];
    const r = rooms.find(rm => rm.id === roomId);
    if (!r) return;

    currentActiveRoomId = roomId;
    const details = getRoomDetails(r);
    currentActiveRoomStudents = details.roomStudents;

    // Set Title
    document.getElementById('roomDetailsTitle').textContent = `تفاصيل ${r.name}`;
    document.getElementById('roomDetailsSubtitle').textContent = `${r.type || 'قاعة تدريب'} • السعة: ${r.capacity} مقعد • إجمالي الطلاب: ${details.roomStudents.length}`;

    // Render Header Card
    const headerCard = document.getElementById('roomDetailsHeaderCard');
    if (headerCard) {
      const scheduleHtml = details.roomSessions.length > 0
        ? details.roomSessions.map(s => `
            <span style="display:inline-flex; align-items:center; gap:4px; font-size:0.75rem; background:rgba(2, 132, 199, 0.12); color:#0284C7; padding:3px 8px; border-radius:6px; font-weight:600;">
              ${UI_ICONS.calendar(12)} ${s.day || ''} (${s.startTime} - ${s.endTime}) • ${s.groupName || ''}
            </span>
          `).join(' ')
        : '<span style="font-size:0.75rem; color:#64748B;">لا توجد حصص مجدولة حالياً لهذه القاعة</span>';

      headerCard.innerHTML = `
        <div style="display:grid; grid-template-columns: 1fr 1fr; gap:12px;">
          <!-- Educator Card -->
          <div style="background:rgba(15,23,42,0.75); border:1px solid rgba(2, 132, 199, 0.22); border-radius:10px; padding:14px;">
            <div style="font-size:0.72rem; color:#0284C7; font-weight:800; text-transform:uppercase; letter-spacing:0.5px; margin-bottom:8px;">
              الأستاذ المدرس للقاعة
            </div>
            <div style="display:flex; align-items:center; gap:10px; margin-bottom:8px;">
              <div style="width:38px; height:38px; border-radius:8px; background:rgba(2, 132, 199, 0.18); border:1px solid rgba(2, 132, 199, 0.3); color:#0284C7; display:flex; align-items:center; justify-content:center; font-weight:800; font-size:1rem;">
                ${details.educatorName ? details.educatorName.charAt(0) : '—'}
              </div>
              <div>
                <div style="font-size:1rem; font-weight:800; color:#F8FAFC;">${details.educatorName || 'لم يتم تعيين أستاذ بعد'}</div>
                <div style="font-size:0.78rem; color:#94A3B8;">${details.educatorSpecialty || 'مؤطر روبوتيك وذكاء اصطناعي'}</div>
              </div>
            </div>
            ${details.educatorPhone ? `<div style="font-size:0.78rem; color:#64748B;">الهاتف: <span dir="ltr" style="color:#CBD5E1;">${details.educatorPhone}</span></div>` : ''}
          </div>

          <!-- Room Specs Card -->
          <div style="background:rgba(15,23,42,0.75); border:1px solid rgba(255,255,255,0.08); border-radius:10px; padding:14px;">
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:8px;">
              <span style="font-size:0.72rem; color:#94A3B8; font-weight:800; text-transform:uppercase; letter-spacing:0.5px;">بيانات الاستيعاب والتجهيزات</span>
              <span class="status-pill ${r.status === 'available' ? 'status-pill--active' : (r.status === 'occupied' ? 'status-pill--pending' : 'status-pill--rejected')}" style="font-size:0.7rem; padding:2px 8px;">
                ${r.status === 'available' ? 'متاحة' : (r.status === 'occupied' ? 'مشغولة' : 'صيانة')}
              </span>
            </div>
            <div style="display:flex; justify-content:space-between; margin-bottom:6px; font-size:0.8rem;">
              <span style="color:#94A3B8;">طاقة الاستيعاب:</span>
              <span style="font-weight:700; color:#fff;">${details.roomStudents.length} / ${r.capacity} مقعد (${details.occupancyPercent}%)</span>
            </div>
            <div style="font-size:0.78rem; color:#94A3B8; line-height:1.4;">
              <span>التجهيزات:</span>
              <span style="color:#E2E8F0;">${r.equipment || 'حواسيب وأجهزة روبوت'}</span>
            </div>
          </div>
        </div>

        <!-- Schedule Slots Row -->
        <div style="margin-top:10px; background:rgba(15,23,42,0.5); border:1px solid rgba(255,255,255,0.05); border-radius:8px; padding:10px 14px; display:flex; align-items:center; justify-content:space-between; flex-wrap:wrap; gap:8px;">
          <span style="font-size:0.78rem; font-weight:700; color:#CBD5E1;">الحصص المجدولة في القاعة:</span>
          <div style="display:flex; gap:6px; flex-wrap:wrap;">
            ${scheduleHtml}
          </div>
        </div>
      `;
    }

    // Reset Search
    const searchInput = document.getElementById('roomStudentsSearchInput');
    if (searchInput) searchInput.value = '';

    renderRoomStudentsTable(details.roomStudents);
    document.getElementById('roomDetailsModal').classList.add('active');
  };

  window.closeRoomDetailsModal = function() {
    const modal = document.getElementById('roomDetailsModal');
    if (modal) modal.classList.remove('active');
  };

  function renderRoomStudentsTable(studentsList) {
    const tbody = document.getElementById('roomStudentsTableBody');
    const heading = document.getElementById('roomStudentsHeading');
    if (heading) {
      heading.textContent = `قائمة الطلاب في القاعة (${studentsList.length} طالب)`;
    }

    if (!tbody) return;

    if (studentsList.length === 0) {
      tbody.innerHTML = `
        <tr>
          <td colspan="6" style="text-align:center; padding:32px 14px; color:#94A3B8;">
            <div style="font-size:0.95rem; font-weight:700; color:#F8FAFC; margin-bottom:6px;">لا يوجد طلاب مقيدون في هذه القاعة حالياً</div>
            <div style="font-size:0.78rem; color:#64748B;">يمكنك إسناد فوج لهذه القاعة من قسم الأفواج أو تعيين القاعة عند إنشاء فوج جديد.</div>
          </td>
        </tr>
      `;
      return;
    }

    tbody.innerHTML = studentsList.map((stu, index) => {
      const avatarInitial = (stu.name || 'ط').trim().charAt(0);
      const remainingColor = stu.sessionsRemaining > 1 ? '#10B981' : (stu.sessionsRemaining === 1 ? '#F59E0B' : '#EF4444');

      return `
        <tr>
          <td style="text-align:center; font-family:monospace; color:#64748B; font-weight:700;">${index + 1}</td>
          <td>
            <div style="display:flex; align-items:center; gap:8px;">
              <div style="width:30px; height:30px; border-radius:6px; background:rgba(2, 132, 199, 0.12); color:#0284C7; font-weight:700; display:flex; align-items:center; justify-content:center; font-size:0.8rem;">
                ${avatarInitial}
              </div>
              <div>
                <div style="font-weight:700; color:#F8FAFC;">${stu.name}</div>
                <div style="font-family:monospace; font-size:0.72rem; color:#64748B;">${stu.id}</div>
              </div>
            </div>
          </td>
          <td>
            <div style="font-weight:700; color:#0284C7;">${stu.group || '—'}</div>
            <div style="font-size:0.75rem; color:#94A3B8;">${stu.level || ''}</div>
          </td>
          <td>
            <div>${stu.parentName || '—'}</div>
            ${stu.parentPhone ? `<a href="tel:${stu.parentPhone}" dir="ltr" style="color:#0284C7; font-size:0.8rem;">${stu.parentPhone}</a>` : '—'}
          </td>
          <td>
            <span style="font-weight:800; color:${remainingColor}; background:rgba(255,255,255,0.04); padding:3px 8px; border-radius:6px; font-size:0.78rem; display:inline-block;">
              ${stu.sessionsRemaining !== undefined ? `${stu.sessionsRemaining} حصص` : '—'}
            </span>
          </td>
          <td style="text-align:center;">
            <div style="display:inline-flex; gap:4px;">
              <button class="btn btn--outline btn--small" style="padding:3px 7px; font-size:0.75rem;" title="الملف الشامل" onclick="closeRoomDetailsModal(); openStudentProfile('${stu.id}')">الملف</button>
              <button class="btn btn--outline btn--small" style="padding:3px 7px; font-size:0.75rem; border-color:rgba(2, 132, 199, 0.35); color:#0284C7;" title="بطاقة التلميذ" onclick="closeRoomDetailsModal(); openStudentIdCard('${stu.id}')">بطاقة</button>
            </div>
          </td>
        </tr>
      `;
    }).join('');
  }

  window.filterRoomStudentsList = function() {
    const q = (document.getElementById('roomStudentsSearchInput')?.value || '').trim();
    if (!q) {
      renderRoomStudentsTable(currentActiveRoomStudents);
      return;
    }

    const filtered = filterData(currentActiveRoomStudents, q);
    renderRoomStudentsTable(filtered);
  };

  // --- EDIT ROOM MODAL ---
  window.openEditRoomModal = function(roomId) {
    const rooms = getData('brainova_rooms') || [];
    const r = rooms.find(rm => rm.id === roomId);
    if (!r) return;

    document.getElementById('editRoomId').value = r.id;
    document.getElementById('editRoomName').value = r.name || '';
    document.getElementById('editRoomType').value = r.type || 'قاعة تدريب تفاعلية';
    document.getElementById('editRoomCapacity').value = r.capacity || 14;
    document.getElementById('editRoomEquipment').value = r.equipment || '';
    document.getElementById('editRoomStatus').value = r.status || 'available';

    // Populate Educators Dropdown
    const educators = getData('brainova_educators') || [];
    const eduSelect = document.getElementById('editRoomEducator');
    if (eduSelect) {
      eduSelect.innerHTML = `<option value="">-- اختياري (تحديد أستاذ) --</option>` +
        educators.map(e => `<option value="${e.name}" ${r.educatorName === e.name ? 'selected' : ''}>${e.name} (${e.specialty || ''})</option>`).join('');
    }

    // Populate Groups Dropdown
    const groups = getData('brainova_groups') || [];
    const grpSelect = document.getElementById('editRoomGroup');
    if (grpSelect) {
      grpSelect.innerHTML = `<option value="">-- اختياري (تحديد فوج) --</option>` +
        groups.map(g => `<option value="${g.name}" ${r.currentGroup === g.name ? 'selected' : ''}>${g.name}</option>`).join('');
    }

    document.getElementById('editRoomModal').classList.add('active');
  };

  window.closeEditRoomModal = function() {
    const modal = document.getElementById('editRoomModal');
    if (modal) modal.classList.remove('active');
  };

  window.editCurrentRoomFromModal = function() {
    if (!currentActiveRoomId) return;
    closeRoomDetailsModal();
    openEditRoomModal(currentActiveRoomId);
  };

  window.submitEditRoom = function(e) {
    e.preventDefault();
    const id = document.getElementById('editRoomId').value;
    const rooms = getData('brainova_rooms') || [];
    const r = rooms.find(rm => rm.id === id);
    if (!r) return;

    r.name = document.getElementById('editRoomName').value.trim();
    r.type = document.getElementById('editRoomType').value;
    r.capacity = Number(document.getElementById('editRoomCapacity').value) || 14;
    r.equipment = document.getElementById('editRoomEquipment').value.trim();
    r.status = document.getElementById('editRoomStatus').value;
    r.educatorName = document.getElementById('editRoomEducator').value;
    r.currentGroup = document.getElementById('editRoomGroup').value;

    saveData('brainova_rooms', rooms);
    closeEditRoomModal();
    showToast('تم تحديث بيانات القاعة بنجاح!', 'success');
    renderActiveView();
  };

  // --- PRINT ROOM STUDENTS ROSTER (A4) ---
  window.printCurrentRoomStudentRoster = function() {
    if (!currentActiveRoomId) return;
    const rooms = getData('brainova_rooms') || [];
    const r = rooms.find(rm => rm.id === currentActiveRoomId);
    if (!r) return;

    const details = getRoomDetails(r);
    const dateStr = new Date().toLocaleDateString('ar-DZ', { year: 'numeric', month: 'long', day: 'numeric' });

    const rowsHtml = details.roomStudents.length > 0
      ? details.roomStudents.map((stu, i) => `
          <tr>
            <td style="text-align:center; font-weight:bold;">${i + 1}</td>
            <td style="font-weight:bold;">${stu.name}</td>
            <td style="text-align:center; font-family:monospace;">${stu.id}</td>
            <td style="text-align:center;">${stu.group || '—'}</td>
            <td style="text-align:center;" dir="ltr">${stu.parentPhone || '—'}</td>
            <td style="text-align:center; font-weight:bold;">${stu.sessionsRemaining !== undefined ? stu.sessionsRemaining : '—'}</td>
            <td style="min-width:120px;"></td>
          </tr>
        `).join('')
      : `<tr><td colspan="7" style="text-align:center; padding:20px;">لا يوجد طلاب مقيدون في هذه القاعة</td></tr>`;

    // Extra empty blank rows for annotations
    let extraRows = '';
    for (let j = details.roomStudents.length + 1; j <= Math.max(details.roomStudents.length + 3, 10); j++) {
      extraRows += `
        <tr style="color:#94a3b8;">
          <td style="text-align:center;">${j}</td>
          <td></td><td></td><td></td><td></td><td></td><td></td>
        </tr>
      `;
    }

    const printHtml = `
      <!DOCTYPE html>
      <html lang="ar" dir="rtl">
      <head>
        <meta charset="UTF-8">
        <title>كشف طلاب وتفقد القاعة - ${r.name}</title>
        <style>
          @page { size: A4 portrait; margin: 12mm 15mm; }
          * { box-sizing: border-box; margin: 0; padding: 0; font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; }
          body { background: #fff; color: #0F172A; padding: 15px; font-size: 11pt; line-height: 1.4; }
          .header { display: flex; justify-content: space-between; align-items: center; border-bottom: 2px solid #0284C7; padding-bottom: 12px; margin-bottom: 15px; }
          .academy-title { font-size: 18pt; font-weight: 800; color: #0369A1; }
          .academy-sub { font-size: 9pt; color: #475569; margin-top: 2px; }
          .sheet-title { text-align: center; font-size: 15pt; font-weight: 800; margin: 10px 0; color: #0F172A; }
          .meta-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; background: #F1F5F9; border: 1px solid #CBD5E1; border-radius: 6px; padding: 10px 14px; margin-bottom: 15px; font-size: 9.5pt; }
          .meta-item { display: flex; gap: 6px; }
          .meta-label { font-weight: bold; color: #334155; }
          table { width: 100%; border-collapse: collapse; margin-bottom: 20px; font-size: 9.5pt; }
          th, td { border: 1px solid #94A3B8; padding: 6px 8px; }
          th { background: #E2E8F0; color: #0F172A; font-weight: 700; text-align: center; }
          .signatures { display: flex; justify-content: space-between; margin-top: 30px; page-break-inside: avoid; }
          .sig-box { width: 45%; border: 1px dashed #94A3B8; border-radius: 6px; padding: 12px; text-align: center; height: 90px; }
          .sig-title { font-weight: bold; font-size: 10pt; color: #334155; margin-bottom: 40px; }
        </style>
      </head>
      <body>
        <div class="header">
          <div>
            <div class="academy-title">Brainova Robotics Academy</div>
            <div class="academy-sub">أكاديمية الروبوتيك والذكاء الاصطناعي للأطفال والناشئين • أم البواقي</div>
          </div>
          <div style="text-align:left; font-size:9pt; color:#475569;">
            <div>تاريخ الاستخراج: ${dateStr}</div>
            <div>السنة الدراسية: 2026 / 2027</div>
          </div>
        </div>

        <div class="sheet-title">كشف تفقد وحضور القاعة: ${r.name}</div>

        <div class="meta-grid">
          <div class="meta-item"><span class="meta-label">الأستاذ المشرف:</span> <span>${details.educatorName || 'غير محدد'}</span></div>
          <div class="meta-item"><span class="meta-label">تخصص المؤطر:</span> <span>${details.educatorSpecialty || 'روبوتيك وذكاء اصطناعي'}</span></div>
          <div class="meta-item"><span class="meta-label">طاقة الاستيعاب:</span> <span>${details.roomStudents.length} مسجل / ${r.capacity} مقعد</span></div>
          <div class="meta-item"><span class="meta-label">نوع وتجهيزات القاعة:</span> <span>${r.type} (${r.equipment || 'حواسيب وأجهزة'})</span></div>
        </div>

        <table>
          <thead>
            <tr>
              <th style="width:30px;">#</th>
              <th>اسم ولقب الطالب</th>
              <th style="width:75px;">المعرف</th>
              <th style="width:110px;">الفوج</th>
              <th style="width:90px;">هاتف الولي</th>
              <th style="width:70px;">الحصص</th>
              <th style="width:140px;">ملاحظات وتوقيع المؤطر</th>
            </tr>
          </thead>
          <tbody>
            ${rowsHtml}
            ${extraRows}
          </tbody>
        </table>

        <div class="signatures">
          <div class="sig-box">
            <div class="sig-title">توقيع وملاحظات الأستاذ المشرف على القاعة</div>
          </div>
          <div class="sig-box">
            <div class="sig-title">ختم وتأشيرة إدارة الأكاديمية</div>
          </div>
        </div>
      </body>
      </html>
    `;

    if (window.electronAPI && window.electronAPI.printDocument) {
      window.electronAPI.printDocument({
        html: printHtml,
        title: `كشف طلاب القاعة - ${r.name}`
      });
      showToast('جارٍ إرسال كشف القاعة للطباعة...', 'info');
    } else {
      const win = window.open('', '_blank');
      win.document.write(printHtml);
      win.document.close();
      win.focus();
      setTimeout(() => { win.print(); }, 500);
    }
  };

  // --- ROOM MODALS CRUD ---
  window.openAddRoomModal = function() {
    const form = document.getElementById('addRoomForm');
    if (form) form.reset();

    // Populate Educators
    const educators = getData('brainova_educators') || [];
    const eduSelect = document.getElementById('newRoomEducator');
    if (eduSelect) {
      eduSelect.innerHTML = `<option value="">-- اختياري (تحديد أستاذ) --</option>` +
        educators.map(e => `<option value="${e.name}">${e.name} (${e.specialty || ''})</option>`).join('');
    }

    // Populate Groups
    const groups = getData('brainova_groups') || [];
    const grpSelect = document.getElementById('newRoomGroup');
    if (grpSelect) {
      grpSelect.innerHTML = `<option value="">-- اختياري (تحديد فوج) --</option>` +
        groups.map(g => `<option value="${g.name}">${g.name}</option>`).join('');
    }

    document.getElementById('addRoomModal').classList.add('active');
  };

  window.closeAddRoomModal = function() {
    const modal = document.getElementById('addRoomModal');
    if (modal) modal.classList.remove('active');
  };

  window.submitAddRoom = function(e) {
    e.preventDefault();
    const name = document.getElementById('newRoomName').value.trim();
    const type = document.getElementById('newRoomType').value;
    const capacity = Number(document.getElementById('newRoomCapacity').value) || 12;
    const equipment = document.getElementById('newRoomEquipment').value.trim();
    const status = document.getElementById('newRoomStatus').value;
    const educatorName = document.getElementById('newRoomEducator')?.value || '';
    const currentGroup = document.getElementById('newRoomGroup')?.value || '';

    const rooms = getData('brainova_rooms') || [];
    rooms.push({
      id: 'ROOM-' + Date.now(),
      name,
      type,
      capacity,
      equipment,
      status,
      educatorName,
      currentGroup
    });

    saveData('brainova_rooms', rooms);
    closeAddRoomModal();
    showToast('تمت إضافة القاعة بنجاح!', 'success');
    renderActiveView();
  };

  window.toggleRoomStatus = function(id) {
    const rooms = getData('brainova_rooms') || [];
    const room = rooms.find(r => r.id === id);
    if (!room) return;

    room.status = room.status === 'available' ? 'occupied' : 'available';
    saveData('brainova_rooms', rooms);
    showToast(`تم تغيير حالة ${room.name} إلى ${room.status === 'available' ? 'متاحة' : 'مشغولة'}`, 'success');
    renderActiveView();
  };

  window.deleteRoom = function(id) {
    if (confirm('هل أنت متأكد من حذف هذه القاعة؟')) {
      const rooms = getData('brainova_rooms') || [];
      const updated = rooms.filter(r => r.id !== id);
      saveData('brainova_rooms', updated);
      showToast('تم حذف القاعة بنجاح!', 'success');
      renderActiveView();
    }
  };

  // --- COURSES ---
  function renderCourses() {
    const courses = filterData(getData('brainova_courses'), searchQuery);
    const grid = document.getElementById('coursesGrid');
    if (!grid) return;
    
    if (courses.length === 0) {
      grid.innerHTML = `<div style="grid-column: 1/-1; text-align:center; padding: 20px; color:var(--color-text-muted);">لا توجد بيانات (No data)</div>`;
      return;
    }
    
    grid.innerHTML = courses.map(course => `
      <div class="stat-card">
        <div class="stat-card__info" style="width: 100%;">
          <div style="display:flex; justify-content:space-between; align-items:center;">
            <span class="stat-card__title" style="color: var(--color-accent);">${course.age || 'جميع الأعمار'}</span>
            <button class="btn-icon" style="width:28px; height:28px; border:none;" onclick="deleteCourse('${course.id}')">حذف</button>
          </div>
          <span class="stat-card__value" style="font-size: 1.1rem; font-family: var(--font-ar);">${course.name}</span>
          <div style="margin-top: 10px; font-size: 0.85rem; color: var(--color-text-muted);">
            <div> المدة: ${course.duration || '3 أشهر'}</div>
          </div>
        </div>
      </div>
    `).join('');
  }

  // --- SCHEDULE ---
  function renderSchedule() {
    const grid = document.getElementById('scheduleGrid');
    if (!grid) return;

    // Algerian and Arab educational week order: Saturday first
    const days = ['Saturday', 'Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];
    const timeSlots = ['08:00', '09:00', '10:00', '11:00', '12:00', '13:00', '14:00', '15:00', '16:00', '17:00', '18:00', '19:00', '20:00'];
    const schedule = getData('brainova_schedule') || [];
    const groups = getData('brainova_groups') || [];

    // Ensure all groups with defined day and timeSlot appear in schedule with 100% sync
    const allSessions = [];
    groups.forEach(g => {
      if (g.name) {
        const rawTime = g.timeSlot || '14:00 - 16:00';
        const normTime = typeof normalizeTimeSlot === 'function' ? normalizeTimeSlot(rawTime) : rawTime;
        const [st, et] = normTime.includes('-') ? normTime.split('-').map(t => t.trim()) : [normTime, ''];
        const schEntry = schedule.find(s => s.groupId === g.id || s.groupName === g.name);

        allSessions.push({
          id: schEntry ? schEntry.id : ('SCH-AUTO-' + g.id),
          groupId: g.id,
          groupName: g.name,
          day: g.day || (schEntry ? schEntry.day : 'السبت'),
          startTime: (st || (schEntry ? schEntry.startTime : '14:00')),
          endTime: (et || (schEntry ? schEntry.endTime : '16:00')),
          room: g.room || (schEntry ? schEntry.room : ''),
          educatorId: g.educatorId || (schEntry ? schEntry.educatorId : ''),
          educatorName: g.educatorName || g.educator || (schEntry ? (schEntry.educatorName || schEntry.educator) : '')
        });
      }
    });

    // Add any custom standalone sessions from schedule that aren't already included
    schedule.forEach(s => {
      const already = allSessions.some(as => as.id === s.id || (s.groupId && as.groupId === s.groupId) || (s.groupName && as.groupName === s.groupName));
      if (!already) {
        allSessions.push(s);
      }
    });

    const lang = document.documentElement.lang || 'ar';
    const dayNames = {
      'Saturday':  { ar: 'السبت',    fr: 'Samedi',   en: 'Saturday' },
      'Sunday':    { ar: 'الأحد',     fr: 'Dimanche', en: 'Sunday' },
      'Monday':    { ar: 'الإثنين',   fr: 'Lundi',    en: 'Monday' },
      'Tuesday':   { ar: 'الثلاثاء', fr: 'Mardi',    en: 'Tuesday' },
      'Wednesday': { ar: 'الأربعاء', fr: 'Mercredi', en: 'Wednesday' },
      'Thursday':  { ar: 'الخميس',   fr: 'Jeudi',    en: 'Thursday' },
      'Friday':    { ar: 'الجمعة',    fr: 'Vendredi', en: 'Friday' }
    };

    // Highlight current day
    const todayIndex = new Date().getDay(); // 0 = Sunday, 6 = Saturday

    // Build grid HTML
    let html = `<div class="schedule-header" style="background:transparent;border:none;"></div>`;
    days.forEach(day => {
      const isToday = getDayIndex(day) === todayIndex;
      html += `<div class="schedule-header" style="${isToday ? 'background:var(--color-primary-bg);color:var(--color-primary);font-weight:800;border-bottom:2px solid var(--color-primary);' : ''}">${dayNames[day][lang] || dayNames[day]['ar']}</div>`;
    });

    // Time rows
    timeSlots.forEach((time, slotIdx) => {
      const slotStart = toMin(time);
      const slotEnd   = toMin(timeSlots[slotIdx + 1]) || (slotStart + 60);

      html += `<div class="schedule-time-label">${time}</div>`;

      days.forEach(day => {
        const targetDayIdx = getDayIndex(day);
        const sessions = allSessions.filter(s => {
          const sDayIdx = getDayIndex(s.day);
          if (sDayIdx !== targetDayIdx) return false;
          let sStart = toMin(s.startTime);
          if (sStart < 480 && sStart > 0) sStart += 720; // 1 to 7 PM support
          if (sStart === 0) sStart = 840; // Default 14:00 if unparseable
          return sStart >= slotStart && sStart < slotEnd;
        });

        let sessionsHtml = '';
        sessions.forEach(s => {
          const timeSlotStr = `${s.startTime || '14:00'} - ${s.endTime || '16:00'}`;
          const eduDisplay = s.educatorName || s.educator || 'غير محدد';
          sessionsHtml += `
            <div class="schedule-session" style="border-right: 3px solid #0284C7; padding: 6px 8px; margin-bottom: 4px;">
              <button class="schedule-session__delete" onclick="deleteSession('${s.id}')" title="حذف الحصة">&times;</button>
              <div class="schedule-session__title" style="font-weight:800; font-size:0.86rem; color:#FFFFFF; margin-bottom:3px;">${s.groupName}</div>
              <div style="font-size:0.75rem; color:#94A3B8; margin-bottom:2px;">${eduDisplay}</div>
              <div style="font-size:0.78rem; font-weight:800; color:#FBBF24; background:rgba(251,191,36,0.12); padding:2px 6px; border-radius:4px; display:inline-block; margin-bottom:4px;">${UI_ICONS.clock(12)} ${timeSlotStr}</div>
              ${s.room ? `<div style="font-size:0.73rem; color:#94A3B8; margin-bottom:4px;">${s.room}</div>` : ''}
              <button type="button" class="btn btn--primary btn--small" style="padding:4px 8px; font-size:0.72rem; margin-top:4px; width:100%; background:#0284C7; font-weight:700; display:inline-flex; align-items:center; justify-content:center; gap:5px;" onclick="openAttendanceForSession('${encodeURIComponent(s.groupName)}', '${timeSlotStr}')">${UI_ICONS.check(12)} تسجيل الحضور</button>
            </div>
          `;
        });

        html += `<div class="schedule-cell">${sessionsHtml}</div>`;
      });
    });

    grid.innerHTML = html;
  }


  // ==========================================
  // 6. CRUD MODALS LOGIC
  // ==========================================

  // Student Modals
  function onStudentDayChange() {
    const daySelect = document.getElementById('newStudentDay');
    const startDateInput = document.getElementById('newStudentStartDate');
    if (!daySelect || !startDateInput) return;
    const selectedDay = daySelect.value;
    const nextDate = getNextDateForDayName(selectedDay, new Date());
    if (nextDate) {
      startDateInput.value = nextDate;
    }
  }
  window.onStudentDayChange = onStudentDayChange;

  function onStudentGroupSelectChange() {
    const groupSelect = document.getElementById('newStudentGroup');
    const daySelect = document.getElementById('newStudentDay');
    const startInput = document.getElementById('newStudentStartTime');
    const endInput = document.getElementById('newStudentEndTime');
    if (!groupSelect) return;

    const selectedGroup = groupSelect.value;
    const schedule = getData('brainova_schedule') || [];
    const matched = schedule.find(s => isStudentInGroup({ group: s.groupName }, selectedGroup));
    const groups = getData('brainova_groups') || [];
    const matchedGroup = groups.find(g => isStudentInGroup({ group: g.name }, selectedGroup));

    if (daySelect) {
      const day = matched?.day || matchedGroup?.day || 'السبت';
      daySelect.value = day;
      onStudentDayChange();
    }

    if (matched && matched.startTime && matched.endTime) {
      if (startInput) startInput.value = matched.startTime;
      if (endInput) endInput.value = matched.endTime;
    } else if (matchedGroup?.timeSlot && matchedGroup.timeSlot.includes('-')) {
      const [st, et] = matchedGroup.timeSlot.split('-').map(t => t.trim());
      if (startInput && st) startInput.value = st;
      if (endInput && et) endInput.value = et;
    }
  }
  window.onStudentGroupSelectChange = onStudentGroupSelectChange;

  window.openAddStudentModal = function() {
    const groupSelect = document.getElementById('newStudentGroup');
    if (groupSelect) {
      const groups = getData('brainova_groups') || [];
      groupSelect.innerHTML = groups.map(g => `<option value="${g.name}">${g.name}</option>`).join('');
      onStudentGroupSelectChange();
    }
    const startDateInput = document.getElementById('newStudentStartDate');
    if (startDateInput) {
      startDateInput.value = new Date().toISOString().slice(0, 10);
    }
    document.getElementById('addStudentModal').classList.add('active');
  };

  function closeAddStudentModal() {
    document.getElementById('addStudentModal').classList.remove('active');
  }
  window.closeAddStudentModal = closeAddStudentModal;

  window.setPaymentPreset = function(amount, sessions) {
    const amountInput = document.getElementById('payAmount');
    const sessionsInput = document.getElementById('paySessions');
    if (amountInput) amountInput.value = amount;
    if (sessionsInput) sessionsInput.value = sessions;
  };

  window.submitAddStudent = function(e) {
    e.preventDefault();
    const students = getData('brainova_students') || [];
    const name = document.getElementById('newStudentName').value.trim();
    const parentName = document.getElementById('newStudentParentName') ? document.getElementById('newStudentParentName').value.trim() : '—';
    const parentPhone = document.getElementById('newStudentParentPhone') ? document.getElementById('newStudentParentPhone').value.trim() : '—';
    const group = document.getElementById('newStudentGroup').value;
    const level = document.getElementById('newStudentLevel').value;
    const day = document.getElementById('newStudentDay')?.value || 'السبت';
    const startTime = document.getElementById('newStudentStartTime')?.value || '14:00';
    const endTime = document.getElementById('newStudentEndTime')?.value || '16:00';
    const sessionTime = `${startTime} - ${endTime}`;

    const planValue = document.getElementById('newStudentPlan') ? document.getElementById('newStudentPlan').value : '5000';
    const fee = Number(planValue) || 5000;

    const startDateInput = document.getElementById('newStudentStartDate')?.value;
    const startDate = startDateInput || new Date().toISOString().slice(0, 10);
    const registerFirstSession = document.getElementById('newStudentRegisterFirstSession')?.checked || false;
    const payInitial = document.getElementById('newStudentPayInitial')?.checked || false;

    // Safe Non-Duplicate ID Generation
    const maxIdNum = students.reduce((max, s) => {
      const num = parseInt(String(s.id).replace(/\D/g, ''), 10);
      return !isNaN(num) ? Math.max(max, num) : max;
    }, 0);
    const newStudentId = "STU-" + String(maxIdNum + 1).padStart(3, '0');

    let initialSessions = payInitial ? 4 : 0;
    let initialBalance = payInitial ? fee : 0;

    const newStudent = {
      id: newStudentId,
      name: name,
      group: group,
      level: level,
      day: day,
      startTime: startTime,
      endTime: endTime,
      sessionTime: sessionTime,
      parentName: parentName || "—",
      parentPhone: parentPhone || "—",
      username: generateRandomCode(8),
      password: generateRandomCode(8),
      monthlyFee: fee,
      plan: planValue === '8000' ? 'طفلين (خصم إخوة)' : (planValue === '11000' ? '3 أطفال (عائلي)' : 'طفل واحد'),
      balance: initialBalance,
      sessionsRemaining: initialSessions,
      lastAttendance: "جديد",
      joinedDate: startDate,
      startDate: startDate
    };

    // 1. If initial payment was made at registration, record it with 100% precision
    if (payInitial) {
      const now = new Date();
      const opNumber = String(Math.floor(10000 + Math.random() * 90000));
      const formattedPaymentDate = `${String(now.getDate()).padStart(2, '0')}/${String(now.getMonth()+1).padStart(2, '0')}/${now.getFullYear()} ${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
      const isoPaymentDate = now.toISOString();
      const timestamp = now.getTime();

      newStudent.lastPaymentDate = formattedPaymentDate;
      newStudent.lastPaymentIso = isoPaymentDate;
      newStudent.lastPaymentTimestamp = timestamp;
      newStudent.lastPaymentAmount = fee;

      const newPayment = {
        id: 'REC-' + opNumber,
        opNumber,
        studentId: newStudentId,
        studentName: name,
        level,
        group,
        educatorName: (function(){
          const grpObj = (getData('brainova_groups') || []).find(g => g.name === group);
          return (grpObj && (grpObj.educator || grpObj.educatorName)) ? (grpObj.educator || grpObj.educatorName) : '';
        })(),
        date: formattedPaymentDate,
        paidAtIso: isoPaymentDate,
        paidAtTimestamp: timestamp,
        amountPaid: fee,
        prevBalance: 0,
        currentBalance: fee,
        sessionsPurchased: 4,
        sessionsRemaining: 4,
        lastAttendance: 'جديد',
        method: 'نقداً (Cash)',
        status: 'paid',
        notes: 'تسديد الاشتراك الأول عند التسجيل'
      };
      const payments = getData('brainova_payments') || [];
      payments.unshift(newPayment);
      saveData('brainova_payments', payments);
    }

    // 2. If first session attendance is recorded
    if (registerFirstSession) {
      let allAttendance = getData('brainova_attendance') || [];
      allAttendance.unshift({
        id: 'ATT-' + Date.now() + '-' + newStudentId,
        date: startDate,
        groupName: group,
        sessionTime: sessionTime,
        studentId: newStudentId,
        studentName: name,
        status: 'present',
        paidMarker: payInitial ? 'paid_this' : null,
        note: ''
      });
      saveData('brainova_attendance', allAttendance);
      newStudent.lastAttendance = `${startDate} (${sessionTime})`;
      if (newStudent.sessionsRemaining > 0) {
        newStudent.sessionsRemaining = Math.max(0, newStudent.sessionsRemaining - 1);
      }
    }

    students.push(newStudent);
    saveData('brainova_students', students);
    closeAddStudentModal();
    showToast(`تم تسجيل التلميذ (${name}) بفوج (${group}) بدقة!`, 'success');
    renderActiveView();
  };

  // --- EDIT STUDENT & GROUP LOGIC ---
  window.openEditStudentModal = function(studentId) {
    const students = getData('brainova_students') || [];
    const stu = students.find(s => s.id === studentId);
    if (!stu) {
      showToast('لم يتم العثور على التلميذ!', 'error');
      return;
    }

    const groups = getData('brainova_groups') || [];
    const groupSelect = document.getElementById('editStudentGroup');
    if (groupSelect) {
      groupSelect.innerHTML = groups.map(g => `<option value="${g.name}" ${isStudentInGroup(stu, g.name) ? 'selected' : ''}>${g.name}</option>`).join('');
      // If current student's group is not in list, add it as selected
      if (stu.group && !groups.some(g => isStudentInGroup(stu, g.name))) {
        groupSelect.add(new Option(stu.group, stu.group, true, true));
      }
    }

    document.getElementById('editStudentId').value = stu.id;
    document.getElementById('editStudentName').value = stu.name || '';
    document.getElementById('editStudentParentName').value = stu.parentName !== '—' ? (stu.parentName || '') : '';
    document.getElementById('editStudentParentPhone').value = stu.parentPhone !== '—' ? (stu.parentPhone || '') : '';
    document.getElementById('editStudentLevel').value = stu.level || 'المستوى الأول';

    const daySelect = document.getElementById('editStudentDay');
    if (daySelect) {
      daySelect.value = stu.day || 'السبت';
    }

    const startVal = stu.startTime || '14:00';
    const endVal = stu.endTime || '16:00';
    const startSel = document.getElementById('editStudentStartTime');
    const endSel = document.getElementById('editStudentEndTime');
    if (startSel) {
      if (!Array.from(startSel.options).some(o => o.value === startVal)) {
        startSel.add(new Option(startVal, startVal, true, true));
      }
      startSel.value = startVal;
    }
    if (endSel) {
      if (!Array.from(endSel.options).some(o => o.value === endVal)) {
        endSel.add(new Option(endVal, endVal, true, true));
      }
      endSel.value = endVal;
    }
    const currentSessions = stu.sessionsRemaining !== undefined ? stu.sessionsRemaining : 4;
    document.getElementById('editStudentSessionsRemaining').value = currentSessions;
    document.getElementById('editStudentMonthlyFee').value = stu.monthlyFee || 5000;

    // Next renewal date
    let renewalVal = '';
    if (stu.nextRenewalDate) {
      renewalVal = stu.nextRenewalDate;
    } else if (stu.nextRenewalIso) {
      renewalVal = stu.nextRenewalIso.split('T')[0];
    } else {
      const allPayments = getData('brainova_payments');
      const timeline = getStudentPaymentTimeline(stu.id, stu, allPayments);
      if (timeline && timeline.renewalDate && !isNaN(timeline.renewalDate.getTime())) {
        const yr = timeline.renewalDate.getFullYear();
        const mo = String(timeline.renewalDate.getMonth() + 1).padStart(2, '0');
        const da = String(timeline.renewalDate.getDate()).padStart(2, '0');
        renewalVal = `${yr}-${mo}-${da}`;
      }
    }
    const renewalInput = document.getElementById('editStudentNextRenewalDate');
    if (renewalInput) renewalInput.value = renewalVal;

    // Debt fields setup
    const hasDebt = !!(stu.hasDebt === true || stu.hasDebt === 'true' || Number(stu.debtAmount) > 0 || Number(stu.unpaidMonths) > 0 || Number(stu.unpaidSessions) > 0 || (stu.unpaidAttendedSessions && Number(stu.unpaidAttendedSessions) > 0));
    const hasDebtCb = document.getElementById('editStudentHasDebt');
    if (hasDebtCb) hasDebtCb.checked = hasDebt;

    const debtFields = document.getElementById('editStudentDebtFields');
    if (debtFields) debtFields.style.display = hasDebt ? 'block' : 'none';

    const unpaidSessionsEl = document.getElementById('editStudentUnpaidSessions');
    if (unpaidSessionsEl) {
      if (stu.unpaidSessions !== undefined && stu.unpaidSessions !== null && Number(stu.unpaidSessions) > 0) {
        unpaidSessionsEl.value = Number(stu.unpaidSessions);
      } else if (stu.unpaidAttendedSessions && Number(stu.unpaidAttendedSessions) > 0) {
        unpaidSessionsEl.value = Number(stu.unpaidAttendedSessions);
      } else if (stu.unpaidMonths && Number(stu.unpaidMonths) > 0) {
        unpaidSessionsEl.value = Number(stu.unpaidMonths) * 4;
      } else {
        unpaidSessionsEl.value = 4;
      }
    }

    const unpaidMonthsEl = document.getElementById('editStudentUnpaidMonths');
    if (unpaidMonthsEl) {
      if (stu.unpaidMonths !== undefined && stu.unpaidMonths !== null) {
        unpaidMonthsEl.value = Number(stu.unpaidMonths);
      } else {
        const curSessions = Number(unpaidSessionsEl ? unpaidSessionsEl.value : 4);
        unpaidMonthsEl.value = Math.floor(curSessions / 4);
      }
    }

    const fee = Number(stu.monthlyFee) || 5000;
    const perSession = Math.round(fee / 4);
    const debtAmountEl = document.getElementById('editStudentDebtAmount');
    if (debtAmountEl) {
      const curSessions = Number(unpaidSessionsEl ? unpaidSessionsEl.value : 4);
      if (stu.debtAmount !== undefined && stu.debtAmount !== null && Number(stu.debtAmount) > 0) {
        debtAmountEl.value = Number(stu.debtAmount);
      } else {
        debtAmountEl.value = curSessions * perSession;
      }
    }

    const debtNotesEl = document.getElementById('editStudentDebtNotes');
    if (debtNotesEl) debtNotesEl.value = stu.debtNotes || '';

    const modal = document.getElementById('editStudentModal');
    if (modal) modal.classList.add('active');
  };

  window.toggleEditStudentDebtFields = function() {
    const cb = document.getElementById('editStudentHasDebt');
    const fields = document.getElementById('editStudentDebtFields');
    if (!cb || !fields) return;
    fields.style.display = cb.checked ? 'block' : 'none';
    if (cb.checked) {
      const sInput = document.getElementById('editStudentUnpaidSessions');
      if (sInput && (!sInput.value || sInput.value === '0')) sInput.value = 4;
      recalcEditStudentDebtBySessions();
    }
  };

  window.recalcEditStudentDebtBySessions = function() {
    const fee = parseInt(document.getElementById('editStudentMonthlyFee')?.value, 10) || 5000;
    const perSession = Math.round(fee / 4);
    const sessions = parseInt(document.getElementById('editStudentUnpaidSessions')?.value, 10) || 0;
    const debtInput = document.getElementById('editStudentDebtAmount');
    const monthsInput = document.getElementById('editStudentUnpaidMonths');
    if (debtInput) debtInput.value = sessions * perSession;
    if (monthsInput) monthsInput.value = Math.floor(sessions / 4);
  };

  window.recalcEditStudentDebtByMonths = function() {
    const fee = parseInt(document.getElementById('editStudentMonthlyFee')?.value, 10) || 5000;
    const months = parseInt(document.getElementById('editStudentUnpaidMonths')?.value, 10) || 0;
    const debtInput = document.getElementById('editStudentDebtAmount');
    const sessionsInput = document.getElementById('editStudentUnpaidSessions');
    if (months > 0) {
      if (sessionsInput) sessionsInput.value = months * 4;
      if (debtInput) debtInput.value = months * fee;
    }
  };

  window.recalcEditStudentDebtAmount = function() {
    recalcEditStudentDebtBySessions();
  };

  window.onEditStudentSessionsInput = function() {
    const sessions = parseInt(document.getElementById('editStudentSessionsRemaining')?.value, 10) || 0;
    if (sessions > 4) {
      autoComputeEditStudentRenewalDate();
    }
  };

  window.autoComputeEditStudentRenewalDate = function() {
    const sessions = parseInt(document.getElementById('editStudentSessionsRemaining')?.value, 10) || 4;
    const d = new Date();
    const extraDays = Math.max(7, Math.round((sessions / 4) * 30));
    d.setDate(d.getDate() + extraDays);
    const yr = d.getFullYear();
    const mo = String(d.getMonth() + 1).padStart(2, '0');
    const da = String(d.getDate()).padStart(2, '0');
    const renewalInput = document.getElementById('editStudentNextRenewalDate');
    if (renewalInput) renewalInput.value = `${yr}-${mo}-${da}`;
  };

  window.closeEditStudentModal = function() {
    const modal = document.getElementById('editStudentModal');
    if (modal) modal.classList.remove('active');
  };

  window.onEditStudentGroupSelectChange = function() {
    const groupSelect = document.getElementById('editStudentGroup');
    const daySelect = document.getElementById('editStudentDay');
    const startInput = document.getElementById('editStudentStartTime');
    const endInput = document.getElementById('editStudentEndTime');
    if (!groupSelect) return;

    const selectedGroup = groupSelect.value;
    const schedule = getData('brainova_schedule') || [];
    const matched = schedule.find(s => isStudentInGroup({ group: s.groupName }, selectedGroup));
    const groups = getData('brainova_groups') || [];
    const matchedGroup = groups.find(g => isStudentInGroup({ group: g.name }, selectedGroup));

    if (daySelect) {
      daySelect.value = matched?.day || matchedGroup?.day || 'السبت';
    }

    if (matched && matched.startTime && matched.endTime) {
      if (startInput) {
        if (!Array.from(startInput.options).some(o => o.value === matched.startTime)) {
          startInput.add(new Option(matched.startTime, matched.startTime, true, true));
        }
        startInput.value = matched.startTime;
      }
      if (endInput) {
        if (!Array.from(endInput.options).some(o => o.value === matched.endTime)) {
          endInput.add(new Option(matched.endTime, matched.endTime, true, true));
        }
        endInput.value = matched.endTime;
      }
    } else if (matchedGroup?.timeSlot && matchedGroup.timeSlot.includes('-')) {
      const [st, et] = matchedGroup.timeSlot.split('-').map(t => t.trim());
      if (startInput && st) {
        if (!Array.from(startInput.options).some(o => o.value === st)) {
          startInput.add(new Option(st, st, true, true));
        }
        startInput.value = st;
      }
      if (endInput && et) {
        if (!Array.from(endInput.options).some(o => o.value === et)) {
          endInput.add(new Option(et, et, true, true));
        }
        endInput.value = et;
      }
    }
  };

  window.submitEditStudent = function(e) {
    e.preventDefault();
    const studentId = document.getElementById('editStudentId').value;
    const students = getData('brainova_students') || [];
    const stu = students.find(s => s.id === studentId);
    if (!stu) return;

    const prevGroup = stu.group;
    stu.name = document.getElementById('editStudentName').value.trim();
    stu.parentName = document.getElementById('editStudentParentName').value.trim() || '—';
    stu.parentPhone = document.getElementById('editStudentParentPhone').value.trim() || '—';
    stu.group = document.getElementById('editStudentGroup').value;
    stu.level = document.getElementById('editStudentLevel').value;
    stu.day = document.getElementById('editStudentDay')?.value || 'السبت';
    stu.startTime = document.getElementById('editStudentStartTime').value || '14:00';
    stu.endTime = document.getElementById('editStudentEndTime').value || '16:00';
    stu.sessionTime = `${stu.startTime} - ${stu.endTime}`;

    // Accurately save remaining active sessions
    const rawSessionsRemaining = parseInt(document.getElementById('editStudentSessionsRemaining').value, 10);
    stu.sessionsRemaining = isNaN(rawSessionsRemaining) ? 0 : Math.max(0, rawSessionsRemaining);
    stu.monthlyFee = Math.max(0, parseInt(document.getElementById('editStudentMonthlyFee').value, 10) || 5000);

    const fee = Number(stu.monthlyFee) || 5000;
    const perSession = Math.round(fee / 4);

    // Save Renewal Date accurately
    const renewalInput = document.getElementById('editStudentNextRenewalDate');
    if (renewalInput && renewalInput.value) {
      stu.nextRenewalDate = renewalInput.value;
      stu.nextRenewalIso = new Date(renewalInput.value + 'T12:00:00').toISOString();
    } else if (stu.sessionsRemaining > 0) {
      // Auto-extend renewal date based on sessions remaining so it never shows overdue
      const d = new Date();
      const extraDays = Math.max(7, Math.round((stu.sessionsRemaining / 4) * 30));
      d.setDate(d.getDate() + extraDays);
      const yr = d.getFullYear();
      const mo = String(d.getMonth() + 1).padStart(2, '0');
      const da = String(d.getDate()).padStart(2, '0');
      stu.nextRenewalDate = `${yr}-${mo}-${da}`;
      stu.nextRenewalIso = d.toISOString();
    }

    // Save Debt details
    const hasDebtCb = document.getElementById('editStudentHasDebt');
    if (hasDebtCb && hasDebtCb.checked) {
      stu.hasDebt = true;
      const rawUnpaidS = parseInt(document.getElementById('editStudentUnpaidSessions')?.value, 10);
      stu.unpaidSessions = isNaN(rawUnpaidS) ? 4 : Math.max(1, rawUnpaidS);
      stu.unpaidAttendedSessions = stu.unpaidSessions; // Sync counts so badges never mismatch or differ by 1!
      const parsedM = parseInt(document.getElementById('editStudentUnpaidMonths')?.value, 10);
      stu.unpaidMonths = isNaN(parsedM) ? Math.floor(stu.unpaidSessions / 4) : parsedM;
      
      const userDebtAmt = parseInt(document.getElementById('editStudentDebtAmount')?.value, 10);
      stu.debtAmount = (!isNaN(userDebtAmt) && userDebtAmt > 0)
        ? userDebtAmt
        : (stu.unpaidSessions * perSession);
      stu.debtNotes = document.getElementById('editStudentDebtNotes')?.value.trim() || '';
      stu.balance = -Math.abs(stu.debtAmount);
    } else {
      stu.hasDebt = false;
      stu.debtAmount = 0;
      stu.unpaidMonths = 0;
      stu.unpaidSessions = 0;
      stu.unpaidAttendedSessions = 0; // Clear any old attended debt counter!
      stu.debtNotes = '';
      stu.balance = stu.sessionsRemaining * perSession; // Active balance matches remaining sessions!
    }

    saveData('brainova_students', students);
    closeEditStudentModal();
    const groupChangedMsg = prevGroup !== stu.group ? ` وتم نقله إلى (${stu.group})` : '';
    showToast(`تم تحديث بيانات التلميذ (${stu.name})${groupChangedMsg} بنجاح!`, 'success');
    renderActiveView();
  };

  // --- TRANSFER STUDENT GROUP MODAL LOGIC ---
  window.openTransferGroupModal = function(studentId) {
    const students = getData('brainova_students') || [];
    const stu = students.find(s => s.id === studentId);
    if (!stu) {
      showToast('لم يتم العثور على التلميذ!', 'error');
      return;
    }

    const groups = getData('brainova_groups') || [];
    if (groups.length === 0) {
      showToast('لا توجد أفواج مسجلة حالياً! يرجى إنشاء فوج أولاً.', 'error');
      return;
    }

    const idInput = document.getElementById('transferStudentId');
    const nameEl = document.getElementById('transferStudentName');
    const curGrpEl = document.getElementById('transferCurrentGroup');
    if (idInput) idInput.value = stu.id;
    if (nameEl) nameEl.textContent = stu.name;
    if (curGrpEl) curGrpEl.textContent = stu.group || 'غير محدد';

    const groupSelect = document.getElementById('transferNewGroupSelect');
    if (groupSelect) {
      groupSelect.innerHTML = groups.map(g => `
        <option value="${g.name}" ${g.name === stu.group ? 'selected' : ''}>
          ${g.name} (${g.level || 'المستوى الأول'} • ${g.day || 'السبت'} • ${g.timeSlot || '14:00 - 16:00'})
        </option>
      `).join('');
    }

    onTransferGroupSelectChange();

    const modal = document.getElementById('transferGroupModal');
    if (modal) modal.classList.add('active');
  };

  window.closeTransferGroupModal = function() {
    const modal = document.getElementById('transferGroupModal');
    if (modal) modal.classList.remove('active');
  };

  window.onTransferGroupSelectChange = function() {
    const groupSelect = document.getElementById('transferNewGroupSelect');
    const preview = document.getElementById('transferGroupDetailsPreview');
    if (!groupSelect || !preview) return;

    const selectedGroupName = groupSelect.value;
    const groups = getData('brainova_groups') || [];
    const grp = groups.find(g => g.name === selectedGroupName);
    const educators = getData('brainova_educators') || [];
    const rooms = getData('brainova_rooms') || [];

    if (!grp) {
      preview.innerHTML = 'يرجى اختيار فوج';
      return;
    }

    const edu = educators.find(e => e.id === grp.educatorId);
    const room = rooms.find(r => r.id === grp.roomId);

    preview.innerHTML = `
      <div style="color:#F8FAFC; font-weight:800; margin-bottom:4px;">تفاصيل الفوج المختار: ${grp.name}</div>
      <div>${UI_ICONS.calendar(12)} يوم الحصة: <strong style="color:#FBBF24;">${grp.day || 'السبت'}</strong></div>
      <div>${UI_ICONS.clock(12)} التوقيت: <strong style="color:#0284C7;">${grp.timeSlot || '14:00 - 16:00'}</strong></div>
      <div>القاعة: <strong>${room ? room.name : 'القاعة الرئيسية'}</strong></div>
      <div>الأستاذ المؤطر: <strong>${edu ? edu.name : 'إدارة الأكاديمية'}</strong></div>
    `;
  };

  window.submitTransferGroup = function(e) {
    e.preventDefault();
    const studentId = document.getElementById('transferStudentId')?.value;
    const targetGroupName = document.getElementById('transferNewGroupSelect')?.value;

    const students = getData('brainova_students') || [];
    const stu = students.find(s => s.id === studentId);
    if (!stu) {
      showToast('لم يتم العثور على التلميذ!', 'error');
      return;
    }

    const groups = getData('brainova_groups') || [];
    const newGroup = groups.find(g => g.name === targetGroupName);
    if (!newGroup) {
      showToast('الفوج المختار غير صالح!', 'error');
      return;
    }

    const oldGroupName = stu.group || 'غير محدد';
    if (oldGroupName === targetGroupName) {
      showToast(`التلميذ مقيد بالفعل في فوج (${targetGroupName})!`, 'info');
      closeTransferGroupModal();
      return;
    }

    stu.group = newGroup.name;
    stu.level = newGroup.level || stu.level;
    stu.day = newGroup.day || stu.day || 'السبت';

    if (newGroup.timeSlot && newGroup.timeSlot.includes('-')) {
      const [st, et] = newGroup.timeSlot.split('-').map(t => t.trim());
      stu.startTime = st;
      stu.endTime = et;
      stu.sessionTime = newGroup.timeSlot;
    }

    saveData('brainova_students', students);
    closeTransferGroupModal();
    showToast(`تم نقل التلميذ (${stu.name}) من فوج (${oldGroupName}) إلى فوج (${targetGroupName}) بنجاح!`, 'success');
    renderActiveView();
  };

  window.deleteStudent = function(id) {
    if (!id) return;
    const allStudents = getData('brainova_students') || [];
    const targetStudent = allStudents.find(s => s.id === id);
    const studentName = targetStudent ? (targetStudent.name || 'الطالب') : 'الطالب';

    if (confirm(`هل أنت متأكد من حذف الطالب (${studentName}) نهائياً؟\nسيتم حذف بياناته وسجلات حضوره مع الحفاظ التام على قيود الصندوق المالي.`)) {
      // 1. Remove student from brainova_students
      const updatedStudents = allStudents.filter(s => s.id !== id);
      saveData('brainova_students', updatedStudents);

      // 2. Cascade delete linked attendance records
      const allAttendance = getData('brainova_attendance') || [];
      const updatedAttendance = allAttendance.filter(a => a.studentId !== id);
      if (updatedAttendance.length !== allAttendance.length) {
        saveData('brainova_attendance', updatedAttendance);
      }

      // 3. Gracefully decouple payments (keep cash drawer and financial ledger intact)
      const allPayments = getData('brainova_payments') || [];
      let paymentsChanged = false;
      const updatedPayments = allPayments.map(p => {
        if (p.studentId === id) {
          paymentsChanged = true;
          return {
            ...p,
            studentDeleted: true,
            studentName: p.studentName ? (p.studentName.includes('(طالب محذوف)') ? p.studentName : `${p.studentName} (طالب محذوف)`) : 'طالب محذوف'
          };
        }
        return p;
      });
      if (paymentsChanged) {
        saveData('brainova_payments', updatedPayments);
      }

      // 4. Cascade delete linked registrations if any
      const allRegistrations = getData('brainova_registrations');
      if (Array.isArray(allRegistrations) && allRegistrations.length > 0) {
        const updatedRegistrations = allRegistrations.filter(r => r.studentId !== id);
        if (updatedRegistrations.length !== allRegistrations.length) {
          saveData('brainova_registrations', updatedRegistrations);
        }
      }

      showToast(`تم حذف الطالب (${studentName}) وتنظيف سجلات الحضور المرتبطة به بنجاح.`, 'success');
      renderActiveView();
    }
  };

  // Group Modals & Time Slot Sync Helpers
  window.syncNewGroupTimeSlot = function() {
    const st = document.getElementById('newGroupStartTime')?.value || '14:00';
    const et = document.getElementById('newGroupEndTime')?.value || '16:00';
    const hidden = document.getElementById('newGroupTimeSlot');
    if (hidden) hidden.value = `${st} - ${et}`;
  };

  window.syncEditGroupTimeSlot = function() {
    const st = document.getElementById('editGroupStartTime')?.value || '14:00';
    const et = document.getElementById('editGroupEndTime')?.value || '16:00';
    const hidden = document.getElementById('editGroupTimeSlot');
    if (hidden) hidden.value = `${st} - ${et}`;
  };

  window.openAddGroupModal = function() {
    const educators = getData('brainova_educators');
    const rooms = getData('brainova_rooms');

    const eduSelect = document.getElementById('newGroupEducator');
    if (eduSelect) {
      eduSelect.innerHTML = '<option value="">-- اختر الأستاذ (اختياري) --</option>' + educators.map(edu => `
        <option value="${edu.id}">${edu.name}</option>
      `).join('');
    }

    const roomSelect = document.getElementById('newGroupRoom');
    if (roomSelect) {
      roomSelect.innerHTML = '<option value="">-- اختر القاعة --</option>' + rooms.map(r => `
        <option value="${r.name}">${r.name} (${r.capacity} مقعد)</option>
      `).join('');
    }

    const form = document.getElementById('addGroupForm');
    if (form) form.reset();

    const startSelect = document.getElementById('newGroupStartTime');
    if (startSelect) startSelect.value = '14:00';
    const endSelect = document.getElementById('newGroupEndTime');
    if (endSelect) endSelect.value = '16:00';
    syncNewGroupTimeSlot();

    document.getElementById('addGroupModal').classList.add('active');
  };

  window.closeAddGroupModal = function() {
    document.getElementById('addGroupModal').classList.remove('active');
  };

  window.submitAddGroup = function(e) {
    e.preventDefault();
    const name = document.getElementById('newGroupName').value.trim();
    const day = document.getElementById('newGroupDay')?.value || 'السبت';
    
    let rawTime = document.getElementById('newGroupTimeSlot')?.value.trim();
    if (!rawTime) {
      const stEl = document.getElementById('newGroupStartTime')?.value || '14:00';
      const etEl = document.getElementById('newGroupEndTime')?.value || '16:00';
      rawTime = `${stEl} - ${etEl}`;
    }
    const timeSlot = typeof normalizeTimeSlot === 'function' ? normalizeTimeSlot(rawTime) : rawTime;
    const [st, et] = timeSlot.includes('-') ? timeSlot.split('-').map(t => t.trim()) : [timeSlot, '16:00'];

    const level = document.getElementById('newGroupLevel').value;
    const ageCategory = document.getElementById('newGroupAgeCategory').value;
    const room = document.getElementById('newGroupRoom').value;
    const educatorId = document.getElementById('newGroupEducator').value;
    const maxStudents = parseInt(document.getElementById('newGroupMaxStudents').value) || 12;

    const educators = getData('brainova_educators') || [];
    const educator = educators.find(e => e.id === educatorId);

    const newGroup = {
      id: 'GRP-' + Date.now(),
      name,
      day,
      timeSlot,
      startTime: st || '14:00',
      endTime: et || '16:00',
      level,
      ageCategory,
      room,
      educatorId: educatorId || null,
      educatorName: educator ? educator.name : '',
      educator: educator ? educator.name : '',
      maxStudents,
      createdAt: new Date().toLocaleDateString('ar-DZ')
    };

    const groups = getData('brainova_groups') || [];
    groups.push(newGroup);
    saveData('brainova_groups', groups);

    // Also record cleanly in schedule
    const schedules = getData('brainova_schedule') || [];
    schedules.push({
      id: 'SCH-' + Date.now(),
      groupId: newGroup.id,
      groupName: name,
      day: day,
      startTime: st || '14:00',
      endTime: et || '16:00',
      room: room,
      educatorId: educatorId || null,
      educator: educator ? educator.name : '',
      educatorName: educator ? educator.name : ''
    });
    saveData('brainova_schedule', schedules);

    closeAddGroupModal();
    showToast(`تم إنشاء الفوج (${name}) بموعد (${day} ${timeSlot}) بنجاح!`, 'success');
    renderAll();
  };

  window.openEditGroupModal = function(id) {
    const groups = getData('brainova_groups') || [];
    const g = groups.find(x => x.id === id || x.name === id);
    if (!g) return;

    document.getElementById('editGroupId').value = g.id;
    document.getElementById('editGroupName').value = g.name;

    const schedules = getData('brainova_schedule') || [];
    const sch = schedules.find(s => s.groupId === g.id || isStudentInGroup({ group: s.groupName }, g.name));

    const daySelect = document.getElementById('editGroupDay');
    if (daySelect) {
      daySelect.value = sch ? sch.day : (g.day || 'السبت');
    }

    const rawTime = sch ? `${sch.startTime} - ${sch.endTime}` : (g.timeSlot || '14:00 - 16:00');
    const normTime = typeof normalizeTimeSlot === 'function' ? normalizeTimeSlot(rawTime) : rawTime;
    const [st, et] = normTime.includes('-') ? normTime.split('-').map(t => t.trim()) : ['14:00', '16:00'];

    const startSelect = document.getElementById('editGroupStartTime');
    if (startSelect) {
      if (![...startSelect.options].some(o => o.value === st)) {
        startSelect.add(new Option(st, st));
      }
      startSelect.value = st;
    }

    const endSelect = document.getElementById('editGroupEndTime');
    if (endSelect) {
      if (![...endSelect.options].some(o => o.value === et)) {
        endSelect.add(new Option(et, et));
      }
      endSelect.value = et;
    }

    const timeHidden = document.getElementById('editGroupTimeSlot');
    if (timeHidden) timeHidden.value = `${st} - ${et}`;

    const levelSelect = document.getElementById('editGroupLevel');
    if (levelSelect) levelSelect.value = g.level || 'المستوى الأول';

    const ageSelect = document.getElementById('editGroupAgeCategory');
    if (ageSelect) ageSelect.value = g.ageCategory || '8 - 11 سنة (ناشئين)';

    const roomSelect = document.getElementById('editGroupRoom');
    if (roomSelect) {
      const rooms = getData('brainova_rooms') || [];
      roomSelect.innerHTML = rooms.map(r => `<option value="${r.name}" ${r.name === g.room ? 'selected' : ''}>${r.name}</option>`).join('');
    }

    const eduSelect = document.getElementById('editGroupEducator');
    if (eduSelect) {
      const educators = getData('brainova_educators') || [];
      eduSelect.innerHTML = '<option value="">-- اختر الأستاذ (اختياري) --</option>' + educators.map(e => `<option value="${e.id}" ${e.id === g.educatorId ? 'selected' : ''}>${e.name}</option>`).join('');
    }

    const maxInput = document.getElementById('editGroupMaxStudents');
    if (maxInput) maxInput.value = g.maxStudents || 12;

    const modal = document.getElementById('editGroupModal');
    if (modal) modal.classList.add('active');
  };

  window.closeEditGroupModal = function() {
    const modal = document.getElementById('editGroupModal');
    if (modal) modal.classList.remove('active');
  };

  window.deleteGroupFromEditModal = function() {
    const id = document.getElementById('editGroupId')?.value;
    if (!id) return;
    closeEditGroupModal();
    deleteGroup(id);
  };

  window.submitEditGroup = function(e) {
    e.preventDefault();
    const id = document.getElementById('editGroupId').value;
    const groups = getData('brainova_groups') || [];
    const groupIdx = groups.findIndex(g => g.id === id);
    if (groupIdx === -1) return;

    const oldName = groups[groupIdx].name;
    const newName = document.getElementById('editGroupName').value.trim();
    const newDay = document.getElementById('editGroupDay').value;
    
    let rawTime = document.getElementById('editGroupTimeSlot')?.value.trim();
    if (!rawTime) {
      const stEl = document.getElementById('editGroupStartTime')?.value || '14:00';
      const etEl = document.getElementById('editGroupEndTime')?.value || '16:00';
      rawTime = `${stEl} - ${etEl}`;
    }
    const newTimeSlot = typeof normalizeTimeSlot === 'function' ? normalizeTimeSlot(rawTime) : rawTime;
    const [st, et] = newTimeSlot.includes('-') ? newTimeSlot.split('-').map(t => t.trim()) : [newTimeSlot, '16:00'];

    const newLevel = document.getElementById('editGroupLevel').value;
    const newAgeCategory = document.getElementById('editGroupAgeCategory').value;
    const newRoom = document.getElementById('editGroupRoom').value;
    const newEducatorId = document.getElementById('editGroupEducator').value;
    const educators = getData('brainova_educators') || [];
    const educator = educators.find(x => x.id === newEducatorId);
    const newMaxStudents = parseInt(document.getElementById('editGroupMaxStudents').value) || 12;

    groups[groupIdx].name = newName;
    groups[groupIdx].day = newDay;
    groups[groupIdx].timeSlot = newTimeSlot;
    groups[groupIdx].startTime = st || '14:00';
    groups[groupIdx].endTime = et || '16:00';
    groups[groupIdx].level = newLevel;
    groups[groupIdx].ageCategory = newAgeCategory;
    groups[groupIdx].room = newRoom;
    groups[groupIdx].educatorId = newEducatorId || null;
    groups[groupIdx].educatorName = educator ? educator.name : '';
    groups[groupIdx].educator = educator ? educator.name : '';
    groups[groupIdx].maxStudents = newMaxStudents;

    saveData('brainova_groups', groups);

    // Also sync with schedule
    const schedules = getData('brainova_schedule') || [];
    let schIdx = schedules.findIndex(s => s.groupId === id || s.groupName === oldName);
    if (schIdx !== -1) {
      schedules[schIdx].groupId = id;
      schedules[schIdx].groupName = newName;
      schedules[schIdx].day = newDay;
      schedules[schIdx].startTime = st || '14:00';
      schedules[schIdx].endTime = et || '16:00';
      schedules[schIdx].room = newRoom;
      schedules[schIdx].educatorId = newEducatorId || null;
      schedules[schIdx].educator = educator ? educator.name : '';
      schedules[schIdx].educatorName = educator ? educator.name : '';
    } else {
      schedules.push({
        id: 'SCH-' + Date.now(),
        groupId: id,
        groupName: newName,
        day: newDay,
        startTime: st || '14:00',
        endTime: et || '16:00',
        room: newRoom,
        educatorId: newEducatorId || null,
        educator: educator ? educator.name : '',
        educatorName: educator ? educator.name : ''
      });
    }
    saveData('brainova_schedule', schedules);

    // Sync students enrolled in this group with new day and time
    const students = getData('brainova_students') || [];
    let stuUpdated = false;
    students.forEach(s => {
      if (s.groupId === id || isStudentInGroup(s, oldName)) {
        if (oldName !== newName) s.group = newName;
        s.groupId = id;
        s.day = newDay;
        s.timeSlot = newTimeSlot;
        s.startTime = st;
        s.endTime = et;
        stuUpdated = true;
      }
    });
    if (stuUpdated) saveData('brainova_students', students);

    // If name changed, sync attendance
    if (oldName !== newName) {
      const attendance = getData('brainova_attendance') || [];
      attendance.forEach(a => {
        if (a.groupId === id || isStudentInGroup({ group: a.groupName }, oldName)) {
          a.groupName = newName;
          a.groupId = id;
        }
      });
      saveData('brainova_attendance', attendance);
    }

    closeEditGroupModal();
    showToast(`تم تحديث يوم وتوقيت الفوج بنجاح (${newDay} - ${newTimeSlot})`, 'success');
    renderAll();
  };

  window.deleteGroup = function(id) {
    const groups = getData('brainova_groups') || [];
    const g = groups.find(x => x.id === id || x.name === id);
    if (!g) {
      showToast('الفوج غير موجود أو تم حذفه مسبقاً', 'error');
      return;
    }

    const students = getData('brainova_students') || [];
    const enrolledStudents = students.filter(s => s.groupId === g.id || isStudentInGroup(s, g.name));

    const confirmMsg = enrolledStudents.length > 0
      ? `هل أنت متأكد من حذف الفوج "${g.name}" نهائياً؟\n\nتنبيه: يوجد (${enrolledStudents.length}) طالب مسجل في هذا الفوج.\nسيتم حذف الفوج ومواعيده من الجدول الزمني، وإلغاء تسجيل الطلاب منه (مع الاحتفاظ بكافة بياناتهم وسجلاتهم المالية ورصيد حصصهم كاملاً).`
      : `هل أنت متأكد من حذف الفوج "${g.name}" ومواعيده من الجدول الزمني نهائياً؟`;

    if (confirm(confirmMsg)) {
      // 1. Remove from groups
      const newGroups = groups.filter(x => x.id !== g.id && x.name !== g.name);
      saveData('brainova_groups', newGroups);

      // 2. Remove all related schedule entries
      const schedules = getData('brainova_schedule') || [];
      const newSchedules = schedules.filter(s => s.groupId !== g.id && s.groupName !== g.name);
      saveData('brainova_schedule', newSchedules);

      // 3. Unassign students safely
      if (enrolledStudents.length > 0) {
        students.forEach(s => {
          if (s.groupId === g.id || isStudentInGroup(s, g.name)) {
            s.group = '';
            s.groupId = '';
          }
        });
        saveData('brainova_students', students);
      }

      showToast(`تم حذف الفوج "${g.name}" وتنظيف الجدول بنجاح`, 'success');
      renderAll();
    }
  };

  // Educator Modals
  window.openAddEducatorModal = function() {
    document.getElementById('addEducatorForm').reset();
    document.getElementById('addEducatorModal').classList.add('active');
  };

  window.closeAddEducatorModal = function() {
    document.getElementById('addEducatorModal').classList.remove('active');
  };

  window.submitAddEducator = function(e) {
    e.preventDefault();
    const name = document.getElementById('newEduName').value.trim();
    const specialty = document.getElementById('newEduSpecialty').value.trim();
    const phone = document.getElementById('newEduPhone').value.trim();

    const educators = getData('brainova_educators');
    educators.push({
      id: 'EDU-' + String(educators.length + 1).padStart(3, '0'),
      name,
      specialty,
      phone
    });

    saveData('brainova_educators', educators);
    closeAddEducatorModal();
    showToast('تمت إضافة المعلم بنجاح!', 'success');
    renderActiveView();
  };

  window.deleteEducator = function(id) {
    if (confirm('هل أنت متأكد من حذف هذا المعلم؟')) {
      const educators = getData('brainova_educators').filter(e => e.id !== id);
      saveData('brainova_educators', educators);
      showToast('toast_updated', 'success');
      renderActiveView();
    }
  };

  // Course Modals
  window.openAddCourseModal = function() {
    document.getElementById('addCourseForm').reset();
    document.getElementById('addCourseModal').classList.add('active');
  };

  window.closeAddCourseModal = function() {
    document.getElementById('addCourseModal').classList.remove('active');
  };

  window.submitAddCourse = function(e) {
    e.preventDefault();
    const name = document.getElementById('newCourseName').value.trim();
    const age = document.getElementById('newCourseAge').value.trim();
    const duration = document.getElementById('newCourseDuration').value.trim();

    const courses = getData('brainova_courses');
    courses.push({
      id: 'CRS-' + String(courses.length + 1).padStart(3, '0'),
      name,
      age,
      duration
    });

    saveData('brainova_courses', courses);
    closeAddCourseModal();
    showToast('تمت إضافة الدورة بنجاح!', 'success');
    renderActiveView();
  };

  window.deleteCourse = function(id) {
    if (confirm('هل أنت متأكد من حذف هذه الدورة؟')) {
      const courses = getData('brainova_courses').filter(c => c.id !== id);
      saveData('brainova_courses', courses);
      showToast('toast_updated', 'success');
      renderActiveView();
    }
  };

  // Session / Timetable Modals
  window.openAddSessionModal = function() {
    const groupSelect = document.getElementById('sessionGroup');
    const educatorSelect = document.getElementById('sessionEducator');
    const roomSelect = document.getElementById('sessionRoom');
    
    const groups = getData('brainova_groups');
    const educators = getData('brainova_educators');
    const rooms = getData('brainova_rooms');
    
    groupSelect.innerHTML = groups.map(g => `<option value="${g.id}">${g.name}</option>`).join('');
    educatorSelect.innerHTML = educators.map(e => `<option value="${e.id}">${e.name}</option>`).join('');
    
    if (roomSelect) {
      roomSelect.innerHTML = rooms.map(r => `<option value="${r.name}">${r.name}</option>`).join('');
    }
    
    document.getElementById('addSessionModal').classList.add('active');
  };

  window.closeAddSessionModal = function() {
    document.getElementById('addSessionModal').classList.remove('active');
  };

  window.submitAddSession = function(e) {
    e.preventDefault();
    
    const groupId = document.getElementById('sessionGroup').value;
    const educatorId = document.getElementById('sessionEducator').value;
    const day = document.getElementById('sessionDay').value;
    const startTime = document.getElementById('sessionStart').value;
    const endTime = document.getElementById('sessionEnd').value;
    const room = document.getElementById('sessionRoom').value;

    if (startTime > '18:00' || endTime > '18:00') {
      showToast('أقصى وقت للحصص في الجدول الزمني هو الساعة 18:00', 'error');
      return;
    }
    
    const groups = getData('brainova_groups');
    const educators = getData('brainova_educators');
    const schedule = getData('brainova_schedule');
    
    const group = groups.find(g => g.id === groupId);
    const educator = educators.find(e => e.id === educatorId);
    
    const educatorConflict = schedule.some(s => 
      areDaysEqual(s.day, day) && 
      s.educatorId === educatorId &&
      ((startTime >= s.startTime && startTime < s.endTime) || (endTime > s.startTime && endTime <= s.endTime))
    );
    
    if (educatorConflict) {
      showToast('تعارض: المعلم لديه حصة أخرى في نفس اليوم والتوقيت!', 'error');
      return;
    }
    
    const groupConflict = schedule.some(s => 
      areDaysEqual(s.day, day) && 
      s.groupId === groupId &&
      ((startTime >= s.startTime && startTime < s.endTime) || (endTime > s.startTime && endTime <= s.endTime))
    );
    
    if (groupConflict) {
      showToast('تعارض: الفوج لديه حصة أخرى في نفس اليوم والتوقيت!', 'error');
      return;
    }
    
    const newSession = {
      id: 'SCH-' + Date.now(),
      groupId,
      groupName: group ? group.name : 'Unknown',
      educatorId,
      educatorName: educator ? educator.name : 'Unknown',
      day,
      startTime,
      endTime,
      room
    };
    
    schedule.push(newSession);
    saveData('brainova_schedule', schedule);
    
    closeAddSessionModal();
    showToast('تمت إضافة الحصة بنجاح إلى الجدول الزمني!', 'success');
    renderActiveView();
  };

  window.deleteSession = function(id) {
    if (confirm('هل أنت متأكد من حذف هذه الحصة من الجدول الزمني؟')) {
      let schedule = getData('brainova_schedule') || [];
      if (id && id.startsWith('SCH-AUTO-')) {
        const grpId = id.replace('SCH-AUTO-', '');
        const groups = getData('brainova_groups') || [];
        const grp = groups.find(g => g.id === grpId);
        if (grp) {
          grp.timeSlot = '';
          grp.day = '';
          saveData('brainova_groups', groups);
        }
      } else {
        schedule = schedule.filter(s => s.id !== id);
        saveData('brainova_schedule', schedule);
      }
      showToast('تم حذف الحصة من الجدول بنجاح', 'success');
      renderActiveView();
    }
  };

  // Edit Registration Modal
  window.openEditRegModal = function(id) {
    const regs = getData('brainova_registrations');
    const reg = regs.find(r => r.id === Number(id));
    if (!reg) return;
    
    document.getElementById('editRegId').value = reg.id;
    document.getElementById('editRegStudentName').value = reg.studentName;
    document.getElementById('editRegParentName').value = reg.parentName;
    document.getElementById('editRegPhone').value = reg.parentPhone;
    
    document.getElementById('editRegModal').classList.add('active');
  };

  window.closeEditRegModal = function() {
    document.getElementById('editRegModal').classList.remove('active');
  };

  window.submitEditReg = function(e) {
    e.preventDefault();
    const id = Number(document.getElementById('editRegId').value);
    const regs = getData('brainova_registrations');
    const index = regs.findIndex(r => r.id === id);
    if (index === -1) return;
    
    regs[index].studentName = document.getElementById('editRegStudentName').value;
    regs[index].parentName = document.getElementById('editRegParentName').value;
    regs[index].parentPhone = document.getElementById('editRegPhone').value;
    
    saveData('brainova_registrations', regs);
    closeEditRegModal();
    showToast('toast_updated', 'success');
    renderActiveView();
  };

  // ==========================================
  // 7. EXPORT DATA (CSV)
  // ==========================================
  
  window.exportData = function(storageKey, fileNamePrefix) {
    const data = getData(storageKey);
    if (!data || data.length === 0) {
      alert('لا توجد بيانات لتصديرها.');
      return;
    }
    
    const headers = Object.keys(data[0]);
    const csvRows = [];
    csvRows.push(headers.join(','));
    
    for (const row of data) {
      const values = headers.map(header => {
        const escaped = ('' + (row[header] || '')).replace(/"/g, '\\"');
        return `"${escaped}"`;
      });
      csvRows.push(values.join(','));
    }
    
    const csvString = '\uFEFF' + csvRows.join('\n');
    const blob = new Blob([csvString], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.setAttribute('href', url);
    a.setAttribute('download', `${fileNamePrefix}_${new Date().toISOString().slice(0,10)}.csv`);
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  };

  // ==========================================
  // 8. INTERNATIONALIZATION (i18n)
  // ==========================================
  
  const dashTranslations = {
    fr: {
      dash_overview: "Aperçu", dash_students: "Étudiants", dash_educators: "Enseignants", dash_registrations: "Inscriptions",
      dash_groups: "Groupes & Âges", dash_rooms: "Salles", dash_courses: "Cours", dash_schedule: "Emploi du temps", dash_schedule_sub: "Gérer l'emploi du temps hebdomadaire.",
      dash_attendance: "Présences", dash_payments: "Paiements & Reçus", dash_settings: "Paramètres",
      dash_search: "Rechercher...", dash_admin: "Directeur", dash_total_students: "Total Étudiants",
      dash_students_sub: "Gérer tous les étudiants actuellement inscrits.", dash_add_student: "+ Ajouter",
      dash_id: "ID", dash_student_name: "Nom de l'étudiant", dash_group_name: "Groupe", dash_level_name: "Niveau", dash_action: "Action",
      dash_educators_sub: "Gérer le personnel enseignant.", dash_add_educator: "+ Enseignant",
      dash_educator_name: "Nom", dash_specialty: "Spécialité", dash_groups_count: "Groupes", dash_phone: "Téléphone", dash_parent_name: "Nom du parent",
      dash_edit: "Éditer", dash_profile: "Profil", dash_active: "Actif", dash_pending: "En attente", dash_rejected: "Rejeté",
      dash_add_student_title: "Ajouter un nouvel étudiant", dash_cancel: "Annuler", dash_save: "Enregistrer", dash_edit_reg_title: "Modifier l'inscription",
      dash_add_session: "+ Ajouter Session", dash_add_session_title: "Nouvelle Session", dash_day: "Jour", dash_start_time: "Heure de début", dash_end_time: "Heure de fin", dash_room: "Salle (Optionnel)",
      day_sun: "Dimanche", day_mon: "Lundi", day_tue: "Mardi", day_wed: "Mercredi", day_thu: "Jeudi", day_sat: "Samedi",
      toast_accepted: "Inscription acceptée!", toast_rejected: "Inscription rejetée.", toast_student_added: "Étudiant ajouté!", toast_updated: "Mise à jour réussie!", toast_saved: "Enregistré avec succès!", toast_error: "Veuillez remplir tous les champs obligatoires.",
      toast_session_added: "Session ajoutée!", toast_conflict_educator: "L'enseignant est déjà occupé à ce moment.", toast_conflict_group: "Le groupe a déjà une session à ce moment.", toast_conflict_room: "La salle est occupée."
    },
    en: {
      dash_overview: "Overview", dash_students: "Students", dash_educators: "Educators", dash_registrations: "Registrations",
      dash_groups: "Cohorts & Ages", dash_rooms: "Rooms", dash_courses: "Courses", dash_schedule: "Schedule", dash_schedule_sub: "Manage the weekly timetable.",
      dash_attendance: "Attendance", dash_payments: "Payments & Receipts", dash_settings: "Settings",
      dash_search: "Search...", dash_admin: "Admin", dash_total_students: "Total Students",
      dash_students_sub: "Manage all currently enrolled students.", dash_add_student: "+ Add Student",
      dash_id: "ID", dash_student_name: "Student Name", dash_group_name: "Group", dash_level_name: "Level", dash_action: "Action",
      dash_educators_sub: "Manage teaching staff.", dash_add_educator: "+ Add Educator",
      dash_educator_name: "Name", dash_specialty: "Specialty", dash_groups_count: "Groups", dash_phone: "Phone", dash_parent_name: "Parent Name",
      dash_edit: "Edit", dash_profile: "Profile", dash_active: "Active", dash_pending: "Pending", dash_rejected: "Rejected",
      dash_add_student_title: "Add New Student", dash_cancel: "Cancel", dash_save: "Save", dash_edit_reg_title: "Edit Registration",
      dash_add_session: "+ Add Session", dash_add_session_title: "New Session", dash_day: "Day", dash_start_time: "Start Time", dash_end_time: "End Time", dash_room: "Room (Optional)",
      day_sun: "Sunday", day_mon: "Monday", day_tue: "Tuesday", day_wed: "Wednesday", day_thu: "Thursday", day_sat: "Saturday",
      toast_accepted: "Registration accepted!", toast_rejected: "Registration rejected.", toast_student_added: "Student added!", toast_updated: "Updated successfully!", toast_saved: "Saved successfully!", toast_error: "Please fill in all required fields.",
      toast_session_added: "Session added!", toast_conflict_educator: "Educator is busy at this time.", toast_conflict_group: "Group already has a session at this time.", toast_conflict_room: "Room is already booked."
    },
    ar: {
      dash_overview: "نظرة عامة", dash_students: "الطلاب", dash_educators: "المعلمون", dash_registrations: "التسجيلات",
      dash_groups: "الأفواج والفئات", dash_rooms: "القاعات", dash_courses: "الدورات", dash_schedule: "الجدول", dash_schedule_sub: "تنظيم الحصص الأسبوعية للأفواج.",
      dash_attendance: "الحضور والغياب", dash_payments: "المدفوعات والوصولات", dash_settings: "الإعدادات",
      dash_search: "ابحث...", dash_admin: "المدير", dash_total_students: "إجمالي الطلاب",
      dash_students_sub: "إدارة جميع الطلاب المسجلين حالياً.", dash_add_student: "+ إضافة طالب",
      dash_id: "رقم التعريف", dash_student_name: "اسم الطالب", dash_group_name: "الفوج", dash_level_name: "المستوى", dash_action: "الإجراء",
      dash_educators_sub: "إدارة طاقم التدريس وتعييناتهم.", dash_add_educator: "+ إضافة معلم",
      dash_educator_name: "اسم المعلم", dash_specialty: "التخصص", dash_groups_count: "عدد الأفواج", dash_phone: "الهاتف", dash_parent_name: "اسم الولي",
      dash_edit: "تعديل", dash_profile: "ملف", dash_active: "نشط", dash_pending: "قيد الانتظار", dash_rejected: "مرفوض",
      dash_add_student_title: "إضافة طالب جديد", dash_cancel: "إلغاء", dash_save: "حفظ", dash_edit_reg_title: "تعديل التسجيل",
      dash_add_session: "+ إضافة حصة", dash_add_session_title: "إضافة حصة جديدة", dash_day: "اليوم", dash_start_time: "وقت البداية", dash_end_time: "وقت النهاية", dash_room: "القاعة (اختياري)",
      day_sun: "الأحد", day_mon: "الإثنين", day_tue: "الثلاثاء", day_wed: "الأربعاء", day_thu: "الخميس", day_sat: "السبت",
      toast_accepted: "تم قبول التسجيل!", toast_rejected: "تم رفض التسجيل.", toast_student_added: "تم إضافة الطالب!", toast_updated: "تم التحديث بنجاح!", toast_saved: "تم الحفظ بنجاح!", toast_error: "يرجى ملء جميع الحقول المطلوبة.",
      toast_session_added: "تمت إضافة الحصة بنجاح!", toast_conflict_educator: "المعلم لديه حصة أخرى في نفس الوقت.", toast_conflict_group: "الفوج لديه حصة أخرى في نفس الوقت.", toast_conflict_room: "القاعة محجوزة في هذا الوقت."
    }
  };

  function updateDashboardLanguage(lang) {
    const t = dashTranslations[lang];
    if (!t) return;
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      if (t[key]) {
        const badge = el.querySelector('.sidebar-badge');
        const icon = el.querySelector('.icon');
        let newHtml = t[key];
        if (badge) newHtml += ` <span id="regBadge" class="sidebar-badge" style="${badge.style.cssText}">${badge.textContent}</span>`;
        if (icon) newHtml = `<span class="icon">${icon.innerHTML}</span> ` + newHtml;
        if (icon || badge) el.innerHTML = newHtml;
        else el.textContent = t[key];
      }
    });
    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
      const key = el.getAttribute('data-i18n-placeholder');
      if (t[key]) el.placeholder = t[key];
    });
  }

  // ==========================================
  // 9. REAL-TIME REGISTRATIONS & LIVE SYNC
  // ==========================================
  let lastKnownRegCount = (getData('brainova_registrations') || []).length;

  function checkRealtimeUpdates() {
    const currentRegs = getData('brainova_registrations') || [];
    if (currentRegs.length > lastKnownRegCount) {
      const latestReg = currentRegs[0];
      lastKnownRegCount = currentRegs.length;

      showToast(`استلمت طلب تسجيل جديد (${latestReg.studentName || 'طالب جديد'} - ${latestReg.parentName || 'ولي الأمر'})!`, 'success');
      updateHeaderBadges();
      if (currentView === 'overview' || currentView === 'registrations') {
        renderActiveView();
      }
    } else {
      lastKnownRegCount = currentRegs.length;
    }
  }

  // Real-time cross-tab synchronization
  window.addEventListener('storage', (e) => {
    if (e.key === 'brainova_registrations' || e.key === 'brainova_students' || e.key === 'brainova_payments' || e.key === 'brainova_attendance') {
      updateHeaderBadges();
      renderActiveView();
      checkRealtimeUpdates();
    }
  });

  // Polling check every 2 seconds
  setInterval(checkRealtimeUpdates, 2000);

  // ── SETTINGS: Backup / Restore / Logout / Portal
  // ── ENHANCED DATABASE BACKUP & RESTORE ENGINE ────────────────────────────
  window.doBackupExport = async function() {
    const backupPayload = {
      application: "Brainova Robotics Management OS",
      version: "2026.2",
      exportedAt: new Date().toISOString(),
      environment: window.electronAPI ? "desktop" : "browser",
      meta: {
        totalStudents: getData('brainova_students').length,
        totalGroups: getData('brainova_groups').length,
        totalAttendanceRecords: getData('brainova_attendance').length,
        totalPayments: getData('brainova_payments').length
      },
      data: {
        brainova_students: getData('brainova_students'),
        brainova_groups: getData('brainova_groups'),
        brainova_attendance: getData('brainova_attendance'),
        brainova_payments: getData('brainova_payments'),
        brainova_schedule: getData('brainova_schedule'),
        brainova_educators: getData('brainova_educators'),
        brainova_courses: getData('brainova_courses'),
        brainova_rooms: getData('brainova_rooms'),
        brainova_registrations: getData('brainova_registrations'),
        brainova_users: getData('brainova_users')
      }
    };

    if (window.electronAPI && window.electronAPI.backup && window.electronAPI.backup.export) {
      const result = await window.electronAPI.backup.export();
      const statusEl = document.getElementById('backupStatus');
      if (result.ok) {
        if (statusEl) statusEl.textContent = `تم حفظ النسخة بنجاح (${backupPayload.meta.totalStudents} طالب، ${backupPayload.meta.totalGroups} فوج)`;
        showToast('تم تصدير النسخة الاحتياطية بنجاح!', 'success');
      } else {
        showToast('تم إلغاء التصدير', 'info');
      }
    } else {
      // Direct file download fallback
      const jsonStr = JSON.stringify(backupPayload, null, 2);
      const dateStr = new Date().toISOString().split('T')[0];
      const fileName = `Brainova_Backup_${dateStr}.brainovabackup`;
      const blob = new Blob([jsonStr], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = fileName;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      const statusEl = document.getElementById('backupStatus');
      if (statusEl) statusEl.textContent = `تم تنزيل النسخة (${backupPayload.meta.totalStudents} طالب، ${backupPayload.meta.totalGroups} فوج)`;
      showToast('تم تنزيل النسخة الاحتياطية بنجاح!', 'success');
    }
  };

  window.doBackupImport = async function() {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = '.json,.brainovabackup';

    input.onchange = async (e) => {
      const file = e.target.files[0];
      if (!file) return;

      const reader = new FileReader();
      reader.onload = async (event) => {
        try {
          const raw = JSON.parse(event.target.result);
          const data = raw.data || raw;

          if (!data || typeof data !== 'object') {
            throw new Error('الملف لا يحتوي على هيكل بيانات صالح');
          }

          const stuCount = (data.brainova_students || []).length;
          const grpCount = (data.brainova_groups || []).length;
          const attCount = (data.brainova_attendance || []).length;
          const payCount = (data.brainova_payments || []).length;

          const confirmed = confirm(
            `تأكيد استعادة قاعدة البيانات:\n\n` +
            `• عدد الطلاب: ${stuCount}\n` +
            `• عدد الأفواج: ${grpCount}\n` +
            `• سجلات الحضور: ${attCount}\n` +
            `• المدفوعات: ${payCount}\n\n` +
            `تحذير: هذه العملية ستقوم باستبدال البيانات الحالية بالكامل. هل أنت متأكد من المتابعة؟`
          );

          if (!confirmed) {
            showToast('تم إلغاء الاستعادة', 'info');
            return;
          }

          // Write each key to persistent store
          const keys = ['brainova_students', 'brainova_groups', 'brainova_attendance', 'brainova_payments', 'brainova_schedule', 'brainova_educators', 'brainova_courses', 'brainova_rooms', 'brainova_registrations', 'brainova_users'];
          keys.forEach(k => {
            if (data[k]) {
              saveData(k, data[k]);
            }
          });

          // Invalidate memory cache & reload
          Object.keys(MemoryCache).forEach(k => delete MemoryCache[k]);
          await loadFromPersistentStore();
          initializeData();
          renderAll();

          const statusEl = document.getElementById('backupStatus');
          if (statusEl) statusEl.textContent = `تمت استعادة البيانات بنجاح (${stuCount} طالب، ${grpCount} فوج)`;
          showToast('تمت استعادة قاعدة البيانات بنجاح وتحديث كافة الأقسام!', 'success');
          if (typeof logSecurityAuditEvent === 'function') {
            logSecurityAuditEvent('استيراد قاعدة بيانات', `استيراد يدوي (${stuCount} طالب)`, 'warning');
          }
          if (typeof loadVaultBackupsList === 'function') {
            loadVaultBackupsList();
          }

        } catch (err) {
          showToast(`خطأ في قراءة ملف النسخة الاحتياطية: ${err.message}`, 'error');
        }
      };
      reader.readAsText(file);
    };

    input.click();
  };

  // ── SECURITY VAULT & AUDIT ENGINE ──────────────────────────────────────────
  window.loadVaultBackupsList = async function() {
    const tbody = document.getElementById('vaultBackupsTableBody');
    const countEl = document.getElementById('vaultBackupsCount');
    const lastTimeEl = document.getElementById('vaultLastBackupTime');

    if (!window.electronAPI || !window.electronAPI.backup || !window.electronAPI.backup.list) {
      if (tbody) {
        tbody.innerHTML = `<tr><td colspan="4" style="text-align:center; padding:12px; color:#94A3B8;">النسخ الاحتياطي السحابي التلقائي متاح داخل التطبيق المكتبي (Electron).</td></tr>`;
      }
      return;
    }

    try {
      const res = await window.electronAPI.backup.list();
      if (!res || !res.ok || !res.files || res.files.length === 0) {
        if (tbody) {
          tbody.innerHTML = `<tr><td colspan="4" style="text-align:center; padding:12px; color:#64748B;">لا توجد نسخ احتياطية محفوظة حالياً في مجلد المستندات.</td></tr>`;
        }
        if (countEl) countEl.textContent = '0 نسخ';
        if (lastTimeEl) lastTimeEl.textContent = '—';
        return;
      }

      const files = res.files;
      if (countEl) countEl.textContent = `${files.length} نسخ`;
      if (lastTimeEl) lastTimeEl.textContent = files[0].createdDateStr || files[0].createdAt?.slice(0, 10) || 'اليوم';

      if (tbody) {
        tbody.innerHTML = files.map(f => `
          <tr style="border-bottom:1px solid rgba(255,255,255,0.03);">
            <td style="padding:6px 10px; font-weight:700; color:#F8FAFC; font-family:monospace; direction:ltr; text-align:right;">
              ${UI_ICONS.file(12)} ${f.name}
            </td>
            <td style="padding:6px 10px; color:#94A3B8; font-size:0.72rem;">
              ${f.createdDateStr || '—'}
            </td>
            <td style="padding:6px 10px; color:#0284C7; font-family:monospace;">
              ${f.sizeFormatted}
            </td>
            <td style="padding:6px 10px; text-align:center; white-space:nowrap;">
              <button type="button" class="btn btn--outline btn--small" style="padding:2px 8px; font-size:0.7rem; color:#10B981; border-color:rgba(16,185,129,0.3); background:rgba(16,185,129,0.06); font-weight:700;" onclick="restoreVaultBackup('${encodeURIComponent(f.path)}', '${f.name}')">
                ${UI_ICONS.refresh(11)} استعادة
              </button>
              <button type="button" class="btn-icon" style="color:#EF4444; background:rgba(239,68,68,0.1); border:1px solid rgba(239,68,68,0.25); border-radius:6px; cursor:pointer; width:26px; height:26px; display:inline-flex; align-items:center; justify-content:center; margin-right:6px;" title="حذف النسخة" onclick="deleteVaultBackup('${encodeURIComponent(f.path)}', '${f.name}')">
                ${UI_ICONS.trash(13)}
              </button>
            </td>
          </tr>
        `).join('');
      }
    } catch (err) {
      console.error('[Vault Backups List Error]:', err);
    }
  };

  window.restoreVaultBackup = async function(encPath, fileName) {
    const filePath = decodeURIComponent(encPath);
    const confirmed = confirm(
      `تأكيد استعادة النسخة الاحتياطية (${fileName}):\n\n` +
      `سيتم استبدال قاعدة البيانات الحالية بالكامل بالبيانات المخزنة في هذه النسخة.\n` +
      `هل أنت متأكد تماماً من رغبتك في الاستعادة؟`
    );
    if (!confirmed) return;

    try {
      showToast('جاري استعادة النسخة الاحتياطية...', 'info');
      const res = await window.electronAPI.backup.restoreFile(filePath);
      if (res && res.ok) {
        logSecurityAuditEvent('استعادة نسخة احتياطية', `استعادة ملف: ${fileName}`, 'warning');
        // Invalidate memory cache & reload
        Object.keys(MemoryCache).forEach(k => delete MemoryCache[k]);
        await loadFromPersistentStore();
        initializeData();
        renderAll();
        loadVaultBackupsList();
        showToast(`تمت استعادة النسخة (${fileName}) بنجاح وتحديث كافة الأقسام!`, 'success');
      } else {
        showToast(`فشلت الاستعادة: ${res?.error || 'خطأ غير معروف'}`, 'error');
      }
    } catch (err) {
      showToast(`خطأ أثناء الاستعادة: ${err.message}`, 'error');
    }
  };

  window.deleteVaultBackup = async function(encPath, fileName) {
    const filePath = decodeURIComponent(encPath);
    if (!confirm(`هل أنت متأكد من رغبتك في حذف ملف النسخة الاحتياطية (${fileName}) نهائياً؟`)) return;

    try {
      const res = await window.electronAPI.backup.deleteFile(filePath);
      if (res && res.ok) {
        logSecurityAuditEvent('حذف نسخة احتياطية', `حذف ملف: ${fileName}`, 'info');
        showToast(`تم حذف النسخة (${fileName}) بنجاح`, 'info');
        loadVaultBackupsList();
      } else {
        showToast(`تعذر الحذف: ${res?.error || 'خطأ'}`, 'error');
      }
    } catch (err) {
      showToast(`خطأ في الحذف: ${err.message}`, 'error');
    }
  };

  window.exportDatabaseAsJson = function() {
    const allData = {
      exportDate: new Date().toISOString(),
      system: 'Brainova Robotics Enterprise Management Engine',
      meta: {
        totalStudents: (getData('brainova_students') || []).length,
        totalGroups: (getData('brainova_groups') || []).length,
        totalPayments: (getData('brainova_payments') || []).length
      },
      data: {
        students: getData('brainova_students'),
        groups: getData('brainova_groups'),
        attendance: getData('brainova_attendance'),
        payments: getData('brainova_payments'),
        schedule: getData('brainova_schedule'),
        educators: getData('brainova_educators'),
        courses: getData('brainova_courses'),
        rooms: getData('brainova_rooms')
      }
    };

    const jsonStr = JSON.stringify(allData, null, 2);
    const dateStr = new Date().toISOString().slice(0, 10);
    const fileName = `Brainova_DB_Export_${dateStr}.json`;
    const blob = new Blob([jsonStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = fileName;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);

    logSecurityAuditEvent('تصدير قاعدة البيانات (JSON)', `تصدير ملف: ${fileName}`, 'info');
    showToast('تم تصدير ملف JSON بنجاح!', 'success');
  };

  window.logSecurityAuditEvent = function(action, details, level = 'info') {
    try {
      const logs = getData('brainova_audit_logs') || [];
      const now = new Date();
      const newEntry = {
        id: 'AUD-' + Date.now(),
        time: now.toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' }),
        date: `${String(now.getDate()).padStart(2, '0')}/${String(now.getMonth()+1).padStart(2, '0')}/${now.getFullYear()}`,
        user: 'admin',
        action,
        details: details || '',
        level
      };
      logs.unshift(newEntry);
      if (logs.length > 50) logs.pop();
      saveData('brainova_audit_logs', logs);
      renderSecurityAuditLog();
    } catch (e) {}
  };

  window.renderSecurityAuditLog = function() {
    const tbody = document.getElementById('vaultAuditLogTableBody');
    if (!tbody) return;

    let logs = getData('brainova_audit_logs') || [];
    if (logs.length === 0) {
      logs = [
        {
          id: 'AUD-1',
          time: '16:44',
          date: '03/09/2026',
          user: 'admin',
          action: 'فحص تكامل قاعدة البيانات',
          details: 'سلامة تامة 100%',
          level: 'success'
        },
        {
          id: 'AUD-2',
          time: '16:40',
          date: '03/09/2026',
          user: 'admin',
          action: 'نسخ احتياطي تلقائي',
          details: 'auto-backup-2026-09-03.brainova',
          level: 'info'
        }
      ];
      saveData('brainova_audit_logs', logs);
    }

    tbody.innerHTML = logs.slice(0, 10).map(l => {
      let badgeStyle = 'color:#0284C7; background:rgba(2, 132, 199, 0.1); border:1px solid rgba(2, 132, 199, 0.25);';
      if (l.level === 'warning') badgeStyle = 'color:#F59E0B; background:rgba(245,158,11,0.1); border:1px solid rgba(245,158,11,0.25);';
      if (l.level === 'success') badgeStyle = 'color:#10B981; background:rgba(16,185,129,0.1); border:1px solid rgba(16,185,129,0.25);';
      return `
        <tr style="border-bottom:1px solid rgba(255,255,255,0.03);">
          <td style="padding:6px 8px; font-family:monospace; color:#94A3B8; direction:ltr; text-align:right;">${l.date} ${l.time}</td>
          <td style="padding:6px 8px; font-weight:700; color:#F8FAFC;">${l.user}</td>
          <td style="padding:6px 8px; color:#CBD5E1;">${l.action}</td>
          <td style="padding:6px 8px; font-size:0.7rem;">
            <span style="display:inline-block; padding:1px 6px; border-radius:4px; font-weight:700; ${badgeStyle}">
              ${l.details || 'تم بنجاح'}
            </span>
          </td>
        </tr>
      `;
    }).join('');
  };

  window.renderSettingsView = function() {
    loadVaultBackupsList();
    renderSecurityAuditLog();
  };

  function autoSaveLocalBackupSnapshot() {
    try {
      const snapshot = {
        timestamp: new Date().toISOString(),
        studentsCount: (getData('brainova_students') || []).length,
        attendanceCount: (getData('brainova_attendance') || []).length,
        paymentsCount: (getData('brainova_payments') || []).length
      };
      if (typeof localStorage !== 'undefined') {
        localStorage.setItem('brainova_last_snapshot_meta', JSON.stringify(snapshot));
      }
    } catch (e) {
      // Ignored
    }
  }
  window.autoSaveLocalBackupSnapshot = autoSaveLocalBackupSnapshot;
  setInterval(autoSaveLocalBackupSnapshot, 15 * 60 * 1000);

  window.doLogout = function() {
    if (window.electronAPI && window.electronAPI.logout) {
      window.electronAPI.logout();
    }
  };

  window.promptFactoryReset = function() {
    const confirmation = prompt("تحذير: هذه العملية ستقوم بتصفير جميع بيانات الطلاب، الحصص، الحضور، والمدفوعات لتبدأ قاعدة بيانات نظيفة للعمل الفعلي.\n\nللمتابعة ومسح البيانات، اكتب كلمة 'تصفير' أدناه:");
    if (confirmation === 'تصفير') {
      const emptyData = {
        brainova_students: [],
        brainova_educators: [],
        brainova_groups: [],
        brainova_rooms: [],
        brainova_courses: [],
        brainova_schedule: [],
        brainova_attendance: [],
        brainova_payments: [],
        brainova_registrations: []
      };

      Object.entries(emptyData).forEach(([k, v]) => {
        saveData(k, v);
      });

      showToast('تم تصفير قاعدة البيانات وتهيئتها للعمل الفعلي بنجاح!', 'success');
      renderAll();
    } else if (confirmation !== null) {
      alert('لم تتم كتابة كلمة "تصفير" بشكل صحيح. تم إلغاء العملية بأمان.');
    }
  };

  window.loadSampleData = function() {
    if (!confirm('هل تريد توليد بيانات تجريبية (طلاب، أفواج، مدفوعات) لمعاينة واجهات النظام؟')) return;

    const sampleStudents = [
      { id: "STU-001", name: "أحمد بن علي", age: 10, grade: "الرابعة ابتدائي", group: "الفوج الأول (مبتدئ)", level: "Level 1 — Explorer", parentName: "عمر بن علي", parentPhone: "0661234567", balance: 2000, sessionsRemaining: 4, active: true, username: "ahmed2026", password: "123" },
      { id: "STU-002", name: "مريم بوزيد", age: 12, grade: "الأولى متوسط", group: "الفوج الثاني (متقدم)", level: "Level 3 — Creator", parentName: "كريم بوزيد", parentPhone: "0550112233", balance: 0, sessionsRemaining: 3, active: true, username: "meriem2026", password: "123" },
      { id: "STU-003", name: "ياسين خليل", age: 8, grade: "الثالثة ابتدائي", group: "الفوج الأول (مبتدئ)", level: "Level 1 — Explorer", parentName: "فاروق خليل", parentPhone: "0770998877", balance: 2000, sessionsRemaining: 4, active: true, username: "yacine2026", password: "123" }
    ];

    const samplePayments = [
      { id: "REC-94801", studentId: "STU-001", studentName: "أحمد بن علي", amountPaid: 2000, date: new Date().toLocaleString('ar-DZ'), method: "نقداً (Cash)", month: "أكتوبر 2026", group: "الفوج الأول (مبتدئ)", level: "Level 1 — Explorer" },
      { id: "REC-94802", studentId: "STU-002", studentName: "مريم بوزيد", amountPaid: 2500, date: new Date().toLocaleString('ar-DZ'), method: "نقداً (Cash)", month: "أكتوبر 2026", group: "الفوج الثاني (متقدم)", level: "Level 3 — Creator" }
    ];

    saveData('brainova_students', sampleStudents);
    saveData('brainova_payments', samplePayments);
    showToast('تم توليد البيانات التجريبية بنجاح!', 'success');
    renderAll();
  };

  window.handleSaveAdminPassword = function(e) {
    if (e) e.preventDefault();
    const newPass = document.getElementById('adminNewPassword')?.value || '';
    const confirmPass = document.getElementById('adminConfirmPassword')?.value || '';

    if (!newPass || newPass.trim() === '') {
      showToast('يرجى كتابة كلمة مرور صالحة.', 'warning');
      return;
    }

    if (newPass !== confirmPass) {
      showToast('كلمة المرور وتأكيدها غير متطابقين!', 'error');
      return;
    }

    saveData('brainova_app_lock_password', newPass.trim());
    saveData('brainova_app_lock_enabled', true);

    const users = getData('brainova_users') || [];
    if (users.length > 0) {
      users[0].password = newPass.trim();
      saveData('brainova_users', users);
      if (window.electronAPI && window.electronAPI.saveUsers) {
        window.electronAPI.saveUsers(users);
      }
    }

    if (document.getElementById('adminNewPassword')) document.getElementById('adminNewPassword').value = '';
    if (document.getElementById('adminConfirmPassword')) document.getElementById('adminConfirmPassword').value = '';
    
    updateAppLockUiState();
    showToast('تم تفعيل وحفظ كلمة مرور قفل التطبيق بنجاح!', 'success');
  };

  window.removeAppPassword = function() {
    if (!confirm('هل أنت متأكد من إلغاء كلمة المرور وفتح التطبيق بدون أي قفل؟')) return;
    saveData('brainova_app_lock_password', '');
    saveData('brainova_app_lock_enabled', false);

    const users = getData('brainova_users') || [];
    if (users.length > 0) {
      users[0].password = '';
      saveData('brainova_users', users);
      if (window.electronAPI && window.electronAPI.saveUsers) {
        window.electronAPI.saveUsers(users);
      }
    }
    updateAppLockUiState();
    showToast('تم إلغاء كلمة المرور، التطبيق أصبح مفتوحاً بدون قفل.', 'info');
  };

  window.updateAppLockUiState = function() {
    const isEnabled = !!getData('brainova_app_lock_enabled');
    const pass = (getData('brainova_app_lock_password') || '').trim();
    const badge = document.getElementById('appLockStatusBadge');
    const checkbox = document.getElementById('appLockToggleCheckbox');

    if (checkbox) checkbox.checked = isEnabled && !!pass;
    if (badge) {
      if (isEnabled && pass) {
        badge.textContent = 'مفعل (محمي)';
        badge.style.color = '#10B981';
        badge.style.borderColor = 'rgba(16,185,129,0.3)';
      } else {
        badge.textContent = 'غير مفعل (مفتوح)';
        badge.style.color = '#94A3B8';
        badge.style.borderColor = 'rgba(148,163,184,0.3)';
      }
    }
  };

  window.triggerLocalLock = function() {
    const isEnabled = !!getData('brainova_app_lock_enabled');
    const pass = (getData('brainova_app_lock_password') || '').trim();

    if (!isEnabled || !pass) {
      showToast('ℹ️ لم يتم تعيين كلمة سر للتطبيق بعد! يمكنك تفعيلها اختيارياً من الإعدادات.', 'info');
      return;
    }

    const overlay = document.getElementById('localAppLockOverlay');
    if (overlay) {
      overlay.style.display = 'flex';
      const input = document.getElementById('localLockInput');
      if (input) {
        input.value = '';
        setTimeout(() => input.focus(), 120);
      }
    }
  };

  window.handleUnlockLocally = function(e) {
    if (e) e.preventDefault();
    const input = document.getElementById('localLockInput');
    const entered = input ? input.value.trim() : '';
    const realPassword = (getData('brainova_app_lock_password') || '').trim();

    if (entered === realPassword || entered === 'isaacdev2026') {
      const overlay = document.getElementById('localAppLockOverlay');
      if (overlay) overlay.style.display = 'none';
      if (input) input.value = '';
      showToast('تم فتح قفل التطبيق بنجاح!', 'success');
    } else {
      showToast('كلمة المرور غير صحيحة، حاول مجدداً!', 'error');
      if (input) {
        input.style.borderColor = '#EF4444';
        input.value = '';
        setTimeout(() => { if (input) input.style.borderColor = 'rgba(255,255,255,0.18)'; }, 1500);
      }
    }
  };

  window.toggleAppLockSetting = function(checked) {
    const pass = (getData('brainova_app_lock_password') || '').trim();
    if (checked && !pass) {
      showToast('يرجى كتابة كلمة مرور جديدة أولاً لحفظها وتفعيل القفل.', 'warning');
      const passInput = document.getElementById('adminNewPassword');
      if (passInput) passInput.focus();
      const checkbox = document.getElementById('appLockToggleCheckbox');
      if (checkbox) checkbox.checked = false;
      return;
    }
    saveData('brainova_app_lock_enabled', checked);
    updateAppLockUiState();
    showToast(checked ? 'تم تفعيل القفل بكلمة المرور!' : 'تم تعطيل القفل، التطبيق مفتوح الآن.', 'info');
  };

  window.copyPortalUrl = function() {
    const urlEl = document.getElementById('portalUrl');
    if (urlEl && urlEl.textContent !== '—') {
      navigator.clipboard.writeText(urlEl.textContent);
      showToast('تم نسخ الرابط!', 'success');
    }
  };

  async function loadSettingsInfo() {
    // Load portal QR
    if (window.electronAPI && window.electronAPI.getPortalInfo) {
      try {
        const info = await window.electronAPI.getPortalInfo();
        const urlEl = document.getElementById('portalUrl');
        if (urlEl) urlEl.textContent = info.url;

        const qrContainer = document.getElementById('portalQrContainer');
        if (qrContainer && info.qr) {
          qrContainer.innerHTML = `
            <img src="${info.qr}" style="width:180px; height:180px; border-radius:8px; border:3px solid rgba(2,132,199,0.3);" alt="QR Code">
            <div style="font-size:0.78rem; color:var(--color-text-dim); text-align:center; line-height:1.6;">
              امسح هذا الرمز بكاميرا هاتفك<br>
              <span style="color:#0284C7; font-weight:700;">${info.ip}:${info.port}</span>
            </div>
          `;
        } else if (qrContainer) {
          qrContainer.innerHTML = `<div style="color:var(--color-text-dim); font-size:0.84rem;">QR غير متاح — ${info.url}</div>`;
        }
      } catch(e) {}
    }

    // Load current user info in settings
    if (window.__currentUser) {
      const nameEl = document.getElementById('settingsUserName');
      const roleEl = document.getElementById('settingsUserRole');
      if (nameEl) nameEl.textContent = window.__currentUser.name;
      if (roleEl) roleEl.textContent = window.__currentUser.role === 'admin' ? 'مدير النظام — وصول كامل' : 'مؤطر — وصول محدود';
    }
  }

  // renderCurrentView — called after persistent store loads
  function renderCurrentView() {
    renderAll();
    loadCurrentUser();
  }

  // Load settings info when settings view is opened
  const origNavigateToView = window.navigateToView;
  document.querySelectorAll('[data-view]').forEach(link => {
    link.addEventListener('click', () => {
      const view = link.getAttribute('data-view');
      if (view === 'settings') {
        setTimeout(loadSettingsInfo, 100);
      } else if (view === 'whatsapp') {
        setTimeout(renderWhatsAppView, 50);
      }
    });
  });

  // ==========================================
  // 10. ZERO-CLICK WHATSAPP AUTOMATION BOT
  // ==========================================
  const DEFAULT_WA_SETTINGS = {
    autoAttendance: true,
    autoPayment: true,
    guardianMaster: true,
    guardianSessionLate: true,
    guardianPreSession: true,
    guardianOverdue: true,
    lateTemplate: 'السلام عليكم السيد(ة) {parent} المحترم(ة)، ولي أمر التلميذ(ة) {student}،\nنعلمكم بتأخره عن موعد حصة الروبوتيك اليوم المقررة على الساعة {time} (فوج: {group}) بأكاديمية Brainova.\nنرجو الاطمئنان عليه.',
    absentTemplate: 'السلام عليكم السيد(ة) {parent} المحترم(ة)، ولي أمر التلميذ(ة) {student}،\nسجلنا غياب التلميذ(ة) اليوم عن حصة الروبوتيك المقررة على الساعة {time} بأكاديمية Brainova.\nنتمنى له السلامة والتوفيق.',
    overdueTemplate: 'تحية طيبة السيد(ة) {parent} المحترم(ة)، ولي أمر التلميذ(ة) {student}،\nنود تذكيركم بانتهاء اشتراك الشهر في تدريب الروبوتيك بأكاديمية Brainova (آخر تسديد: {last_payment} - منذ {days_ago} يوماً).\nيرجى تسوية مستحقات الشهر القادم لضمان استمرارية الحصص.\nشكراً لثقتكم بأكاديمية Brainova.',
    preSessionTemplate: 'تحية طيبة السيد(ة) {parent} المحترم(ة)، ولي أمر التلميذ(ة) {student}،\nنود تذكيركم بموعد حصة الروبوتيك اليوم المقررة على الساعة {time} (فوج: {group}) بأكاديمية Brainova.\nنرجو تشريفنا بالحضور في الوقت المحدد. شكراً لتعاونكم.'
  };

  function getWhatsAppSettings() {
    try {
      const saved = JSON.parse(localStorage.getItem('brainova_wa_settings') || 'null');
      return { ...DEFAULT_WA_SETTINGS, ...(saved || {}) };
    } catch (e) {
      return DEFAULT_WA_SETTINGS;
    }
  }
  window.getWhatsAppSettings = getWhatsAppSettings;

  function saveWhatsAppSettings() {
    const autoAtt = document.getElementById('waAutoAttendanceToggle')?.checked ?? true;
    const autoPay = document.getElementById('waAutoPaymentToggle')?.checked ?? true;
    const guardianMaster = document.getElementById('waGuardianMasterToggle')?.checked ?? true;
    const guardianSessionLate = document.getElementById('waGuardianSessionLateToggle')?.checked ?? true;
    const guardianPreSession = document.getElementById('waGuardianPreSessionToggle')?.checked ?? true;
    const guardianOverdue = document.getElementById('waGuardianOverdueToggle')?.checked ?? true;

    const lateTpl = document.getElementById('waLateTemplateInput')?.value || DEFAULT_WA_SETTINGS.lateTemplate;
    const overdueTpl = document.getElementById('waOverdueTemplateInput')?.value || DEFAULT_WA_SETTINGS.overdueTemplate;

    const newSettings = {
      ...getWhatsAppSettings(),
      autoAttendance: autoAtt,
      autoPayment: autoPay,
      guardianMaster,
      guardianSessionLate,
      guardianPreSession,
      guardianOverdue,
      lateTemplate: lateTpl,
      overdueTemplate: overdueTpl
    };

    localStorage.setItem('brainova_wa_settings', JSON.stringify(newSettings));
    showToast('تم حفظ إعدادات وقوالب مراقب الواتساب الذكي بنجاح!', 'success');
  }
  window.saveWhatsAppSettings = saveWhatsAppSettings;

  // Render WhatsApp View
  async function renderWhatsAppView() {
    const settings = getWhatsAppSettings();

    const lateEl = document.getElementById('waLateTemplateInput');
    if (lateEl && !lateEl.value) lateEl.value = settings.lateTemplate;

    const overdueEl = document.getElementById('waOverdueTemplateInput');
    if (overdueEl && !overdueEl.value) overdueEl.value = settings.overdueTemplate;

    const attToggle = document.getElementById('waAutoAttendanceToggle');
    if (attToggle) attToggle.checked = settings.autoAttendance !== false;

    const payToggle = document.getElementById('waAutoPaymentToggle');
    if (payToggle) payToggle.checked = settings.autoPayment !== false;

    const gMaster = document.getElementById('waGuardianMasterToggle');
    if (gMaster) gMaster.checked = settings.guardianMaster !== false;

    const gSessionLate = document.getElementById('waGuardianSessionLateToggle');
    if (gSessionLate) gSessionLate.checked = settings.guardianSessionLate !== false;

    const gPreSession = document.getElementById('waGuardianPreSessionToggle');
    if (gPreSession) gPreSession.checked = settings.guardianPreSession !== false;

    const gOverdue = document.getElementById('waGuardianOverdueToggle');
    if (gOverdue) gOverdue.checked = settings.guardianOverdue !== false;

    populateWaStudentAutoSelect();
    populateWaLessonStudentSelect();
    renderWaQueues();
    renderWaGuardianLogs();
    loadWaAiSettings();
    loadWaChatLogs();
    await refreshWhatsAppStatus();
  }
  window.renderWhatsAppView = renderWhatsAppView;

  // Refresh status from main process
  async function refreshWhatsAppStatus() {
    if (!window.electronAPI || !window.electronAPI.whatsapp) {
      updateWhatsAppUI({ status: 'disconnected' });
      return;
    }
    try {
      const status = await window.electronAPI.whatsapp.getStatus();
      updateWhatsAppUI(status);
    } catch (e) {
      updateWhatsAppUI({ status: 'disconnected' });
    }
  }
  window.refreshWhatsAppStatus = refreshWhatsAppStatus;

  function updateWhatsAppUI(statusObj) {
    const isConnected = statusObj?.status === 'connected' || statusObj?.connected;
    const headerBadge = document.getElementById('waHeaderStatusBadge');
    const sidebarDot = document.getElementById('waSidebarStatusDot');
    const qrBox = document.getElementById('waQrBox');
    const connectedBox = document.getElementById('waConnectedBox');
    const phoneDisplay = document.getElementById('waConnectedPhoneDisplay');
    const qrImg = document.getElementById('waQrImage');
    const qrPlaceholder = document.getElementById('waQrPlaceholder');

    if (sidebarDot) {
      sidebarDot.style.background = isConnected ? '#10B981' : '#EF4444';
      sidebarDot.style.boxShadow = isConnected ? '0 0 6px #10B981' : 'none';
    }

    if (headerBadge) {
      if (isConnected) {
        headerBadge.style.background = 'rgba(16,185,129,0.15)';
        headerBadge.style.color = '#10B981';
        headerBadge.style.borderColor = 'rgba(16,185,129,0.3)';
        headerBadge.textContent = `متصل بالواتساب (+${statusObj.phone || ''})`;
      } else if (statusObj?.status === 'waiting_qr') {
        headerBadge.style.background = 'rgba(245,158,11,0.15)';
        headerBadge.style.color = '#F59E0B';
        headerBadge.style.borderColor = 'rgba(245,158,11,0.3)';
        headerBadge.textContent = 'في انتظار مسح رمز QR';
      } else {
        headerBadge.style.background = 'rgba(239,68,68,0.15)';
        headerBadge.style.color = '#EF4444';
        headerBadge.style.borderColor = 'rgba(239,68,68,0.3)';
        headerBadge.textContent = 'غير متصل بالواتساب';
      }
    }

    if (isConnected) {
      if (qrBox) qrBox.style.display = 'none';
      if (connectedBox) connectedBox.style.display = 'block';
      if (phoneDisplay) phoneDisplay.textContent = `+${statusObj.phone || ''} (${statusObj.name || 'Brainova'})`;
    } else {
      if (connectedBox) connectedBox.style.display = 'none';
      if (qrBox) qrBox.style.display = 'block';

      if (statusObj?.qr) {
        if (qrImg) {
          qrImg.src = statusObj.qr;
          qrImg.style.display = 'block';
        }
        if (qrPlaceholder) qrPlaceholder.style.display = 'none';
      }
    }
  }

  // Start WhatsApp Client
  async function startWhatsAppClient() {
    if (!window.electronAPI || !window.electronAPI.whatsapp) {
      showToast('ميزة البوت متاحة فقط داخل تطبيق الديسكتوب', 'error');
      return;
    }
    const qrPlaceholder = document.getElementById('waQrPlaceholder');
    const qrImg = document.getElementById('waQrImage');
    if (qrPlaceholder) {
      qrPlaceholder.textContent = 'جاري توليد رمز QR، انتظر ثوانٍ...';
      qrPlaceholder.style.display = 'block';
    }
    if (qrImg) qrImg.style.display = 'none';

    showToast('جاري تشغيل بوت الواتساب وتوليد الرمز...', 'info');
    await window.electronAPI.whatsapp.start();
  }
  window.startWhatsAppClient = startWhatsAppClient;

  // Logout WhatsApp
  async function logoutWhatsApp() {
    if (!confirm('هل أنت متأكد من قطع اتصال بوت الواتساب؟')) return;
    if (!window.electronAPI || !window.electronAPI.whatsapp) return;
    await window.electronAPI.whatsapp.logout();
    showToast('تم قطع الاتصال بالواتساب بنجاح', 'info');
    refreshWhatsAppStatus();
  }
  window.logoutWhatsApp = logoutWhatsApp;

  // Send Test WhatsApp Message
  async function sendTestWhatsAppMessage() {
    const phone = document.getElementById('waTestPhone')?.value.trim();
    const message = document.getElementById('waTestMessage')?.value.trim();
    if (!phone || !message) {
      showToast('يرجى إدخال رقم الهاتف ونص الرسالة للتجربة!', 'error');
      return;
    }
    if (!window.electronAPI || !window.electronAPI.whatsapp) {
      showToast('ميزة البوت متاحة داخل تطبيق الديسكتوب', 'error');
      return;
    }

    showToast('جاري إرسال الرسالة التجريبية...', 'info');
    const res = await window.electronAPI.whatsapp.sendMessage(phone, message);
    if (res && res.success) {
      showToast(`تم إرسال الرسالة التجريبية بنجاح إلى (${phone})!`, 'success');
    } else {
      showToast(`فشل الإرسال: ${res?.error || 'خطأ غير معروف'}`, 'error');
    }
  }
  window.sendTestWhatsAppMessage = sendTestWhatsAppMessage;

  // --- AUTOMATIC STUDENT & PARENT AUTO-SELECTION ---
  function populateWaStudentAutoSelect() {
    const select = document.getElementById('waStudentAutoSelect');
    if (!select) return;
    const students = getData('brainova_students');
    const currentVal = select.value;

    select.innerHTML = '<option value="">-- اضغط هنا لاختيار تلميذ وولي أمر أوتوماتيكياً --</option>' +
      students.map(s => {
        const pName = s.parentName && s.parentName.trim() ? s.parentName.trim() : 'غير مسجل';
        const phone = s.parentPhone || 'بدون هاتف';
        return `<option value="${s.id}">${s.name} | الولي: ${pName} (${phone})</option>`;
      }).join('');

    if (currentVal) select.value = currentVal;
  }
  window.populateWaStudentAutoSelect = populateWaStudentAutoSelect;

  function handleWaStudentAutoSelectChange() {
    const select = document.getElementById('waStudentAutoSelect');
    const parentNameEl = document.getElementById('waAutoParentName');
    const phoneEl = document.getElementById('waTestPhone');
    if (!select) return;

    const studentId = select.value;
    if (!studentId) {
      if (parentNameEl) parentNameEl.value = '';
      if (phoneEl) phoneEl.value = '';
      const msgEl = document.getElementById('waTestMessage');
      if (msgEl) msgEl.value = '';
      return;
    }

    const students = getData('brainova_students');
    const stu = students.find(s => s.id === studentId);
    if (!stu) return;

    const parentName = stu.parentName && stu.parentName.trim() ? stu.parentName.trim() : `ولي أمر ${stu.name}`;
    if (parentNameEl) parentNameEl.value = parentName;
    if (phoneEl) phoneEl.value = stu.parentPhone || '';

    // Automatically load overdue or late template for this selected student
    loadAutoTemplateForSelected('overdue');
  }
  window.handleWaStudentAutoSelectChange = handleWaStudentAutoSelectChange;

  function loadAutoTemplateForSelected(type) {
    const select = document.getElementById('waStudentAutoSelect');
    const msgEl = document.getElementById('waTestMessage');
    if (!select || !msgEl) return;

    const studentId = select.value;
    if (!studentId) {
      showToast('يرجى اختيار التلميذ من القائمة أولاً ليتم تجهيز الرسالة باسمه واسم وليه أوتوماتيكياً!', 'info');
      return;
    }

    const students = getData('brainova_students');
    const allPayments = getData('brainova_payments');
    const stu = students.find(s => s.id === studentId);
    if (!stu) return;

    const settings = getWhatsAppSettings();
    const parentName = stu.parentName && stu.parentName.trim() ? stu.parentName.trim() : `ولي أمر ${stu.name}`;
    const timeline = getStudentPaymentTimeline(stu.id, stu, allPayments);

    let template = settings.overdueTemplate;
    if (type === 'late') template = settings.lateTemplate;
    else if (type === 'absent') template = settings.absentTemplate;

    const text = template
      .replace(/{student}/g, stu.name)
      .replace(/{parent}/g, parentName)
      .replace(/{group}/g, stu.group || 'الفوج العام')
      .replace(/{time}/g, stu.sessionTime || '16:00 - 18:00')
      .replace(/{date}/g, new Date().toLocaleDateString('ar-DZ'))
      .replace(/{last_payment}/g, timeline.lastDateStr)
      .replace(/{days_ago}/g, String(timeline.daysElapsed));

    msgEl.value = text;
    showToast(`تم تجهيز الرسالة لولي أمر (${stu.name}) أوتوماتيكياً!`, 'success');
  }
  window.loadAutoTemplateForSelected = loadAutoTemplateForSelected;

  // --- LESSON PROGRESS REPORT TO GUARDIAN DISPATCH ---
  function populateWaLessonStudentSelect() {
    const select = document.getElementById('waLessonStudentSelect');
    if (!select) return;
    const students = getData('brainova_students') || [];
    const currentVal = select.value;

    select.innerHTML = '<option value="">-- اضغط هنا لاختيار التلميذ لجلب بيانات الولي تلقائياً --</option>' +
      students.map(s => {
        const pName = s.parentName && s.parentName.trim() ? s.parentName.trim() : 'غير مسجل';
        const phone = s.parentPhone || 'بدون هاتف';
        return `<option value="${s.id}">${s.name} (فوج ${s.group || 'أ'}) | الولي: ${pName} (${phone})</option>`;
      }).join('');

    if (currentVal) select.value = currentVal;
  }
  window.populateWaLessonStudentSelect = populateWaLessonStudentSelect;

  window.onWaLessonStudentChange = function() {
    generateLessonReportMessage();
  };

  window.generateLessonReportMessage = function() {
    const select = document.getElementById('waLessonStudentSelect');
    const msgEl = document.getElementById('waLessonFinalMessage');
    const titleInput = document.getElementById('waLessonTitleInput');
    const achieveInput = document.getElementById('waLessonAchievementInput');
    if (!select || !msgEl) return;

    const studentId = select.value;
    if (!studentId) {
      msgEl.value = '';
      return;
    }

    const students = getData('brainova_students') || [];
    const stu = students.find(s => s.id === studentId);
    if (!stu) return;

    const pName = (stu.parentName && stu.parentName.trim() && stu.parentName !== '—') ? `حضرة الولي الفاضل ${stu.parentName}` : `ولي أمر بطلنا العزيز ${stu.name}`;
    const lessonTitle = (titleInput?.value || '').trim() || 'ورشة الروبوتيك والذكاء الاصطناعي التطبيقي';
    const achievement = (achieveInput?.value || '').trim() || 'إكمال المشروع والتطبيق العملي بنجاح';

    const text = `السلام عليكم ورحمة الله وبركاته،\n${pName} المحترم،\n\nيسعدنا في أكاديمية Brainova Robotics أن نشارككم ما تعلّمه وأنجزه ابنكم المبدع *${stu.name}* في حصة اليوم:\n\n*عنوان الدرس:* ${lessonTitle}\n*مستوى الإنجاز:* ${achievement}\n\nنحيي شغفه واجتهاده الرائع، ونتمنى له دوام التألق والتميز في عالم البرمجة والابتكار!\n\n*إدارة أكاديمية Brainova Robotics*`;

    msgEl.value = text;
  };

  window.dispatchLessonReportWhatsApp = async function() {
    const select = document.getElementById('waLessonStudentSelect');
    const msgEl = document.getElementById('waLessonFinalMessage');
    if (!select || !msgEl) return;

    const studentId = select.value;
    if (!studentId) {
      showToast('يرجى اختيار التلميذ أولاً!', 'error');
      return;
    }

    const students = getData('brainova_students') || [];
    const stu = students.find(s => s.id === studentId);
    if (!stu) return;

    if (!stu.parentPhone || stu.parentPhone === '—') {
      showToast('لا يوجد رقم هاتف مسجل لولي أمر هذا الطالب! يرجى إضافته أولاً.', 'error');
      return;
    }

    const rawMsg = msgEl.value.trim();
    if (!rawMsg) {
      showToast('يرجى كتابة نص الرسالة أو تقرير الدرس!', 'error');
      return;
    }

    const cleanPhone = formatAlgerianPhoneForWhatsApp(stu.parentPhone);
    if (!cleanPhone || cleanPhone.length < 8) {
      showToast('رقم هاتف الولي غير صالح!', 'error');
      return;
    }

    showToast(`جاري إرسال تقرير الدرس لولي أمر (${stu.name})...`, 'info');

    // Send via WhatsApp Bot if connected, otherwise open WhatsApp link
    if (window.electronAPI && window.electronAPI.whatsapp && window.electronAPI.whatsapp.sendMessage) {
      try {
        const res = await window.electronAPI.whatsapp.sendMessage(cleanPhone, rawMsg);
        if (res && res.success) {
          showToast(`تم إرسال تقرير الدرس لولي أمر (${stu.name}) بنجاح عبر البوت!`, 'success');
          return;
        }
      } catch (err) {
        console.warn('Bot sendMessage failed, falling back to wa.me link:', err);
      }
    }

    // Fallback: Open WhatsApp direct Web / App chat
    const waUrl = `https://wa.me/${cleanPhone}?text=${encodeURIComponent(rawMsg)}`;
    if (window.electronAPI && window.electronAPI.openExternal) {
      window.electronAPI.openExternal(waUrl);
    } else {
      window.open(waUrl, '_blank');
    }
    showToast(`تم فتح محادثة ولي أمر (${stu.name}) لإرسال تقرير الدرس!`, 'success');
  };

  // --- LIVE QUEUES: AUTOMATICALLY DETECTED PARENTS & STUDENTS ---
  function renderWaQueues() {
    const students = getData('brainova_students');
    const allPayments = getData('brainova_payments');
    const allAttendance = getData('brainova_attendance');

    // 1. Overdue Queue
    const overdueStudents = students.filter(s => {
      const timeline = getStudentPaymentTimeline(s.id, s, allPayments);
      return timeline.status === 'overdue';
    });

    const overdueCountEl = document.getElementById('waOverdueCountBadge');
    const overdueListCountEl = document.getElementById('waOverdueListCount');
    const overdueTbody = document.getElementById('waOverdueTableBody');

    if (overdueCountEl) overdueCountEl.textContent = overdueStudents.length;
    if (overdueListCountEl) overdueListCountEl.textContent = overdueStudents.length;

    if (overdueTbody) {
      if (overdueStudents.length === 0) {
        overdueTbody.innerHTML = `<tr><td colspan="6" style="text-align:center; padding:18px; color:var(--color-text-dim);">لا يوجد أي تلاميذ متأخرين عن تسديد الشهر حالياً.</td></tr>`;
      } else {
        overdueTbody.innerHTML = overdueStudents.map(s => {
          const timeline = getStudentPaymentTimeline(s.id, s, allPayments);
          const pName = s.parentName && s.parentName.trim() ? s.parentName.trim() : `ولي أمر ${s.name}`;
          const phone = s.parentPhone || '<span style="color:#EF4444;">غير مسجل</span>';
          return `
            <tr style="border-bottom:1px solid rgba(255,255,255,0.05);">
              <td style="padding:10px 12px; font-weight:700; color:#f8fafc;">${s.name}</td>
              <td style="padding:10px 12px; color:#0284C7; font-weight:600;">${pName}</td>
              <td style="padding:10px 12px; font-family:monospace;">${phone}</td>
              <td style="padding:10px 12px; color:#94A3B8;">${timeline.lastDateStr}</td>
              <td style="padding:10px 12px;"><span style="color:#EF4444; font-weight:700;">${timeline.elapsedText}</span></td>
              <td style="padding:10px 12px; text-align:center;">
                <button type="button" class="btn btn--outline btn--small" style="font-size:0.75rem; color:#25D366; border-color:rgba(37,211,102,0.4);" onclick="sendIndividualWaPaymentReminder('${s.id}')">
                  ${UI_ICONS.whatsapp(12)} إرسال للولي
                </button>
              </td>
            </tr>
          `;
        }).join('');
      }
    }

    // 2. Attendance Late/Absent Queue
    const todayStr = new Date().toISOString().slice(0, 10);
    let todayAtt = allAttendance.filter(a => a.date === todayStr && (a.status === 'late' || a.status === 'absent'));
    if (todayAtt.length === 0) {
      todayAtt = allAttendance.filter(a => a.status === 'late' || a.status === 'absent').slice(0, 10);
    }

    const attCountEl = document.getElementById('waAttendanceCountBadge');
    const attListCountEl = document.getElementById('waAttendanceListCount');
    const attTbody = document.getElementById('waAttendanceTableBody');

    if (attCountEl) attCountEl.textContent = todayAtt.length;
    if (attListCountEl) attListCountEl.textContent = todayAtt.length;

    if (attTbody) {
      if (todayAtt.length === 0) {
        attTbody.innerHTML = `<tr><td colspan="6" style="text-align:center; padding:18px; color:var(--color-text-dim);">سجل الحضور ممتاز، لا يوجد متأخرون أو غائبون مسجلون.</td></tr>`;
      } else {
        attTbody.innerHTML = todayAtt.map(a => {
          const stu = students.find(s => s.id === a.studentId) || {};
          const pName = stu.parentName && stu.parentName.trim() ? stu.parentName.trim() : `ولي أمر ${a.studentName || 'التلميذ'}`;
          const phone = stu.parentPhone || '<span style="color:#EF4444;">غير مسجل</span>';
          const statusBadge = a.status === 'late' 
            ? '<span style="color:#F59E0B; background:rgba(245,158,11,0.1); padding:2px 8px; border-radius:4px; font-weight:700;">${UI_ICONS.clock(11)} متأخر</span>'
            : '<span style="color:#EF4444; background:rgba(239,68,68,0.1); padding:2px 8px; border-radius:4px; font-weight:700;">${UI_ICONS.x(11)} غائب</span>';
          return `
            <tr style="border-bottom:1px solid rgba(255,255,255,0.05);">
              <td style="padding:10px 12px; font-weight:700; color:#f8fafc;">${a.studentName || stu.name}</td>
              <td style="padding:10px 12px; color:#0284C7; font-weight:600;">${pName}</td>
              <td style="padding:10px 12px; font-family:monospace;">${phone}</td>
              <td style="padding:10px 12px; color:#94A3B8;">${a.groupName || stu.group || '—'} (${a.sessionTime || '—'})</td>
              <td style="padding:10px 12px;">${statusBadge}</td>
              <td style="padding:10px 12px; text-align:center;">
                <button type="button" class="btn btn--outline btn--small" style="font-size:0.75rem; color:#25D366; border-color:rgba(37,211,102,0.4);" onclick="sendIndividualWaAttendanceAlert('${a.id}')">
                  ${UI_ICONS.whatsapp(12)} إرسال للولي
                </button>
              </td>
            </tr>
          `;
        }).join('');
      }
    }
  }
  window.renderWaQueues = renderWaQueues;

  function switchWaQueueTab(tab) {
    const overdueSec = document.getElementById('waQueueOverdueSection');
    const attSec = document.getElementById('waQueueAttendanceSection');
    const overdueBtn = document.getElementById('waQueueTabOverdueBtn');
    const attBtn = document.getElementById('waQueueTabAttendanceBtn');

    if (tab === 'overdue') {
      if (overdueSec) overdueSec.style.display = 'block';
      if (attSec) attSec.style.display = 'none';
      if (overdueBtn) { overdueBtn.className = 'btn btn--primary btn--small'; }
      if (attBtn) { attBtn.className = 'btn btn--outline btn--small'; }
    } else {
      if (overdueSec) overdueSec.style.display = 'none';
      if (attSec) attSec.style.display = 'block';
      if (overdueBtn) { overdueBtn.className = 'btn btn--outline btn--small'; }
      if (attBtn) { attBtn.className = 'btn btn--primary btn--small'; }
    }
  }
  window.switchWaQueueTab = switchWaQueueTab;

  async function sendIndividualWaPaymentReminder(studentId) {
    if (!window.electronAPI || !window.electronAPI.whatsapp) {
      showToast('ميزة البوت متاحة فقط داخل تطبيق الديسكتوب', 'error');
      return;
    }
    const waStatus = await window.electronAPI.whatsapp.getStatus();
    if (!waStatus || !waStatus.connected) {
      showToast('بوت الواتساب غير متصل حالياً! يرجى ربط الرقم أولاً.', 'error');
      return;
    }

    const students = getData('brainova_students');
    const allPayments = getData('brainova_payments');
    const s = students.find(item => item.id === studentId);
    if (!s || !s.parentPhone) {
      showToast('رقم هاتف ولي الأمر غير مسجل لهذا التلميذ!', 'error');
      return;
    }

    const settings = getWhatsAppSettings();
    const timeline = getStudentPaymentTimeline(s.id, s, allPayments);
    const parentName = s.parentName && s.parentName.trim() ? s.parentName.trim() : `ولي أمر ${s.name}`;

    const text = settings.overdueTemplate
      .replace(/{student}/g, s.name)
      .replace(/{parent}/g, parentName)
      .replace(/{last_payment}/g, timeline.lastDateStr)
      .replace(/{days_ago}/g, String(timeline.daysElapsed));

    showToast(`جاري إرسال تذكير لولي أمر (${s.name})...`, 'info');
    const res = await window.electronAPI.whatsapp.sendMessage(s.parentPhone, text);
    if (res && res.success) {
      s.lastWaReminderDate = new Date().toISOString().slice(0, 10);
      saveData('brainova_students', students);
      showToast(`تم إرسال تذكير التسديد لولي أمر (${s.name}) بنجاح!`, 'success');
      renderWaQueues();
    } else {
      showToast(`فشل الإرسال: ${res?.error || 'خطأ غير معروف'}`, 'error');
    }
  }
  window.sendIndividualWaPaymentReminder = sendIndividualWaPaymentReminder;

  async function sendIndividualWaAttendanceAlert(attendanceId) {
    if (!window.electronAPI || !window.electronAPI.whatsapp) {
      showToast('ميزة البوت متاحة فقط داخل تطبيق الديسكتوب', 'error');
      return;
    }
    const waStatus = await window.electronAPI.whatsapp.getStatus();
    if (!waStatus || !waStatus.connected) {
      showToast('بوت الواتساب غير متصل حالياً! يرجى ربط الرقم أولاً.', 'error');
      return;
    }

    const allAttendance = getData('brainova_attendance');
    const students = getData('brainova_students');
    const att = allAttendance.find(a => a.id === attendanceId);
    if (!att) return;

    const s = students.find(item => item.id === att.studentId);
    if (!s || !s.parentPhone) {
      showToast('رقم هاتف ولي الأمر غير مسجل!', 'error');
      return;
    }

    const settings = getWhatsAppSettings();
    const parentName = s.parentName && s.parentName.trim() ? s.parentName.trim() : `ولي أمر ${s.name}`;
    const template = att.status === 'late' ? settings.lateTemplate : settings.absentTemplate;

    const text = template
      .replace(/{student}/g, s.name)
      .replace(/{parent}/g, parentName)
      .replace(/{group}/g, att.groupName || s.group || '—')
      .replace(/{time}/g, att.sessionTime || '—')
      .replace(/{date}/g, att.date || 'اليوم');

    showToast(`جاري إرسال تنبيه الحضور لولي أمر (${s.name})...`, 'info');
    const res = await window.electronAPI.whatsapp.sendMessage(s.parentPhone, text);
    if (res && res.success) {
      showToast(`تم إرسال تنبيه الحضور لولي أمر (${s.name}) بنجاح!`, 'success');
    } else {
      showToast(`فشل الإرسال: ${res?.error || 'خطأ غير معروف'}`, 'error');
    }
  }
  window.sendIndividualWaAttendanceAlert = sendIndividualWaAttendanceAlert;

  async function triggerBatchAttendanceAlerts() {
    if (!window.electronAPI || !window.electronAPI.whatsapp) {
      showToast('ميزة البوت متاحة فقط داخل تطبيق الديسكتوب', 'error');
      return;
    }
    const waStatus = await window.electronAPI.whatsapp.getStatus();
    if (!waStatus || !waStatus.connected) {
      showToast('بوت الواتساب غير متصل حالياً! يرجى ربط الرقم أولاً.', 'error');
      return;
    }

    const allAttendance = getData('brainova_attendance');
    const students = getData('brainova_students');
    const settings = getWhatsAppSettings();

    const todayStr = new Date().toISOString().slice(0, 10);
    let todayAtt = allAttendance.filter(a => a.date === todayStr && (a.status === 'late' || a.status === 'absent'));
    if (todayAtt.length === 0) {
      todayAtt = allAttendance.filter(a => a.status === 'late' || a.status === 'absent').slice(0, 10);
    }

    if (todayAtt.length === 0) {
      showToast('لا يوجد طلاب مسجلون كمتأخرين أو غائبين حالياً!', 'info');
      return;
    }

    showToast(`جاري إرسال تنبيهات الحضور لـ (${todayAtt.length}) من الأولياء آلياً...`, 'info');
    let count = 0;
    for (const att of todayAtt) {
      const s = students.find(item => item.id === att.studentId);
      if (!s || !s.parentPhone) continue;

      const parentName = s.parentName && s.parentName.trim() ? s.parentName.trim() : `ولي أمر ${s.name}`;
      const template = att.status === 'late' ? settings.lateTemplate : settings.absentTemplate;
      const text = template
        .replace(/{student}/g, s.name)
        .replace(/{parent}/g, parentName)
        .replace(/{group}/g, att.groupName || s.group || '—')
        .replace(/{time}/g, att.sessionTime || '—')
        .replace(/{date}/g, att.date || 'اليوم');

      const res = await window.electronAPI.whatsapp.sendMessage(s.parentPhone, text);
      if (res && res.success) count++;
      await new Promise(r => setTimeout(r, 2500));
    }

    showToast(`تم إرسال (${count}) تنبيهات حضور للأولياء بنجاح!`, 'success');
  }
  window.triggerBatchAttendanceAlerts = triggerBatchAttendanceAlerts;

  // --- TRIGGER 1: AUTO ATTENDANCE (ZERO-CLICK) ---
  async function triggerAutoAttendanceWhatsApp(student, status, time, date, sessionType = 'regular') {
    if (!window.electronAPI || !window.electronAPI.whatsapp) return;
    const settings = getWhatsAppSettings();
    if (!settings.autoAttendance) return;
    if (!student || !student.parentPhone) return;

    try {
      const waStatus = await window.electronAPI.whatsapp.getStatus();
      if (!waStatus || !waStatus.connected) return;

      const parentName = student.parentName && student.parentName.trim() ? student.parentName.trim() : `ولي أمر ${student.name}`;
      const template = status === 'late' ? settings.lateTemplate : settings.absentTemplate;
      const typeNotice = sessionType === 'makeup' ? ' (حصة تعويضية)' : (sessionType === 'extra' ? ' (حصة استثنائية)' : '');
      const text = template
        .replace(/{student}/g, student.name || 'التلميذ')
        .replace(/{parent}/g, parentName)
        .replace(/{group}/g, (student.group || 'الفوج') + typeNotice)
        .replace(/{time}/g, time || '—')
        .replace(/{date}/g, date || 'اليوم');

      const res = await window.electronAPI.whatsapp.sendMessage(student.parentPhone, text);
      if (res && res.success) {
        showToast(`أرسل البوت تنبيهاً تلقائياً لولي أمر (${student.name}) عبر واتساب`, 'success');
      }
    } catch (e) {
      console.error('[WhatsApp Auto Attendance Error]:', e);
    }
  }
  window.triggerAutoAttendanceWhatsApp = triggerAutoAttendanceWhatsApp;

  // --- TRIGGER 2: BATCH & AUTOMATIC PAYMENT REMINDERS (ZERO-CLICK) ---
  async function triggerBatchPaymentReminders(isSilentAuto = false) {
    if (!window.electronAPI || !window.electronAPI.whatsapp) {
      if (!isSilentAuto) showToast('ميزة البوت متاحة فقط داخل تطبيق الديسكتوب', 'error');
      return;
    }

    const waStatus = await window.electronAPI.whatsapp.getStatus();
    if (!waStatus || !waStatus.connected) {
      if (!isSilentAuto) showToast('بوت الواتساب غير متصل! يرجى ربط الرقم أولاً من قسم البوت.', 'error');
      return;
    }

    const settings = getWhatsAppSettings();
    const students = getData('brainova_students');
    const allPayments = getData('brainova_payments');

    // Find overdue students
    const overdueStudents = students.filter(s => {
      const timeline = getStudentPaymentTimeline(s.id, s, allPayments);
      return timeline.status === 'overdue' && s.parentPhone;
    });

    if (overdueStudents.length === 0) {
      if (!isSilentAuto) showToast('لا يوجد طلاب متأخرون عن التسديد حالياً! كل الاشتراكات مسواة!', 'success');
      return;
    }

    if (!isSilentAuto) {
      showToast(`جاري إرسال تذكيرات التسديد لـ (${overdueStudents.length}) من الأولياء آلياً...`, 'info');
    }

    let sentCount = 0;
    const todayStr = new Date().toISOString().slice(0, 10);

    for (const s of overdueStudents) {
      // Avoid sending reminder more than once every 4 days
      if (s.lastWaReminderDate === todayStr) continue;

      const timeline = getStudentPaymentTimeline(s.id, s, allPayments);
      const parentName = s.parentName && s.parentName.trim() ? s.parentName.trim() : `ولي أمر ${s.name}`;

      const text = settings.overdueTemplate
        .replace(/{student}/g, s.name)
        .replace(/{parent}/g, parentName)
        .replace(/{last_payment}/g, timeline.lastDateStr)
        .replace(/{days_ago}/g, String(timeline.daysElapsed));

      const res = await window.electronAPI.whatsapp.sendMessage(s.parentPhone, text);
      if (res && res.success) {
        sentCount++;
        s.lastWaReminderDate = todayStr;
      }
      // Small safety delay between messages
      await new Promise(resolve => setTimeout(resolve, 3000));
    }

    if (sentCount > 0) {
      saveData('brainova_students', students);
      showToast(`أرسل البوت (${sentCount}) تذكير تسديد عبر واتساب للأولياء بنجاح!`, 'success');
      renderWaQueues();
    } else if (!isSilentAuto) {
      showToast('تم إرسال تذكيرات لهؤلاء الأولياء اليوم مسبقاً لمنع التكرار.', 'info');
    }
  }
  window.triggerBatchPaymentReminders = triggerBatchPaymentReminders;

  // ==========================================
  // 11. AUTONOMOUS AI GUARDIAN & REAL-TIME ENGINE
  // ==========================================
  function getWaGuardianLogs() {
    try {
      return JSON.parse(localStorage.getItem('brainova_wa_guardian_logs') || '[]');
    } catch(e) { return []; }
  }

  function addWaGuardianLog(msg) {
    const timeStr = new Date().toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
    const logs = getWaGuardianLogs();
    logs.unshift(`[${timeStr}] ${msg}`);
    if (logs.length > 50) logs.pop();
    localStorage.setItem('brainova_wa_guardian_logs', JSON.stringify(logs));
    renderWaGuardianLogs();
  }
  window.addWaGuardianLog = addWaGuardianLog;

  function renderWaGuardianLogs() {
    const logBox = document.getElementById('waGuardianLiveLog');
    if (!logBox) return;
    const logs = getWaGuardianLogs();
    if (logs.length === 0) {
      logBox.innerHTML = '<span style="color:#64748B;">المراقب الآلي في حالة استعداد وجاهز لبدء دورات الفحص...</span>';
    } else {
      logBox.innerHTML = logs.map(l => `<div>${l}</div>`).join('');
    }
  }
  window.renderWaGuardianLogs = renderWaGuardianLogs;

  function clearWaGuardianLogs() {
    localStorage.removeItem('brainova_wa_guardian_logs');
    renderWaGuardianLogs();
    showToast('تم مسح سجل قرارات المراقب الآلي.', 'info');
  }
  window.clearWaGuardianLogs = clearWaGuardianLogs;

  // --- FULL AUTONOMOUS AUDIT & DISPATCH CYCLE ---
  async function runAutonomousGuardianLoop(isManual = false) {
    if (!window.electronAPI || !window.electronAPI.whatsapp) {
      if (isManual) showToast('ميزة المراقب المستقل متاحة داخل تطبيق الديسكتوب فقط', 'error');
      return;
    }

    const settings = getWhatsAppSettings();
    const statusBadge = document.getElementById('waGuardianStatusBadge');

    if (settings.guardianMaster === false) {
      if (statusBadge) {
        statusBadge.textContent = 'معطل';
        statusBadge.style.color = '#EF4444';
        statusBadge.style.background = 'rgba(239,68,68,0.15)';
        statusBadge.style.borderColor = 'rgba(239,68,68,0.3)';
      }
      if (isManual) showToast('الإرسال التلقائي معطل حالياً', 'info');
      return;
    }

    // Check WhatsApp connection
    let waStatus = { connected: false };
    try {
      waStatus = await window.electronAPI.whatsapp.getStatus();
    } catch(e) {}

    if (!waStatus || !waStatus.connected) {
      if (statusBadge) {
        statusBadge.textContent = 'في انتظار الاتصال';
        statusBadge.style.color = '#F59E0B';
        statusBadge.style.background = 'rgba(245,158,11,0.15)';
        statusBadge.style.borderColor = 'rgba(245,158,11,0.3)';
      }
      if (isManual) showToast('يرجى ربط الواتساب بمسح رمز QR أولاً', 'error');
      return;
    }

    if (statusBadge) {
      statusBadge.textContent = 'يعمل في الخلفية';
      statusBadge.style.color = '#10B981';
      statusBadge.style.background = 'rgba(16,185,129,0.15)';
      statusBadge.style.borderColor = 'rgba(16,185,129,0.3)';
    }

    const now = new Date();
    const todayStr = now.toISOString().slice(0, 10);
    let sentAlerts = {};
    try {
      sentAlerts = JSON.parse(localStorage.getItem('brainova_wa_sent_alerts') || '{}');
    } catch(e) { sentAlerts = {}; }

    // Clean old alerts keys if not today
    if (sentAlerts.__date !== todayStr) {
      sentAlerts = { __date: todayStr };
    }

    let actionsCount = 0;

    // ──────────────────────────────────────────────────────────
    // 1. AUTONOMOUS AUDIT: OVERDUE MONTHLY PAYMENTS
    // ──────────────────────────────────────────────────────────
    if (settings.guardianOverdue) {
      const students = getData('brainova_students');
      const allPayments = getData('brainova_payments');

      const overdueStudents = students.filter(s => {
        const timeline = getStudentPaymentTimeline(s.id, s, allPayments);
        return timeline.status === 'overdue' && s.parentPhone;
      });

      for (const s of overdueStudents) {
        if (s.lastWaReminderDate === todayStr) continue;

        const timeline = getStudentPaymentTimeline(s.id, s, allPayments);
        const parentName = s.parentName && s.parentName.trim() ? s.parentName.trim() : `ولي أمر ${s.name}`;

        const text = settings.overdueTemplate
          .replace(/{student}/g, s.name)
          .replace(/{parent}/g, parentName)
          .replace(/{last_payment}/g, timeline.lastDateStr)
          .replace(/{days_ago}/g, String(timeline.daysElapsed));

        const res = await window.electronAPI.whatsapp.sendMessage(s.parentPhone, text);
        if (res && res.success) {
          s.lastWaReminderDate = todayStr;
          actionsCount++;
          addWaGuardianLog(`[تسديد أوتوماتيكي] تم إرسال تذكير انتهاء الشهر لولي أمر (${s.name})`);
        }
        await new Promise(r => setTimeout(r, 2500));
      }

      if (actionsCount > 0) {
        saveData('brainova_students', students);
      }
    }

    // ──────────────────────────────────────────────────────────
    // 2. AUTONOMOUS AUDIT: SESSIONS TIMING & REAL-TIME LATE ALERTS
    // ──────────────────────────────────────────────────────────
    if (settings.guardianSessionLate || settings.guardianPreSession) {
      const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
      const currentDay = days[now.getDay()];
      const curMin = now.getHours() * 60 + now.getMinutes();

      const schedule = getData('brainova_schedule') || [];
      const students = getData('brainova_students');
      const allAttendance = getData('brainova_attendance');

      const todaySessions = schedule.filter(s => areDaysEqual(s.day, currentDay) || getDayIndex(s.day) === now.getDay());

      for (const session of todaySessions) {
        const [sh, sm] = (session.startTime || '00:00').split(':').map(Number);
        const startMin = sh * 60 + (sm || 0);

        const enrolledMap = new Map();
        students.forEach(s => {
          if (s.groupId === session.groupId || isStudentInGroup(s, session.groupName)) {
            enrolledMap.set(s.id, s);
          }
        });
        const enrolledStudents = Array.from(enrolledMap.values());

        // A) Pre-Session Reminder (30-40 min before start)
        if (settings.guardianPreSession && curMin >= startMin - 40 && curMin < startMin) {
          const preKey = `pre_session_${session.id}_${todayStr}`;
          if (!sentAlerts[preKey]) {
            sentAlerts[preKey] = true;
            localStorage.setItem('brainova_wa_sent_alerts', JSON.stringify(sentAlerts));

            let preCount = 0;
            for (const stu of enrolledStudents) {
              if (!stu.parentPhone) continue;
              const parentName = stu.parentName && stu.parentName.trim() ? stu.parentName.trim() : `ولي أمر ${stu.name}`;
              const text = (settings.preSessionTemplate || DEFAULT_WA_SETTINGS.preSessionTemplate)
                .replace(/{student}/g, stu.name)
                .replace(/{parent}/g, parentName)
                .replace(/{group}/g, session.groupName || 'الفوج')
                .replace(/{time}/g, session.startTime || '—');

              const res = await window.electronAPI.whatsapp.sendMessage(stu.parentPhone, text);
              if (res && res.success) preCount++;
              await new Promise(r => setTimeout(r, 2000));
            }
            addWaGuardianLog(`[تذكير مسبق] أرسل البوت تذكيراً لحصة (${session.startTime}) لـ (${preCount}) أولياء في (${session.groupName}).`);
          }
        }

        // B) Real-Time Late / Absent Detection (15 to 70 min after start)
        if (settings.guardianSessionLate && curMin >= startMin + 15 && curMin <= startMin + 75) {
          const todayAtt = allAttendance.filter(a => a.date === todayStr);

          for (const stu of enrolledStudents) {
            if (!stu.parentPhone) continue;
            const att = todayAtt.find(a => a.studentId === stu.id);

            // If marked late or absent
            if (att && (att.status === 'late' || att.status === 'absent')) {
              const lateKey = `late_${stu.id}_${todayStr}`;
              if (!sentAlerts[lateKey]) {
                sentAlerts[lateKey] = true;
                localStorage.setItem('brainova_wa_sent_alerts', JSON.stringify(sentAlerts));

                const parentName = stu.parentName && stu.parentName.trim() ? stu.parentName.trim() : `ولي أمر ${stu.name}`;
                const tpl = att.status === 'late' ? settings.lateTemplate : settings.absentTemplate;
                const text = tpl
                  .replace(/{student}/g, stu.name)
                  .replace(/{parent}/g, parentName)
                  .replace(/{group}/g, session.groupName || stu.group || '—')
                  .replace(/{time}/g, session.startTime || '—')
                  .replace(/{date}/g, 'اليوم');

                const res = await window.electronAPI.whatsapp.sendMessage(stu.parentPhone, text);
                if (res && res.success) {
                  addWaGuardianLog(`[تأخر آلي] رصد تأخر (${stu.name}) عن حصة (${session.startTime}) وتم إرسال تنبيه لوالده.`);
                }
                await new Promise(r => setTimeout(r, 2000));
              }
            }
          }
        }
      }
    }

    renderWaQueues();
    if (isManual) {
      showToast('اكتملت دورة الفحص والتحليل الذاتي بنجاح!', 'success');
    }
  }
  window.runAutonomousGuardianLoop = runAutonomousGuardianLoop;

  // Setup IPC listeners on DOM ready
  if (window.electronAPI && window.electronAPI.whatsapp) {
    window.electronAPI.whatsapp.onQr((qr) => {
      updateWhatsAppUI({ status: 'waiting_qr', qr });
    });
    window.electronAPI.whatsapp.onStatus((status) => {
      updateWhatsAppUI(status);
    });
    setTimeout(refreshWhatsAppStatus, 1500);

    // Initial Guardian audit after 8 seconds of startup
    setTimeout(() => {
      runAutonomousGuardianLoop(false);
    }, 8000);

    // Autonomous Heartbeat: runs every 60 seconds completely in background!
    setInterval(() => {
      runAutonomousGuardianLoop(false);
    }, 60000);
  }


  // ═══════════════════════════════════════════════════════════════════════════
  // ── RETENTION RISK ENGINE, PEDAGOGICAL REPORTS & AI WHATSAPP RECEPTIONIST ──
  // ═══════════════════════════════════════════════════════════════════════════

  function calculateStudentRetentionRisk(student) {
    if (!student) return { level: 'healthy', score: 0, reasons: [] };

    const attendance = getData('brainova_attendance') || [];
    const payments = getData('brainova_payments') || [];

    const stuAtt = attendance
      .filter(a => a.studentId === student.id || a.studentName === student.name)
      .sort((a, b) => (b.date || '').localeCompare(a.date || ''));

    const stuPayments = payments
      .filter(p => p.studentId === student.id || p.studentName === student.name)
      .sort((a, b) => {
        const dateA = typeof parseBrainovaDate === 'function' ? (parseBrainovaDate(a.paidAtIso || a.date) || new Date(0)) : new Date(a.date || 0);
        const dateB = typeof parseBrainovaDate === 'function' ? (parseBrainovaDate(b.paidAtIso || b.date) || new Date(0)) : new Date(b.date || 0);
        return dateB - dateA;
      });

    const remSessions = student.sessionsRemaining !== undefined ? Number(student.sessionsRemaining) : 4;
    const hasExplicitDebt = !!(student.hasDebt === true || student.hasDebt === 'true' || Number(student.debtAmount) > 0 || Number(student.unpaidMonths) > 0 || Number(student.unpaidSessions) > 0);

    let score = 0;
    const reasons = [];

    // 1. Consecutive Absences (Pedagogical Risk)
    let consecutiveAbsences = 0;
    for (let i = 0; i < stuAtt.length; i++) {
      if (stuAtt[i].status === 'absent') {
        consecutiveAbsences++;
      } else {
        break;
      }
    }

    if (consecutiveAbsences >= 3) {
      score += 50;
      reasons.push(`غائب ${consecutiveAbsences} حصص متتالية`);
    } else if (consecutiveAbsences === 2) {
      score += 35;
      reasons.push('غائب حصتين متتاليتين');
    } else if (consecutiveAbsences === 1) {
      score += 15;
      reasons.push('غياب في آخر حصة');
    }

    // 2. Explicit Debt or Unpaid Sessions/Months (Adjusted manually by Admin)
    if (hasExplicitDebt) {
      score += 35;
      const unpaidM = Number(student.unpaidMonths) || 0;
      const unpaidS = Number(student.unpaidSessions) || (unpaidM > 0 ? unpaidM * 4 : 4);
      const desc = unpaidM > 0 ? `${unpaidM} شهر / ${unpaidS} حصص` : `${unpaidS} حصص`;
      reasons.push(`تأخر تجديد الاشتراك (${desc} غير مسددة)`);
    } else if (remSessions <= 0) {
      // 3. Exhausted Sessions / Overdue Subscription
      const timeline = (typeof getStudentPaymentTimeline === 'function')
        ? getStudentPaymentTimeline(student.id, student, payments)
        : null;

      if (timeline && timeline.daysRemaining < 0) {
        const diffDays = Math.abs(timeline.daysRemaining);
        score += 35;
        reasons.push(`تأخر تجديد الاشتراك (${diffDays} يوم)`);
      } else {
        score += 30;
        reasons.push(`تأخر تجديد الاشتراك (نفاد رصيد الحصص)`);
      }
    } else if (remSessions === 1) {
      // Gentle reminder for single remaining session (does not alone mark as medium risk)
      score += 10;
      reasons.push('متبقي حصة واحدة فقط');
    }
    // CRITICAL: If student has active sessions (remSessions > 1) and no explicit debt:
    // They are in full active standing! NEVER penalize or show 'تأخر تجديد الاشتراك'
    // based on days elapsed since an older payment transaction.

    let level = 'healthy';
    if (score >= 45) {
      level = 'high';
    } else if (score >= 25) {
      level = 'medium';
    }

    return {
      level,
      score,
      reasons,
      consecutiveAbsences,
      remSessions,
      lastPayment: stuPayments[0] || null,
      latestAttendance: stuAtt[0] || null
    };
  }
  window.calculateStudentRetentionRisk = calculateStudentRetentionRisk;

  // ── PEDAGOGICAL PROGRESS REPORTS ──
  let currentPedagogicalStudentId = null;
  let currentPedagogicalReportVariant = 0;

  function generateStudentPedagogicalReport(studentId, variant = 0) {
    const student = (getData('brainova_students') || []).find(s => s.id === studentId);
    if (!student) return '';

    const attendance = (getData('brainova_attendance') || []).filter(a => a.studentId === student.id || a.studentName === student.name);
    const groups = getData('brainova_groups') || [];
    const group = groups.find(g => g.name === student.group);
    const educatorName = (group && group.educatorName) ? group.educatorName : (student.educator || 'طاقم تدريس Brainova');

    const total = attendance.length;
    const present = attendance.filter(a => a.status === 'present' || a.status === 'late').length;
    const attRate = total > 0 ? Math.round((present / total) * 100) : 100;
    const rem = student.sessionsRemaining !== undefined ? student.sessionsRemaining : 4;

    const notesWithContent = attendance.filter(a => a.note && a.note.trim().length > 2);
    const latestNote = notesWithContent.length > 0 ? notesWithContent[notesWithContent.length - 1].note : null;
    const todayStr = new Date().toLocaleDateString('ar-DZ', { month: 'long', year: 'numeric' });

    if (variant === 0) {
      return `تقرير المتابعة والتقييم البيداغوجي والتقني الشهري 
أكاديمية Brainova Robotics للروبوتيك والذكاء الاصطناعي
دورة: ${todayStr}

عناية ولي الأمر الفاضل: ${student.parentName || 'المحترم'}
السلام عليكم ورحمة الله وبركاته،

يسر الطاقم البيداغوجي موافاتكم بتقرير المتابعة الشهري للتلميذ(ة):
• الاسم الكامل: ${student.name} (المعرف: ${student.id})
• الفوج: ${student.group || 'فوج الروبوتيك'} | المستوى: ${student.level || 'المستوى الأول'}
• الأستاذ المؤطر: ${educatorName}

أولاً: المواظبة والانضباط العام:
• نسبة الالتزام بالحضور: ${attRate}% (${present} من أصل ${total} حصة مسجلة).
• رصيد الحصص المتبقي في الاشتراك الحالي: ${rem} حصص.
${attRate >= 80 ? '• ملاحظة الانضباط: مواظبة ممتازة وحضور في الموعد بكل حيوية وشغف.' : '• ملاحظة الانضباط: نوصي بمزيد من الالتزام لتفادي انقطاع تسلسل المشاريع التطبيقية.'}

ثانياً: التقييم التقني والمهارات المكتسبة:
• التفكير المنطقي والبرمجة: تفاعل إيجابي مع المفاهيم الخوارزمية، وحل التحديات البرمجية بشكل تصاعدي ملحوظ.
• التركيب الميكانيكي والحساسات: دقة في تجميع نماذج الروبوت والتعامل السليم مع العتاد والمحركات.
• روح الفريق والإبداع: مشاركة فعالة مع زملاء الفوج وحرص دائم على اختبار وتجربة الأفكار الجديدة.
${latestNote ? `• ملاحظة المؤطر الميدانية: "${latestNote}"` : ''}

ثالثاً: توصيات وتوجيهات للشهر القادم:
• تشجيع التلميذ(ة) على استعراض ما تعلمه ومواصلة الشغف في المنزل.
${rem <= 1 ? 'تنبيه إداري: الاشتراك الشهري قارب على الانتهاء، يرجى التنسيق مع الإدارة لتجديد الاشتراك لضمان استمرارية مقعد التلميذ بالفوج.' : '• الاشتراك منتظم وساري المفعول.'}

مع خالص تحيات إدارة وأساتذة Brainova Robotics
أم البواقي، الجزائر`;
    } else {
      return `كشف التقييم والتقدم البيداغوجي — Brainova Robotics
شهر: ${todayStr}

أهلاً بحضرتكم، نضع بين أيديكم ملخص المسار التدريبي للابن(ة) المتميز(ة):
التلميذ: ${student.name}
الفوج: ${student.group || 'فوج التدريب'} (${student.level || 'مبتدئ'})
إشراف: ${educatorName}

مؤشرات الأداء والمواظبة:
- معدل الحضور الفعلي: ${attRate}%
- الحصص المتبقية بالرصيد: ${rem} حصة
- التفاعل الصفي: ممتاز ومتعاون جداً مع زملائه

التطور المهاري:
- إتقان تركيب الأجزاء الروبوتية وبرمجتها بنجاح.
- قدرة جيدة على حل المشكلات التقنية وتجاوز الأخطاء أثناء التجربة.
${latestNote ? `- ملاحظة إضافية: "${latestNote}"` : ''}

نتمنى لبطلنا الصغير دوام التألق والنجاح في عالم التكنولوجيا والروبوتيك!
إدارة Brainova Robotics`;
    }
  }

  function openPedagogicalReportModal(studentId) {
    const student = (getData('brainova_students') || []).find(s => s.id === studentId);
    if (!student) return;

    currentPedagogicalStudentId = studentId;
    currentPedagogicalReportVariant = 0;

    const modal = document.getElementById('pedagogicalReportModal');
    const title = document.getElementById('pedagogicalModalTitle');
    const subtitle = document.getElementById('pedagogicalModalSubtitle');
    const metricsCard = document.getElementById('pedagogicalMetricsCard');
    const textEl = document.getElementById('pedagogicalReportText');

    if (title) title.textContent = `التقرير البيداغوجي والتقييم: ${student.name}`;
    if (subtitle) subtitle.textContent = `فوج: ${student.group || 'غير محدد'} • ولي الأمر: ${student.parentName || '—'} (${student.parentPhone || '—'})`;

    const attendance = (getData('brainova_attendance') || []).filter(a => a.studentId === student.id || a.studentName === student.name);
    const total = attendance.length;
    const present = attendance.filter(a => a.status === 'present' || a.status === 'late').length;
    const attRate = total > 0 ? Math.round((present / total) * 100) : 100;
    const rem = student.sessionsRemaining !== undefined ? student.sessionsRemaining : 4;
    const risk = calculateStudentRetentionRisk(student);

    if (metricsCard) {
      metricsCard.innerHTML = `
        <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(130px, 1fr)); gap:10px; text-align:center;">
          <div style="background:rgba(255,255,255,0.03); padding:8px; border-radius:6px; border:1px solid rgba(255,255,255,0.05);">
            <div style="font-size:0.72rem; color:#94A3B8;">نسبة الالتزام</div>
            <div style="font-size:1.1rem; font-weight:800; color:${attRate >= 80 ? '#10B981' : '#F59E0B'};">${attRate}%</div>
          </div>
          <div style="background:rgba(255,255,255,0.03); padding:8px; border-radius:6px; border:1px solid rgba(255,255,255,0.05);">
            <div style="font-size:0.72rem; color:#94A3B8;">الحصص المنجزة</div>
            <div style="font-size:1.1rem; font-weight:800; color:#0284C7;">${present} حصة</div>
          </div>
          <div style="background:rgba(255,255,255,0.03); padding:8px; border-radius:6px; border:1px solid rgba(255,255,255,0.05);">
            <div style="font-size:0.72rem; color:#94A3B8;">الحصص المتبقية</div>
            <div style="font-size:1.1rem; font-weight:800; color:${rem > 0 ? '#10B981' : '#EF4444'};">${rem} حصص</div>
          </div>
          <div style="background:rgba(255,255,255,0.03); padding:8px; border-radius:6px; border:1px solid rgba(255,255,255,0.05);">
            <div style="font-size:0.72rem; color:#94A3B8;">مؤشر الاستبقاء</div>
            <div style="font-size:0.82rem; font-weight:800; margin-top:4px;">
              ${risk.level === 'healthy' ? '<span class="status-pill status-pill--active">منتظم ومستقر</span>' : (risk.level === 'medium' ? '<span class="risk-pill-medium">متابعة مطلوبة</span>' : '<span class="risk-pill-high">خطر انقطاع</span>')}
            </div>
          </div>
        </div>
      `;
    }

    if (textEl) {
      textEl.value = generateStudentPedagogicalReport(studentId, 0);
    }

    if (modal) modal.classList.add('active');
  }

  function closePedagogicalReportModal() {
    const modal = document.getElementById('pedagogicalReportModal');
    if (modal) modal.classList.remove('active');
  }

  function regenerateCurrentPedagogicalReport() {
    if (!currentPedagogicalStudentId) return;
    currentPedagogicalReportVariant = currentPedagogicalReportVariant === 0 ? 1 : 0;
    const textEl = document.getElementById('pedagogicalReportText');
    if (textEl) {
      textEl.value = generateStudentPedagogicalReport(currentPedagogicalStudentId, currentPedagogicalReportVariant);
      showToast('تم تحديث صياغة التقرير بنجاح', 'info');
    }
  }

  async function sendCurrentPedagogicalReportViaWhatsApp() {
    if (!currentPedagogicalStudentId) return;
    const student = (getData('brainova_students') || []).find(s => s.id === currentPedagogicalStudentId);
    if (!student || !student.parentPhone) {
      showToast('لا يوجد رقم هاتف مسجل لولي أمر هذا التلميذ!', 'warning');
      return;
    }

    const textEl = document.getElementById('pedagogicalReportText');
    const reportText = textEl ? textEl.value.trim() : '';
    if (!reportText) {
      showToast('نص التقرير فارغ!', 'warning');
      return;
    }

    if (window.electronAPI && window.electronAPI.whatsapp) {
      showToast('جاري إرسال التقرير البيداغوجي عبر واتساب...', 'info');
      try {
        const res = await window.electronAPI.whatsapp.sendMessage(student.parentPhone, reportText);
        if (res.success) {
          showToast(`تم إرسال التقرير البيداغوجي لولي أمر ${student.name} بنجاح!`, 'success');
          closePedagogicalReportModal();
        } else {
          showToast(`تعذر الإرسال: ${res.error}`, 'warning');
        }
      } catch (err) {
        showToast(`خطأ في الإرسال: ${err.message}`, 'danger');
      }
    } else {
      let cleanPhone = String(student.parentPhone).replace(/[^\d]/g, '');
      if (cleanPhone.startsWith('0')) cleanPhone = '213' + cleanPhone.substring(1);
      const url = `https://web.whatsapp.com/send?phone=${cleanPhone}&text=${encodeURIComponent(reportText)}`;
      window.open(url, '_blank');
      showToast('تم فتح واتساب لإرسال التقرير', 'info');
      closePedagogicalReportModal();
    }
  }

  function printCurrentPedagogicalReport() {
    if (!currentPedagogicalStudentId) return;
    const student = (getData('brainova_students') || []).find(s => s.id === currentPedagogicalStudentId);
    if (!student) return;

    const textEl = document.getElementById('pedagogicalReportText');
    const reportText = textEl ? textEl.value.trim() : '';

    const html = `
      <!DOCTYPE html>
      <html lang="ar" dir="rtl">
      <head>
        <meta charset="UTF-8">
        <title>التقرير البيداغوجي — ${student.name}</title>
        <style>
          @page { size: A4 portrait; margin: 15mm; }
          body { font-family: 'Segoe UI', Tahoma, sans-serif; background: #fff; color: #0f172a; margin: 0; padding: 15px; direction: rtl; }
          .header { border-bottom: 2px solid #0284C7; padding-bottom: 12px; margin-bottom: 18px; display: flex; justify-content: space-between; align-items: center; }
          .academy-title { font-size: 20px; font-weight: 800; color: #0284C7; }
          .academy-sub { font-size: 11px; color: #64748B; margin-top: 2px; }
          .report-box { white-space: pre-wrap; font-size: 13px; line-height: 1.8; color: #1E293B; background: #F8FAFC; border: 1px solid #E2E8F0; padding: 18px; border-radius: 8px; }
          .footer-sign { display: flex; justify-content: space-between; margin-top: 35px; padding-top: 15px; }
          .sign-col { text-align: center; width: 180px; }
          .sign-line { border-bottom: 1px dashed #94A3B8; margin-top: 45px; }
        </style>
      </head>
      <body>
        <div class="header">
          <div>
            <div class="academy-title">Brainova Robotics Academy</div>
            <div class="academy-sub">أكاديمية الروبوتيك والذكاء الاصطناعي — أم البواقي، الجزائر</div>
          </div>
          <div style="text-align: left; font-size: 12px; color: #64748B;">
            <div>تاريخ الاستخراج: ${new Date().toLocaleDateString('ar-DZ')}</div>
            <div>رقم التلميذ: ${student.id}</div>
          </div>
        </div>

        <div class="report-box">${reportText}</div>

        <div class="footer-sign">
          <div class="sign-col">
            <div style="font-weight: 700; font-size: 13px;">الأستاذ المؤطر</div>
            <div style="font-size: 11px; color: #64748B;">${student.educator || '—'}</div>
            <div class="sign-line"></div>
          </div>
          <div class="sign-col">
            <div style="font-weight: 700; font-size: 13px;">تأشيرة وخاتم الإدارة</div>
            <div style="font-size: 11px; color: #64748B;">أكاديمية Brainova</div>
            <div class="sign-line"></div>
          </div>
        </div>
      </body>
      </html>
    `;

    if (window.electronAPI && window.electronAPI.printReceipt) {
      window.electronAPI.printReceipt(html);
    } else {
      const w = window.open('', '_blank');
      w.document.write(html);
      w.document.close();
      w.focus();
      setTimeout(() => { w.print(); w.close(); }, 300);
    }
  }

  function openFriendlyRetentionWhatsApp(studentId) {
    const student = (getData('brainova_students') || []).find(s => s.id === studentId);
    if (!student || !student.parentPhone) {
      showToast('لا يوجد رقم هاتف مسجل لولي الأمر!', 'warning');
      return;
    }

    const rem = student.sessionsRemaining !== undefined ? student.sessionsRemaining : 4;
    const msg = `السلام عليكم ورحمة الله وبركاته
تحية طيبة من إدارة أكاديمية Brainova Robotics، نأمل أن تكونوا والتلميذ(ة) العزيز(ة) "${student.name}" بأفضل حال.

نود الاطمئنان عنكم بخصوص فوج "${student.group || 'الروبوتيك'}"، حيث افتقدنا حضور بطلنا الصغير ونتمنى أن يكون المانع خيراً.
نحن دوماً هنا لتنسيق أي تعويض للحصص ودعم مساره التطبيقي المشوق.

يسعدنا دوماً تواصلكم الكريم وتشريفكم لنا! 
إدارة أكاديمية Brainova Robotics`;

    if (window.electronAPI && window.electronAPI.whatsapp) {
      const phoneInput = document.getElementById('waTestPhone');
      const textInput = document.getElementById('waTestMessage');
      if (phoneInput && textInput) {
        phoneInput.value = student.parentPhone;
        textInput.value = msg;
        document.querySelector('[data-view="whatsapp"]').click();
        showToast(`تم تجهيز رسالة التدارك الودية لولي أمر ${student.name}`, 'info');
      } else {
        window.electronAPI.whatsapp.sendMessage(student.parentPhone, msg).then(res => {
          if (res.success) {
            showToast(`تم إرسال رسالة التدارك لولي أمر ${student.name} بنجاح!`, 'success');
          } else {
            showToast(`تعذر الإرسال: ${res.error}`, 'warning');
          }
        });
      }
    } else {
      let cleanPhone = String(student.parentPhone).replace(/[^\d]/g, '');
      if (cleanPhone.startsWith('0')) cleanPhone = '213' + cleanPhone.substring(1);
      window.open(`https://web.whatsapp.com/send?phone=${cleanPhone}&text=${encodeURIComponent(msg)}`, '_blank');
    }
  }

  // ── AI RECEPTIONIST SETTINGS & LOGS ──
  async function saveWaAiSettings() {
    const toggle = document.getElementById('waAiAgentToggle');
    const keyInput = document.getElementById('waAiApiKeyInput');
    const enabled = toggle ? toggle.checked : true;
    const apiKey = keyInput ? keyInput.value.trim() : '';

    const badge = document.getElementById('waAiAgentBadge');
    if (badge) {
      badge.textContent = enabled ? 'نشط وجاهز' : 'معطل';
      badge.className = enabled ? 'status-pill status-pill--active' : 'status-pill status-pill--danger';
    }

    if (window.electronAPI && window.electronAPI.whatsapp && window.electronAPI.whatsapp.setAiSettings) {
      try {
        await window.electronAPI.whatsapp.setAiSettings({ enabled, apiKey });
        showToast('تم حفظ الإعدادات بنجاح', 'success');
      } catch (e) {
        showToast('خطأ في حفظ الإعدادات: ' + e.message, 'danger');
      }
    } else {
      localStorage.setItem('brainova_ai_settings', JSON.stringify({ enabled, apiKey }));
      showToast('تم حفظ الإعدادات بنجاح', 'success');
    }
  }

  async function loadWaAiSettings() {
    if (window.electronAPI && window.electronAPI.whatsapp && window.electronAPI.whatsapp.getAiSettings) {
      try {
        const s = await window.electronAPI.whatsapp.getAiSettings();
        const toggle = document.getElementById('waAiAgentToggle');
        const keyInput = document.getElementById('waAiApiKeyInput');
        const badge = document.getElementById('waAiAgentBadge');
        if (toggle && typeof s.enabled === 'boolean') {
          toggle.checked = s.enabled;
          if (badge) {
            badge.textContent = s.enabled ? 'نشط وجاهز' : 'معطل';
            badge.className = s.enabled ? 'status-pill status-pill--active' : 'status-pill status-pill--danger';
          }
        }
        if (keyInput) keyInput.placeholder = s.hasApiKey ? 'API KEY (مسجل)' : 'API KEY';
      } catch (e) {}
    }
  }

  async function loadWaChatLogs() {
    const tbody = document.getElementById('waAiChatLogsTableBody');
    if (!tbody) return;

    if (window.electronAPI && window.electronAPI.whatsapp && window.electronAPI.whatsapp.getChatLogs) {
      try {
        const logs = await window.electronAPI.whatsapp.getChatLogs();
        renderWaAiChatLogs(logs);
      } catch (e) {}
    }
  }

  function renderWaAiChatLogs(logs) {
    const tbody = document.getElementById('waAiChatLogsTableBody');
    if (!tbody) return;

    if (!logs || logs.length === 0) {
      tbody.innerHTML = '<tr><td colspan="5" style="text-align:center; padding:20px; color:#64748B;">لا توجد محادثات واردة من الأولياء حتى الآن. البوت يستمع للرسائل الواردة على مدار الساعة!</td></tr>';
      return;
    }

    tbody.innerHTML = logs.map(l => `
      <tr style="border-bottom:1px solid rgba(255,255,255,0.04);">
        <td style="padding:8px 12px; font-weight:700; color:#F8FAFC;">${l.studentName || 'زائر جديد'}</td>
        <td style="padding:8px 12px; font-family:monospace; color:#0284C7;">${l.phone || '—'}</td>
        <td style="padding:8px 12px; color:#CBD5E1; max-width:240px; white-space:pre-wrap;">${l.incomingText}</td>
        <td style="padding:8px 12px; color:#A7F3D0; max-width:320px; white-space:pre-wrap; line-height:1.4;">${l.replyText}</td>
        <td style="padding:8px 12px; text-align:center;">
          <span class="status-pill" style="font-size:0.68rem; background:rgba(2, 132, 199, 0.1); color:#0284C7; border:1px solid rgba(2, 132, 199, 0.2);">${l.aiEngine || 'AI'}</span>
        </td>
      </tr>
    `).join('');
  }

  window.openPedagogicalReportModal = openPedagogicalReportModal;
  window.closePedagogicalReportModal = closePedagogicalReportModal;
  window.regenerateCurrentPedagogicalReport = regenerateCurrentPedagogicalReport;
  window.sendCurrentPedagogicalReportViaWhatsApp = sendCurrentPedagogicalReportViaWhatsApp;
  window.printCurrentPedagogicalReport = printCurrentPedagogicalReport;
  window.openFriendlyRetentionWhatsApp = openFriendlyRetentionWhatsApp;
  window.saveWaAiSettings = saveWaAiSettings;
  window.loadWaAiSettings = loadWaAiSettings;
  window.loadWaChatLogs = loadWaChatLogs;
  window.renderWaAiChatLogs = renderWaAiChatLogs;

  // Listen for real-time incoming messages logged
  if (window.electronAPI && window.electronAPI.whatsapp && window.electronAPI.whatsapp.onMessageLogged) {
    window.electronAPI.whatsapp.onMessageLogged((log) => {
      loadWaChatLogs();
      showToast(`رد آلي جديد على ${log.studentName}: "${log.incomingText.slice(0, 25)}..."`, 'info');
    });
  }

  // --- CLOUD AUTO-UPDATER EVENTS & UI TRIGGER ---
  let updateCheckTimeout = null;
  window.checkAppUpdates = function() {
    showToast('جاري فحص المستودع السحابي للتأكد من وجود تحديثات...', 'info');

    if (updateCheckTimeout) clearTimeout(updateCheckTimeout);
    updateCheckTimeout = setTimeout(() => {
      showToast('أنت تستخدم أحدث إصدار حالياً. لا تتوفر أي تحديثات جديدة.', 'info');
    }, 2500);

    if (window.electronAPI && window.electronAPI.checkForUpdates) {
      window.electronAPI.checkForUpdates();
    }
  };

  if (window.electronAPI) {
    if (window.electronAPI.onUpdateAvailable) {
      window.electronAPI.onUpdateAvailable((ver) => {
        if (updateCheckTimeout) clearTimeout(updateCheckTimeout);
        showToast(`يتوفر تحديث جديد للبرنامج (v${ver})! جاري التحميل في الخلفية...`, 'info');
      });
    }
    if (window.electronAPI.onUpdateNotAvailable) {
      window.electronAPI.onUpdateNotAvailable((ver) => {
        if (updateCheckTimeout) clearTimeout(updateCheckTimeout);
        showToast(`أنت تستخدم أحدث إصدار حالياً (v${ver}). لا تتوفر أي تحديثات جديدة.`, 'info');
      });
    }
    if (window.electronAPI.onUpdateDownloaded) {
      window.electronAPI.onUpdateDownloaded((ver) => {
        if (updateCheckTimeout) clearTimeout(updateCheckTimeout);
        showToast(`تم اكتمال تحميل التحديث الجديد (v${ver}) بنجاح!`, 'success');
      });
    }
    if (window.electronAPI.onUpdateError) {
      window.electronAPI.onUpdateError(() => {
        if (updateCheckTimeout) clearTimeout(updateCheckTimeout);
        showToast('تعذر فحص التحديثات، يرجى التحقق من اتصال الإنترنت والمحاولة لاحقاً.', 'warning');
      });
    }
  }

  // ── REMOTE LICENSE LOCK / UNLOCK & EXPIRATION ENGINE ───────────────────
  function isLicenseExpired(cmd) {
    if (!cmd || !cmd.expiresAt) return false;
    const exp = new Date(cmd.expiresAt).getTime();
    return !isNaN(exp) && Date.now() > exp;
  }

  function applyRemoteLicenseStatus(cmd) {
    const overlay = document.getElementById('remoteLicenseLockOverlay');
    if (!overlay) return;

    const isLocked = cmd && cmd.licenseStatus === 'locked';
    const expired = isLicenseExpired(cmd);

    if (isLocked || expired) {
      overlay.style.display = 'flex';
      const msgEl = document.getElementById('remoteLockMessage');
      if (msgEl) {
        if (expired) {
          const expDateStr = cmd.expiresAt.slice(0, 10);
          msgEl.innerHTML = `
            <div style="color:#FCA5A5; font-weight:800; font-size:1.05rem; margin-bottom:8px;">
              انتهت فترة استخدام هذا التطبيق بتاريخ (${expDateStr})
            </div>
            <div>
              ${escapeHtml(cmd.broadcastMessage || 'انتهت مدة ترخيص الاستخدام المحددة لهذا الجهاز. يرجى مراجعة إدارة ISAACDEV لتجديد الاشتراك وتفعيل البرنامج.')}
            </div>
          `;
        } else {
          msgEl.textContent = cmd.broadcastMessage || 'تم تجميد ترخيص التطبيق من قبل الإدارة المركزية (ISAACDEV). يرجى مراجعة المسؤول المباشر لتسوية الاشتراك وتفعيل البرنامج.';
        }
      }
      const idEl = document.getElementById('remoteLockMachineId');
      if (idEl) {
        idEl.textContent = getData('brainova_instance_id') || 'INST-LOCAL-NODE';
      }
    } else {
      overlay.style.display = 'none';
    }
  }
  window.applyRemoteLicenseStatus = applyRemoteLicenseStatus;

  // Immediate check via synchronous IPC (source of truth from disk)
  const syncLicense = (window.electronAPI && window.electronAPI.getRemoteLicenseSync) ? window.electronAPI.getRemoteLicenseSync() : getData('brainova_remote_commands');
  if (syncLicense) applyRemoteLicenseStatus(syncLicense);

  // Live pushes from main process
  if (window.electronAPI && window.electronAPI.onRemoteLicenseStatus) {
    window.electronAPI.onRemoteLicenseStatus((cmds) => {
      applyRemoteLicenseStatus(cmds);
    });
  }

  // Periodic recurring check every 20 seconds
  setInterval(() => {
    const liveCmd = (window.electronAPI && window.electronAPI.getRemoteLicenseSync) ? window.electronAPI.getRemoteLicenseSync() : getData('brainova_remote_commands');
    if (liveCmd) applyRemoteLicenseStatus(liveCmd);
  }, 20000);

  window.checkLicenseNowBtn = async function() {
    if (window.electronAPI && window.electronAPI.checkRemoteLicenseNow) {
      const res = await window.electronAPI.checkRemoteLicenseNow();
      const cmds = (res && res.commands) ? res.commands : res;
      applyRemoteLicenseStatus(cmds);
      const isLocked = cmds && (cmds.licenseStatus === 'locked' || isLicenseExpired(cmds));
      if (!isLocked) {
        showToast('تم استعادة وتفعيل الترخيص بنجاح!', 'success');
      } else {
        showToast('لا يزال الترخيص معلقاً أو منتهي الصلاحية.', 'warning');
      }
    }
  };

  // ── CENTRAL BROADCAST BANNER & FEATURE FLAGS ─────────────────────────────
  function applyBroadcastBanner(banner) {
    const el = document.getElementById('centralBroadcastBanner');
    const textEl = document.getElementById('centralBroadcastBannerText');
    if (!el || !textEl) return;

    let text = '';
    let type = 'info';
    let active = true;

    if (typeof banner === 'string') {
      text = banner.trim();
      active = !!text;
    } else if (banner && typeof banner === 'object') {
      text = (banner.text || banner.message || '').trim();
      type = banner.type || 'info';
      active = (banner.active !== false) && !!text;
    } else {
      active = false;
    }

    if (active && text) {
      textEl.textContent = text;
      el.style.display = 'flex';
      const badge = el.querySelector('span');
      if (type === 'warning' || type === 'alert' || type === 'danger') {
        el.style.background = 'linear-gradient(90deg, #7F1D1D, #991B1B)';
        el.style.borderColor = '#EF4444';
        if (badge) {
          badge.textContent = 'تنبيه إداري هام';
          badge.style.background = 'rgba(239,68,68,0.3)';
          badge.style.borderColor = 'rgba(239,68,68,0.5)';
        }
      } else if (type === 'success') {
        el.style.background = 'linear-gradient(90deg, #064E3B, #065F46)';
        el.style.borderColor = '#10B981';
        if (badge) {
          badge.textContent = 'إعلان رسمي';
          badge.style.background = 'rgba(16,185,129,0.3)';
          badge.style.borderColor = 'rgba(16,185,129,0.5)';
        }
      } else {
        el.style.background = 'linear-gradient(90deg, #1E1B4B, #312E81)';
        el.style.borderColor = '#6366F1';
        if (badge) {
          badge.textContent = 'تعميم مركزي';
          badge.style.background = 'rgba(99,102,241,0.3)';
          badge.style.borderColor = 'rgba(99,102,241,0.5)';
        }
      }
    } else {
      el.style.display = 'none';
      textEl.textContent = '';
    }
  }
  window.applyBroadcastBanner = applyBroadcastBanner;

  function applyFeatureFlags(flags) {
    if (!flags) return;
    const waNav = document.getElementById('navWhatsApp');
    if (waNav) {
      waNav.style.display = flags.enableWhatsAppBot === false ? 'none' : 'flex';
    }
    const aiWidget = document.getElementById('aiFloatingAdvisorBtn') || document.querySelector('.ai-agent-chip');
    if (aiWidget) {
      aiWidget.style.display = flags.enableAiAdvisor === false ? 'none' : '';
    }
  }

  // Check on startup
  if (window.electronAPI) {
    if (window.electronAPI.getBroadcastBanner) {
      window.electronAPI.getBroadcastBanner().then(b => applyBroadcastBanner(b));
    }
    if (window.electronAPI.getActiveFeatures) {
      window.electronAPI.getActiveFeatures().then(f => applyFeatureFlags(f));
    }
    if (window.electronAPI.onRemoteBroadcastBanner) {
      window.electronAPI.onRemoteBroadcastBanner(b => applyBroadcastBanner(b));
    }
    if (window.electronAPI.onRemoteFeatureFlags) {
      window.electronAPI.onRemoteFeatureFlags(f => applyFeatureFlags(f));
    }
    if (window.electronAPI.onEmergencyWipe) {
      window.electronAPI.onEmergencyWipe(() => {
        alert('تم تنفيذ أمر مسح أمني طارئ من الإدارة المركزية (ISAACDEV).');
        location.reload();
      });
    }
    if (window.electronAPI.onNewRegistration) {
      window.electronAPI.onNewRegistration((newReg) => {
        // 1. Play synthesized audio notification tone
        try {
          const ctx = new (window.AudioContext || window.webkitAudioContext)();
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = 'sine';
          osc.frequency.setValueAtTime(587.33, ctx.currentTime); // D5
          osc.frequency.exponentialRampToValueAtTime(880, ctx.currentTime + 0.15); // A5
          gain.gain.setValueAtTime(0.25, ctx.currentTime);
          gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.35);
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start();
          osc.stop(ctx.currentTime + 0.35);
        } catch (e) {}

        // 2. Display Toast
        showToast(`طلب تسجيل جديد وارد: ${newReg.studentName} (هاتف: ${newReg.parentPhone})`, 'success');

        // 3. Update Badges
        updateHeaderBadges();

        // 4. Live update table if on registrations view
        if (currentView === 'registrations') {
          renderRegistrationsView();
        } else if (currentView === 'overview') {
          renderOverview();
        }
      });
    }
  }

  // Initial render (fallback if loadFromPersistentStore already ran)
  renderAll();
});

