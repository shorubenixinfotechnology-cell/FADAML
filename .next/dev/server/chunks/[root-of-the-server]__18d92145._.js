module.exports = [
"[externals]/next/dist/compiled/next-server/app-route-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-route-turbo.runtime.dev.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/compiled/next-server/app-route-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-route-turbo.runtime.dev.js"));

module.exports = mod;
}),
"[externals]/next/dist/compiled/@opentelemetry/api [external] (next/dist/compiled/@opentelemetry/api, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/compiled/@opentelemetry/api", () => require("next/dist/compiled/@opentelemetry/api"));

module.exports = mod;
}),
"[externals]/next/dist/compiled/next-server/app-page-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-page-turbo.runtime.dev.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/work-unit-async-storage.external.js [external] (next/dist/server/app-render/work-unit-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/work-unit-async-storage.external.js", () => require("next/dist/server/app-render/work-unit-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/work-async-storage.external.js [external] (next/dist/server/app-render/work-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/work-async-storage.external.js", () => require("next/dist/server/app-render/work-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/shared/lib/no-fallback-error.external.js [external] (next/dist/shared/lib/no-fallback-error.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/shared/lib/no-fallback-error.external.js", () => require("next/dist/shared/lib/no-fallback-error.external.js"));

module.exports = mod;
}),
"[externals]/stream [external] (stream, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("stream", () => require("stream"));

module.exports = mod;
}),
"[externals]/events [external] (events, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("events", () => require("events"));

module.exports = mod;
}),
"[externals]/buffer [external] (buffer, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("buffer", () => require("buffer"));

module.exports = mod;
}),
"[externals]/util [external] (util, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("util", () => require("util"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/after-task-async-storage.external.js [external] (next/dist/server/app-render/after-task-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/after-task-async-storage.external.js", () => require("next/dist/server/app-render/after-task-async-storage.external.js"));

module.exports = mod;
}),
"[project]/app/api/download-extension/route.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "GET",
    ()=>GET
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$jszip$2f$lib$2f$index$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/jszip/lib/index.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/server.js [app-route] (ecmascript)");
;
;
async function GET() {
    try {
        const zip = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$jszip$2f$lib$2f$index$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"]();
        // Create the extension folder
        const extensionFolder = zip.folder("fadaml-extension");
        if (!extensionFolder) {
            throw new Error("Failed to create folder");
        }
        extensionFolder.file("manifest.json", JSON.stringify({
            manifest_version: 3,
            name: "FADAML - Fake Ad Detector",
            version: "1.0.0",
            description: "Detect fake advertisements in real-time using AutoML-powered machine learning",
            permissions: [
                "activeTab",
                "storage",
                "scripting"
            ],
            host_permissions: [
                "<all_urls>"
            ],
            action: {
                default_popup: "popup.html",
                default_icon: {
                    16: "icon16.svg",
                    48: "icon48.svg",
                    128: "icon128.svg"
                }
            },
            background: {
                service_worker: "background.js"
            },
            content_scripts: [
                {
                    matches: [
                        "<all_urls>"
                    ],
                    js: [
                        "content.js"
                    ],
                    css: [
                        "styles.css"
                    ]
                }
            ],
            icons: {
                16: "icon16.svg",
                48: "icon48.svg",
                128: "icon128.svg"
            }
        }, null, 2));
        // SVG icons
        const iconSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="#3b82f6"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="M9 12l2 2 4-4" stroke="white" stroke-width="2" fill="none"/></svg>`;
        extensionFolder.file("icon16.svg", iconSvg);
        extensionFolder.file("icon48.svg", iconSvg);
        extensionFolder.file("icon128.svg", iconSvg);
        // popup.html
        extensionFolder.file("popup.html", `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>FADAML</title>
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body { width: 320px; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; background: #0a0a0b; color: #fafafa; padding: 16px; }
    .header { display: flex; align-items: center; justify-content: space-between; margin-bottom: 16px; }
    .logo { display: flex; align-items: center; gap: 8px; }
    .logo svg { width: 24px; height: 24px; color: #3b82f6; }
    .logo span { font-weight: 700; font-size: 16px; }
    .status { display: flex; align-items: center; gap: 4px; font-size: 12px; color: #22c55e; }
    .status-dot { width: 8px; height: 8px; background: #22c55e; border-radius: 50%; animation: pulse 2s infinite; }
    @keyframes pulse { 0%, 100% { opacity: 1; } 50% { opacity: 0.5; } }
    .stats { display: flex; flex-direction: column; gap: 8px; margin-bottom: 16px; }
    .stat-item { display: flex; justify-content: space-between; align-items: center; background: #18181b; padding: 12px; border-radius: 8px; border: 1px solid #27272a; }
    .stat-label { font-size: 13px; color: #a1a1aa; }
    .stat-value { font-weight: 600; font-size: 14px; }
    .stat-value.safe { color: #22c55e; }
    .stat-value.danger { color: #ef4444; }
    .stat-value.primary { color: #3b82f6; }
    .toggle-section { background: #18181b; padding: 12px; border-radius: 8px; border: 1px solid #27272a; margin-bottom: 16px; }
    .toggle-row { display: flex; justify-content: space-between; align-items: center; }
    .toggle-label { font-size: 13px; }
    .toggle { position: relative; width: 44px; height: 24px; background: #27272a; border-radius: 12px; cursor: pointer; transition: background 0.2s; }
    .toggle.active { background: #3b82f6; }
    .toggle::after { content: ''; position: absolute; top: 2px; left: 2px; width: 20px; height: 20px; background: white; border-radius: 50%; transition: transform 0.2s; }
    .toggle.active::after { transform: translateX(20px); }
    .btn { width: 100%; padding: 10px; background: #3b82f6; color: white; border: none; border-radius: 8px; font-size: 13px; font-weight: 500; cursor: pointer; display: flex; align-items: center; justify-content: center; gap: 6px; transition: background 0.2s; }
    .btn:hover { background: #2563eb; }
    .btn:disabled { opacity: 0.6; cursor: not-allowed; }
    .notification { position: fixed; bottom: 10px; left: 10px; right: 10px; background: #374151; color: #f3f4f6; padding: 8px 12px; border-radius: 6px; font-size: 12px; text-align: center; display: none; }
    .footer { margin-top: 16px; text-align: center; font-size: 11px; color: #71717a; }
    .footer a { color: #3b82f6; text-decoration: none; }
    .spin { animation: spin 1s linear infinite; }
    @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
  </style>
</head>
<body>
  <div class="header">
    <div class="logo">
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10"/></svg>
      <span>FADAML</span>
    </div>
    <div class="status"><div class="status-dot"></div>Active</div>
  </div>
  <div class="stats">
    <div class="stat-item"><span class="stat-label">Ads Scanned</span><span class="stat-value primary" id="scanned">0</span></div>
    <div class="stat-item"><span class="stat-label">Threats Blocked</span><span class="stat-value danger" id="blocked">0</span></div>
    <div class="stat-item"><span class="stat-label">Page Status</span><span class="stat-value safe" id="status">Safe</span></div>
  </div>
  <div class="toggle-section">
    <div class="toggle-row"><span class="toggle-label">Enable Protection</span><div class="toggle active" id="toggle"></div></div>
  </div>
  <button class="btn" id="scan-btn">
    <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/></svg>
    Scan Current Page
  </button>
  <div class="notification" id="notification"></div>
  <div class="footer">Powered by <a href="#">FADAML AutoML</a></div>
  <script src="popup.js"></script>
</body>
</html>`);
        extensionFolder.file("popup.js", `document.addEventListener("DOMContentLoaded", () => {
  const toggle = document.getElementById("toggle");
  const scanBtn = document.getElementById("scan-btn");
  const scannedEl = document.getElementById("scanned");
  const blockedEl = document.getElementById("blocked");
  const statusEl = document.getElementById("status");
  const notificationEl = document.getElementById("notification");

  // Load initial stats
  chrome.storage.local.get(["enabled", "stats"], (result) => {
    if (result.enabled === false) toggle.classList.remove("active");
    if (result.stats) {
      scannedEl.textContent = result.stats.scanned || 0;
      blockedEl.textContent = result.stats.blocked || 0;
      if (result.stats.blocked > 0) {
        statusEl.textContent = "Threats Found";
        statusEl.className = "stat-value danger";
      }
    }
  });

  function showNotification(message) {
    notificationEl.textContent = message;
    notificationEl.style.display = "block";
    setTimeout(() => { notificationEl.style.display = "none"; }, 3000);
  }

  async function sendMessageSafely(message) {
    try {
      const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
      if (!tab || !tab.id) return null;
      
      // Skip browser internal pages
      if (tab.url.startsWith("chrome://") || tab.url.startsWith("chrome-extension://") || 
          tab.url.startsWith("edge://") || tab.url.startsWith("about:")) {
        showNotification("Cannot scan browser pages");
        return null;
      }

      try {
        return await chrome.tabs.sendMessage(tab.id, message);
      } catch (e) {
        // Try injecting content script first
        await chrome.scripting.executeScript({ target: { tabId: tab.id }, files: ["content.js"] });
        return await chrome.tabs.sendMessage(tab.id, message);
      }
    } catch (error) {
      showNotification("Unable to scan this page");
      return null;
    }
  }

  toggle.addEventListener("click", async () => {
    toggle.classList.toggle("active");
    const enabled = toggle.classList.contains("active");
    chrome.storage.local.set({ enabled });
    await sendMessageSafely({ type: "TOGGLE", enabled });
  });

  scanBtn.addEventListener("click", async () => {
    scanBtn.disabled = true;
    scanBtn.innerHTML = '<svg class="spin" xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 12a9 9 0 1 1-9-9"/></svg> Scanning...';
    
    await sendMessageSafely({ type: "SCAN" });
    
    setTimeout(() => {
      scanBtn.disabled = false;
      scanBtn.innerHTML = '<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/></svg> Scan Current Page';
      
      chrome.storage.local.get(["stats"], (result) => {
        if (result.stats) {
          scannedEl.textContent = result.stats.scanned || 0;
          blockedEl.textContent = result.stats.blocked || 0;
        }
      });
    }, 1500);
  });
});`);
        extensionFolder.file("content.js", `(function() {
  if (window.__FADAML_LOADED__) return;
  window.__FADAML_LOADED__ = true;

  const AD_SELECTORS = [".ad", ".ads", ".advertisement", "[data-ad]", ".sponsored", ".promoted", '[class*="ad-"]', '[id*="ad-"]'];
  const SUSPICIOUS = [/free.*prize/i, /you.*won/i, /claim.*now/i, /congratulations/i, /limited.*time/i, /act.*now/i, /click.*here/i];
  
  let stats = { scanned: 0, blocked: 0 };
  let enabled = true;

  chrome.storage.local.get(["stats", "enabled"], (result) => {
    stats = result.stats || { scanned: 0, blocked: 0 };
    enabled = result.enabled !== false;
  });

  function analyze(el) {
    const text = el.textContent || "";
    let score = 0;
    SUSPICIOUS.forEach(p => { if (p.test(text)) score += 25; });
    if ((text.match(/!/g) || []).length > 3) score += 15;
    const capsRatio = (text.match(/[A-Z]/g) || []).length / text.length;
    if (capsRatio > 0.5 && text.length > 20) score += 15;
    return { isFake: score >= 40, score: Math.min(100, score) };
  }

  function scan() {
    if (!enabled) return;
    AD_SELECTORS.forEach(sel => {
      try {
        document.querySelectorAll(sel).forEach(el => {
          if (el.dataset.fadaml) return;
          el.dataset.fadaml = "1";
          const result = analyze(el);
          stats.scanned++;
          if (result.isFake) {
            stats.blocked++;
            el.style.outline = "3px solid #ef4444";
            el.style.outlineOffset = "2px";
            const badge = document.createElement("div");
            badge.className = "fadaml-badge";
            badge.textContent = "FAKE (" + result.score + "%)";
            badge.style.cssText = "position:absolute;top:-8px;right:-8px;background:#ef4444;color:white;padding:4px 8px;font-size:11px;font-weight:bold;z-index:9999;border-radius:12px;font-family:system-ui;box-shadow:0 2px 8px rgba(239,68,68,0.4);";
            el.style.position = "relative";
            el.appendChild(badge);
          } else {
            el.style.outline = "2px solid rgba(34,197,94,0.3)";
          }
          chrome.storage.local.set({ stats });
        });
      } catch(e) {}
    });
  }

  chrome.runtime.onMessage.addListener((msg, sender, sendResponse) => {
    if (msg.type === "SCAN") { scan(); sendResponse({ success: true }); }
    if (msg.type === "TOGGLE") { enabled = msg.enabled; sendResponse({ success: true }); }
    if (msg.type === "PING") { sendResponse({ loaded: true }); }
    return true;
  });

  scan();
  new MutationObserver(() => { if (enabled) scan(); }).observe(document.body, { childList: true, subtree: true });
})();`);
        // background.js service worker
        extensionFolder.file("background.js", `chrome.runtime.onInstalled.addListener(() => {
  chrome.storage.local.set({ enabled: true, stats: { scanned: 0, blocked: 0 } });
});`);
        // styles.css
        extensionFolder.file("styles.css", `[data-fadaml] { transition: outline 0.3s ease; } .fadaml-badge { pointer-events: none; }`);
        // README
        extensionFolder.file("README.md", `# FADAML Chrome Extension

## Installation
1. Open Chrome and go to chrome://extensions
2. Enable "Developer mode" (toggle in top right)
3. Click "Load unpacked"
4. Select the fadaml-extension folder

## Usage
- Click the extension icon to view stats
- Toggle protection on/off
- Click "Scan Current Page" to manually scan

Note: The extension cannot scan browser internal pages (chrome://, about:, etc.)

Visit https://fadaml.com for more info.`);
        const zipBuffer = await zip.generateAsync({
            type: "arraybuffer",
            compression: "DEFLATE",
            compressionOptions: {
                level: 9
            }
        });
        return new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"](zipBuffer, {
            status: 200,
            headers: {
                "Content-Type": "application/zip",
                "Content-Disposition": 'attachment; filename="fadaml-extension.zip"',
                "Content-Length": zipBuffer.byteLength.toString()
            }
        });
    } catch (error) {
        console.error("ZIP generation error:", error);
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            error: "Failed to generate ZIP"
        }, {
            status: 500
        });
    }
}
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__18d92145._.js.map