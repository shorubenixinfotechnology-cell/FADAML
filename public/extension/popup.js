// FADAML Extension Popup Script with Safety Protection

document.addEventListener("DOMContentLoaded", () => {
  const scannedEl = document.getElementById("scanned")
  const blockedEl = document.getElementById("blocked")
  const phishingEl = document.getElementById("phishing")
  const statusEl = document.getElementById("status")
  const statusDot = document.querySelector(".status-dot")
  const headerStatus = document.querySelector(".status")
  const toggleEl = document.getElementById("protection-toggle")
  const autoblockToggle = document.getElementById("autoblock-toggle")
  const alertsToggle = document.getElementById("alerts-toggle")
  const scanBtn = document.getElementById("scan-btn")

  function updatePageStatus(pageStats) {
    if (pageStats.phishing > 0) {
      statusEl.textContent = `${pageStats.phishing} Phishing!`
      statusEl.className = "stat-value warning"
      statusDot.style.background = "#f59e0b"
      headerStatus.style.color = "#f59e0b"
      headerStatus.innerHTML = `<div class="status-dot" style="background:#f59e0b"></div>Warning`
    } else if (pageStats.blocked > 0) {
      statusEl.textContent = `${pageStats.blocked} Threat${pageStats.blocked > 1 ? "s" : ""}`
      statusEl.className = "stat-value danger"
      statusDot.style.background = "#ef4444"
      headerStatus.style.color = "#ef4444"
      headerStatus.innerHTML = `<div class="status-dot" style="background:#ef4444"></div>Threats Found`
    } else if (pageStats.scanned > 0) {
      statusEl.textContent = "Safe"
      statusEl.className = "stat-value safe"
      statusDot.style.background = "#22c55e"
      headerStatus.style.color = "#22c55e"
      headerStatus.innerHTML = `<div class="status-dot"></div>Protected`
    } else {
      statusEl.textContent = "No Ads"
      statusEl.className = "stat-value"
      statusEl.style.color = "#a1a1aa"
    }
  }

  async function loadStats() {
    // Load global stats and settings from storage
    window.chrome.storage.local.get(["stats", "enabled", "autoBlock", "realTimeAlerts"], (result) => {
      const stats = result.stats || { scanned: 0, blocked: 0, phishing: 0 }
      const enabled = result.enabled !== false
      const autoBlock = result.autoBlock === true
      const realTimeAlerts = result.realTimeAlerts !== false

      scannedEl.textContent = stats.scanned
      blockedEl.textContent = stats.blocked
      phishingEl.textContent = stats.phishing || 0

      // Update toggle states
      if (!enabled) {
        toggleEl.classList.remove("active")
        headerStatus.innerHTML = `<div class="status-dot" style="background:#71717a"></div>Disabled`
        headerStatus.style.color = "#71717a"
      }
      if (autoBlock) autoblockToggle.classList.add("active")
      if (!realTimeAlerts) alertsToggle.classList.remove("active")
    })

    // Get current page stats
    const pageStats = await sendMessageToContentScript({ type: "GET_PAGE_STATS" })
    if (pageStats && pageStats.success) {
      updatePageStatus(pageStats.stats)
    }
  }

  loadStats()

  async function sendMessageToContentScript(message) {
    try {
      const [tab] = await window.chrome.tabs.query({ active: true, currentWindow: true })

      if (!tab || !tab.id) {
        return null
      }

      if (
        tab.url.startsWith("chrome://") ||
        tab.url.startsWith("chrome-extension://") ||
        tab.url.startsWith("edge://") ||
        tab.url.startsWith("about:") ||
        tab.url.startsWith("file://")
      ) {
        statusEl.textContent = "N/A"
        statusEl.className = "stat-value"
        statusEl.style.color = "#71717a"
        return null
      }

      try {
        const response = await window.chrome.tabs.sendMessage(tab.id, message)
        return response
      } catch (err) {
        await window.chrome.scripting.executeScript({
          target: { tabId: tab.id },
          files: ["content.js"],
        })
        const response = await window.chrome.tabs.sendMessage(tab.id, message)
        return response
      }
    } catch (error) {
      return null
    }
  }

  // Protection toggle
  toggleEl.addEventListener("click", async () => {
    toggleEl.classList.toggle("active")
    const enabled = toggleEl.classList.contains("active")
    window.chrome.storage.local.set({ enabled })

    if (enabled) {
      headerStatus.innerHTML = `<div class="status-dot"></div>Active`
      headerStatus.style.color = "#22c55e"
    } else {
      headerStatus.innerHTML = `<div class="status-dot" style="background:#71717a"></div>Disabled`
      headerStatus.style.color = "#71717a"
    }

    await sendMessageToContentScript({ type: "TOGGLE_PROTECTION", enabled })

    if (enabled) {
      const pageStats = await sendMessageToContentScript({ type: "GET_PAGE_STATS" })
      if (pageStats && pageStats.success) {
        updatePageStatus(pageStats.stats)
      }
    }
  })

  // Auto-block toggle
  autoblockToggle.addEventListener("click", async () => {
    autoblockToggle.classList.toggle("active")
    const autoBlock = autoblockToggle.classList.contains("active")
    window.chrome.storage.local.set({ autoBlock })
    await sendMessageToContentScript({ type: "UPDATE_SETTINGS", autoBlock })
  })

  // Real-time alerts toggle
  alertsToggle.addEventListener("click", async () => {
    alertsToggle.classList.toggle("active")
    const realTimeAlerts = alertsToggle.classList.contains("active")
    window.chrome.storage.local.set({ realTimeAlerts })
    await sendMessageToContentScript({ type: "UPDATE_SETTINGS", realTimeAlerts })
  })

  // Manual scan
  scanBtn.addEventListener("click", async () => {
    scanBtn.disabled = true
    scanBtn.innerHTML = `
      <svg class="spin" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
        <path d="M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8"/>
        <path d="M21 3v5h-5"/>
      </svg>
      Scanning...
    `

    const result = await sendMessageToContentScript({ type: "MANUAL_SCAN" })

    setTimeout(async () => {
      scanBtn.disabled = false
      scanBtn.innerHTML = `
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <path d="M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8"/>
          <path d="M21 3v5h-5"/>
        </svg>
        Scan Current Page
      `

      window.chrome.storage.local.get(["stats"], (result) => {
        const stats = result.stats || { scanned: 0, blocked: 0, phishing: 0 }
        scannedEl.textContent = stats.scanned
        blockedEl.textContent = stats.blocked
        phishingEl.textContent = stats.phishing || 0
      })

      const pageStats = await sendMessageToContentScript({ type: "GET_PAGE_STATS" })
      if (pageStats && pageStats.success) {
        updatePageStatus(pageStats.stats)
      }
    }, 1500)
  })
})
