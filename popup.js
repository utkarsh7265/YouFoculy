/* popup.js */
const idMap = ['enabled', 'hideShorts', 'hideRelated', 'hideComments', 'hideAds', 'focusMode'];
const defaults = {
  enabled: true,
  hideShorts: true,
  hideRelated: true,
  hideComments: true,
  hideAds: true,
  focusMode: false
};

function $(id) { return document.getElementById(id); }

async function init() {
  // Helper to update disabled state of other inputs
  const updateFormState = () => {
    const enabled = $('enabled').checked;
    idMap.forEach(k => {
      if (k === 'enabled') return;
      const el = $(k);
      if (el) {
        el.disabled = !enabled;

        // Find the container to dim (feature-row or parent)
        const container = el.closest('.feature-row') || el.parentElement;

        if (!enabled) {
          container.style.opacity = '0.5';
          container.style.pointerEvents = 'none';
        } else {
          container.style.opacity = '1';
          container.style.pointerEvents = 'auto';
        }
      }
    });
  };

  // populate UI from storage
  chrome.storage.sync.get(defaults, (items) => {
    idMap.forEach(k => {
      const el = $(k);
      if (el) el.checked = !!items[k];
    });
    updateFormState();
  });

  // attach listeners
  idMap.forEach(k => {
    const el = $(k);
    if (!el) return;
    el.addEventListener('change', (e) => {
      const v = e.target.checked;
      const obj = {};
      obj[k] = v;
      chrome.storage.sync.set(obj);

      if (k === 'enabled') {
        updateFormState();
      }
    });
  });
}

document.addEventListener('DOMContentLoaded', init);
