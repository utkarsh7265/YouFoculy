/* service-worker.js */
const DEFAULT_SETTINGS = {
  enabled: true,
  hideShorts: true,
  hideRelated: true,
  hideComments: true,
  hideAds: true,
  focusMode: false
};

chrome.runtime.onInstalled.addListener(() => {
  // Ensure default settings exist
  chrome.storage.sync.get(Object.keys(DEFAULT_SETTINGS), items => {
    const toSet = {};
    let need = false;
    for (const k in DEFAULT_SETTINGS) {
      if (!(k in items)) { toSet[k] = DEFAULT_SETTINGS[k]; need = true; }
    }
    if (need) chrome.storage.sync.set(toSet);
  });
});

// Example: respond to a command to toggle focus mode (future)
chrome.commands?.onCommand?.addListener((cmd) => {
  if (cmd === 'toggle-focus') {
    chrome.storage.sync.get(['focusMode'], res => {
      chrome.storage.sync.set({ focusMode: !res.focusMode });
    });
  }
});
