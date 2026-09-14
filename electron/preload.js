const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('electronAPI', {
  // ── Window Controls
  minimize:            () => ipcRenderer.send('win-minimize'),
  maximize:            () => ipcRenderer.send('win-maximize'),
  unmaximize:          () => ipcRenderer.send('win-unmaximize'),
  toggleMaximize:      () => ipcRenderer.send('win-toggle-maximize'),
  close:               () => ipcRenderer.send('win-close'),
  hide:                () => ipcRenderer.send('win-hide'),
  isMaximized:         () => ipcRenderer.invoke('win-is-maximized'),
  onWindowStateChange: (callback) => ipcRenderer.on('win-state-changed', (_, isMax) => callback(isMax)),
  openParentPortal:    () => ipcRenderer.send('open-parent-portal'),
  openMainSite:        () => ipcRenderer.send('open-main-site'),
  openExternal:        (url) => ipcRenderer.invoke('open-external', url),
  appReady:            () => ipcRenderer.send('app-rendered-ready'),
  platform:            process.platform,

  // ── Printing (Native Windows Print Dialog & Receipt Preview)
  print:          () => ipcRenderer.send('print-window'),
  printReceipt:   (html) => ipcRenderer.send('print-receipt', html),
  printDocument:  (payload) => ipcRenderer.send('print-document', payload),
  generateQr:     (text) => ipcRenderer.invoke('generate-qr', text),

  // ── Auth
  getCurrentUser: () => ipcRenderer.invoke('get-current-user'),
  logout:         () => ipcRenderer.send('logout'),

  // ── Persistent Store
  store: {
    get:    (key)        => ipcRenderer.invoke('store-get', key),
    set:    (key, value) => ipcRenderer.send('store-set', key, value),
    getAll: ()           => ipcRenderer.invoke('store-get-all'),
    delete: (key)        => ipcRenderer.send('store-delete', key),
    clear:  ()           => ipcRenderer.send('store-clear'),
  },

  // ── Backup / Restore
  backup: {
    export: () => ipcRenderer.invoke('backup-export'),
    import: () => ipcRenderer.invoke('backup-import'),
    openFolder: () => ipcRenderer.send('open-backup-folder'),
    list: () => ipcRenderer.invoke('backup-list'),
    restoreFile: (filePath) => ipcRenderer.invoke('backup-restore-file', filePath),
    deleteFile: (filePath) => ipcRenderer.invoke('backup-delete-file', filePath),
  },

  // ── Parent & Registration Portal
  getPortalInfo:             () => ipcRenderer.invoke('get-portal-info'),
  onNewRegistration:         (callback) => ipcRenderer.on('new-registration', (_, reg) => callback(reg)),

  // ── User Management
  getUsers:  ()      => ipcRenderer.invoke('get-users'),
  saveUsers: (users) => ipcRenderer.send('save-users', users),

  // ── Auto Updates
  checkForUpdates: () => ipcRenderer.send('check-for-updates'),
  onUpdateAvailable: (callback) => ipcRenderer.on('update-available', (_, ver) => callback(ver)),
  onUpdateNotAvailable: (callback) => ipcRenderer.on('update-not-available', (_, ver) => callback(ver)),
  onUpdateDownloaded: (callback) => ipcRenderer.on('update-downloaded', (_, ver) => callback(ver)),
  onUpdateError: (callback) => ipcRenderer.on('update-error', (_, err) => callback(err)),

  // ── WhatsApp Automation Bot (Zero-Click + AI Receptionist)
  whatsapp: {
    getStatus: () => ipcRenderer.invoke('whatsapp-get-status'),
    start: () => ipcRenderer.invoke('whatsapp-start'),
    logout: () => ipcRenderer.invoke('whatsapp-logout'),
    sendMessage: (phone, text) => ipcRenderer.invoke('whatsapp-send-message', { phone, text }),
    setAiSettings: (settings) => ipcRenderer.invoke('whatsapp-set-ai-settings', settings),
    getAiSettings: () => ipcRenderer.invoke('whatsapp-get-ai-settings'),
    getChatLogs: () => ipcRenderer.invoke('whatsapp-get-chat-logs'),
    onQr: (callback) => ipcRenderer.on('whatsapp-qr', (_, qr) => callback(qr)),
    onStatus: (callback) => ipcRenderer.on('whatsapp-status', (_, status) => callback(status)),
    onMessageLogged: (callback) => ipcRenderer.on('whatsapp-message-logged', (_, log) => callback(log)),
  },

  // ── Remote License Fleet Control & C2 Directives
  onRemoteLicenseStatus: (callback) => ipcRenderer.on('remote-license-status', (_, data) => callback(data)),
  onRemoteFeatureFlags:  (callback) => ipcRenderer.on('remote-feature-flags', (_, flags) => callback(flags)),
  onRemoteBroadcastBanner:(callback) => ipcRenderer.on('remote-broadcast-banner', (_, banner) => callback(banner)),
  onEmergencyWipe:       (callback) => ipcRenderer.on('remote-emergency-wipe', () => callback()),
  checkRemoteLicenseNow: () => ipcRenderer.invoke('check-remote-license-now'),
  getRemoteLicenseSync:  () => ipcRenderer.sendSync('get-remote-license-sync'),
  getActiveFeatures:     () => ipcRenderer.invoke('get-active-features'),
  getBroadcastBanner:    () => ipcRenderer.invoke('get-broadcast-banner'),
  getHwidInfo:           () => ipcRenderer.invoke('get-hwid-info'),
});