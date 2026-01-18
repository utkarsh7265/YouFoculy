/* content.js
   Runs on every youtube page. Uses MutationObserver to persistently remove/hide elements.
*/

(() => {
  const DEFAULT_SETTINGS = {
    enabled: true,         // master on/off for the extension behavior (not chrome action)
    hideShorts: true,
    hideRelated: true,
    hideComments: true,
    hideAds: true,
    focusMode: false
  };

  const SELECTORS = {
    ADS: [
      '.video-ads', '.ytp-ad-module', '.ytp-ad-player-overlay-instream-info',
      'ytd-display-ad-renderer', 'ytd-promoted-video-renderer',
      'ytd-banner-promo-renderer', 'ytd-rich-item-renderer[ytd-promoted-content]',
      'ytd-promoted-sparkles-web-renderer', 'yt-formatted-string#promo-badge',
      '.ytd-promoted-video-renderer', '[aria-label*="Advertisement"]',
      '[aria-label*="Ad"]', '[aria-hidden="true"] > .ytp-ad-image', '[data-ad-impressions]'
    ],
    RECOMMENDATIONS: {
      SIDEBAR: '#related',
      UP_NEXT: 'ytd-compact-video-renderer, ytd-compact-autoplay-renderer, ytd-watch-next-secondary-results-renderer',
      HOME: 'ytd-rich-item-renderer, ytd-rich-grid-row'
    },
    COMMENTS: '#comments, ytd-comments, ytd-comment-thread-renderer',
    SHORTS: 'a[href*="/shorts"], ytd-rich-shelf-renderer, ytd-rich-section-renderer',
    PLAYER: {
      CONTAINER: '.html5-video-player',
      SKIP_BUTTON: '.ytp-ad-skip-button.ytp-button, .ytp-ad-skip-button-modern',
      OVERLAY: '.ytp-ad-player-overlay',
      INFO_OVERLAY: '.ytp-ad-player-overlay-instream-info',
      SLOT: '.ytp-ad-overlay-slot'
    }
  };

  let settings = { ...DEFAULT_SETTINGS };
  let observer = null;

  // Utility: load settings from the saved chrome storage
  function loadSettings() {
    return new Promise(resolve => {
      if (!chrome || !chrome.storage || !chrome.storage.sync) {
        console.warn('[YouFoculy] chrome.storage.sync not available');
        resolve(settings);
        return;
      }
      chrome.storage.sync.get(DEFAULT_SETTINGS, result => {
        settings = { ...DEFAULT_SETTINGS, ...result };
        resolve(settings);
      });
    });
  }

  // Save settings helper
  function saveSettingsPartial(partial) {
    settings = { ...settings, ...partial };
    chrome.storage.sync.set(partial);
    applyAll();
  }

  // Apply all current settings to the page
  function applyAll() {
    console.log('[YouFoculy] Applying settings:', settings);
    const body = document.body;
    if (!body) return;

    // Helper to toggle class
    const toggle = (cls, active) => {
      if (active) body.classList.add(cls);
      else body.classList.remove(cls);
    };

    // If global enabled is false, remove all classes and stop
    if (!settings.enabled) {
      toggle('ft-hide-ads', false);
      toggle('ft-hide-related', false);
      toggle('ft-hide-comments', false);
      toggle('ft-hide-shorts', false);
      toggle('focus-mode-active', false);
      return;
    }

    toggle('ft-hide-ads', settings.hideAds);
    toggle('ft-hide-related', settings.hideRelated);
    toggle('ft-hide-comments', settings.hideComments);
    toggle('ft-hide-shorts', settings.hideShorts);
    toggle('focus-mode-active', settings.focusMode);

    // Manual fallbacks / specific actions that CSS can't do easily
    if (settings.hideAds) {
      // Specific handling for video player ads (skip button click)
      const skipBtn = document.querySelector(SELECTORS.PLAYER.SKIP_BUTTON);
      if (skipBtn) skipBtn.click();
    }
  }

  // MutationObserver to handle dynamic content
  function startObserver() {
    if (observer) observer.disconnect();
    observer = new MutationObserver(() => {
      // We mainly rely on CSS classes now, so we don't need to constantly re-apply styles to elements.
      // But if we have manual JS logic (like clicking skip), we might need it.
      if (settings.hideAds) {
        const skipBtn = document.querySelector(SELECTORS.PLAYER.SKIP_BUTTON);
        if (skipBtn) skipBtn.click();
      }
    });
    observer.observe(document.body, { childList: true, subtree: true });
  }

  // Monitor specifically for video ads to skip them
  function startAdMonitor() {
    setInterval(() => {
      if (!settings.hideAds) return;
      const skipBtn = document.querySelector(SELECTORS.PLAYER.SKIP_BUTTON);
      if (skipBtn) {
        skipBtn.click();
        console.log('[YouFoculy] Skipped ad');
      }
    }, 1000);
  }

  async function init() {
    console.log('[YouFoculy] Initializing...');
    await loadSettings();
    console.log('[YouFoculy] Settings loaded');
    applyAll();
    startObserver();
    startAdMonitor();

    // Listen for storage changes (other tabs or popup)
    if (chrome && chrome.storage && chrome.storage.onChanged) {
      chrome.storage.onChanged.addListener(changes => {
        let updated = false;
        for (const key in changes) {
          if (Object.prototype.hasOwnProperty.call(changes, key)) {
            settings[key] = changes[key].newValue;
            updated = true;
          }
        }
        if (updated) applyAll();
      });
    }

    // Listen for manual apply messages
    if (chrome && chrome.runtime && chrome.runtime.onMessage) {
      chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
        if (request.action === 'applyAll') {
          applyAll();
          sendResponse({ status: 'done' });
        }
      });
    }

    // Expose a lightweight interface to the page for debugging (optional)
    try {
      window.YouFoculy = {
        settings,
        applyAll,
        set: saveSettingsPartial
      };
    } catch (e) { }
  }

  // If page is an SPA navigation on YouTube, we need to rerun when the URL changes.
  let lastUrl = location.href;
  setInterval(() => {
    if (location.href !== lastUrl) {
      lastUrl = location.href;
      // reapply on navigation
      setTimeout(() => applyAll(), 400);
    }
  }, 500);

  // Kick-off
  init();
})();
