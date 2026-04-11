# YouFoculy 🎯📺

![Chrome Web Store Users](https://img.shields.io/chrome-web-store/users/your_extension_id_here?style=for-the-badge&logo=googlechrome&logoColor=white&label=Users&color=4285F4)
![Chrome Web Store Version](https://img.shields.io/chrome-web-store/v/your_extension_id_here?style=for-the-badge&logo=googlechrome&logoColor=white&label=Version&color=34A853)

**YouFoculy** is a powerful Chrome extension designed to declutter YouTube and give you back control of your attention. By hiding Shorts, recommendations, and comments, it transforms YouTube into a distraction-free environment—all completely customizable from your extension popup.

[**✅ Install from Chrome Web Store**](https://chromewebstore.google.com/detail/youfoculy/your_extension_id_here)

---

## ✨ Features

- **Declutter YouTube**: Instantly hide YouTube Shorts, recommended videos, and the comment section.
- **Focus Mode**: A dedicated toggle to remove the most distracting UI elements at once.
- **Ad Handling**: Attempts to skip and remove intrusive video ads smoothly.
- **Minimalist Popup UI**: Quickly toggle any individual feature on or off via the extension popup.
- **Persistent State**: Remembering your customized setup securely via `chrome.storage.sync`.

---

## 🔒 Privacy & Architecture

This extension puts your privacy first:
- **No Data Collection**: No external servers are contacted, and no browsing data is collected. Settings are only synced through your Chrome profile.
- **Client-Side Only**: Runs entirely in the browser using the latest MV3 standards.
- **DOM/CSS Manipulation**: Relies on safe, non-intrusive DOM observation and CSS class toggling rather than restrictive network-level ad-blocking (meaning no MV3 `declarativeNetRequest` rules are required).

*Note: Since YouTube frequently changes its layout, the extension actively uses `MutationObserver` to respond. Occasional updates might be necessary to adapt to new YouTube structure changes.*

---

## 💻 Installation (Developer Mode)

To manually install or test the extension locally:

1. Clone or download this project folder (e.g., `focus-tube/`).
2. Open Google Chrome and go to `chrome://extensions`.
3. Enable **Developer mode** in the top right corner.
4. Click **Load unpacked** and select the extension folder.
5. Visit [YouTube](https://youtube.com) and test out your clean feed!

---

## 💬 Support & Feedback

If you run into issues due to an unexpected YouTube layout update, or have a suggestion, please [open an issue](https://github.com/yourusername/youfoculy/issues) on GitHub.

If this extension has helped your productivity, please consider leaving a ⭐️ rating on the **Chrome Web Store**!
