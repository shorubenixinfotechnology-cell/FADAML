// FADAML Content Script - Fake Advertisement Detection with Safety Protection

;(() => {
  if (window.__FADAML_LOADED__) return
  window.__FADAML_LOADED__ = true

  // Ad element selectors
  const AD_SELECTORS = [
    "[data-ad]",
    "[data-ad-slot]",
    ".ad",
    ".ads",
    ".advertisement",
    ".ad-container",
    ".ad-wrapper",
    '[id*="google_ads"]',
    '[id*="ad-"]',
    '[class*="ad-"]',
    ".sponsored",
    ".promoted",
    '[data-testid*="ad"]',
    "ins.adsbygoogle",
    ".dfp-ad",
    ".ad-unit",
  ]

  // Suspicious patterns for fake ad detection
  const SUSPICIOUS_PATTERNS = [
    /free\s*(iphone|money|gift|prize)/i,
    /you\s*(won|winner|selected)/i,
    /claim\s*(now|your|prize)/i,
    /limited\s*time\s*offer/i,
    /act\s*now/i,
    /congratulations/i,
    /\$\d+,?\d*\s*(free|prize|won)/i,
    /click\s*here\s*now/i,
    /urgent/i,
    /exclusive\s*deal/i,
    /100%\s*free/i,
    /no\s*credit\s*card/i,
    /instant\s*access/i,
    /secret\s*(method|trick)/i,
    /doctors?\s*hate/i,
    /weird\s*trick/i,
  ]

  const PHISHING_PATTERNS = [
    /verify\s*(your)?\s*account/i,
    /account\s*(suspended|locked|disabled)/i,
    /update\s*(your)?\s*(payment|billing)/i,
    /password\s*(expired|reset|change)/i,
    /security\s*alert/i,
    /unusual\s*(activity|login)/i,
    /confirm\s*(identity|information)/i,
    /your\s*account\s*will\s*be\s*(closed|terminated)/i,
    /login\s*attempt\s*blocked/i,
    /unauthorized\s*access/i,
  ]

  const MALICIOUS_URL_PATTERNS = [
    /bit\.ly/i,
    /tinyurl\.com/i,
    /goo\.gl/i,
    /t\.co/i,
    /is\.gd/i,
    /buff\.ly/i,
    /ow\.ly/i,
    /adf\.ly/i,
    /shorte\.st/i,
    /bc\.vc/i,
  ]

  const SUSPICIOUS_DOMAIN_PATTERNS = [
    /paypal.*\.(?!com)/i,
    /amazon.*\.(?!com)/i,
    /google.*\.(?!com)/i,
    /microsoft.*\.(?!com)/i,
    /apple.*\.(?!com)/i,
    /facebook.*\.(?!com)/i,
    /bank.*\.(xyz|tk|ml|ga|cf)/i,
    /login.*\.(xyz|tk|ml|ga|cf)/i,
    /secure.*\.(xyz|tk|ml|ga|cf)/i,
  ]

  let isEnabled = true
  let autoBlock = false
  let realTimeAlerts = true
  let globalStats = { scanned: 0, blocked: 0, phishing: 0 }
  let pageStats = { scanned: 0, blocked: 0, phishing: 0 }

  // Load initial state
  window.chrome.storage.local.get(["enabled", "stats", "autoBlock", "realTimeAlerts"], (result) => {
    isEnabled = result.enabled !== false
    autoBlock = result.autoBlock === true
    realTimeAlerts = result.realTimeAlerts !== false
    globalStats = result.stats || { scanned: 0, blocked: 0, phishing: 0 }
  })

  window.chrome.storage.onChanged.addListener((changes) => {
    if (changes.autoBlock) autoBlock = changes.autoBlock.newValue
    if (changes.realTimeAlerts) realTimeAlerts = changes.realTimeAlerts.newValue
    if (changes.enabled) {
      isEnabled = changes.enabled.newValue
      if (isEnabled) scanPage()
      else removeAllBadges()
    }
  })

  window.chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
    try {
      if (message.type === "TOGGLE_PROTECTION") {
        isEnabled = message.enabled
        if (!isEnabled) {
          removeAllBadges()
          pageStats = { scanned: 0, blocked: 0, phishing: 0 }
        } else {
          scanPage()
        }
        sendResponse({ success: true })
      } else if (message.type === "MANUAL_SCAN") {
        scanPage()
        sendResponse({ success: true, stats: pageStats, globalStats })
      } else if (message.type === "PING") {
        sendResponse({ success: true, loaded: true })
      } else if (message.type === "GET_PAGE_STATS") {
        sendResponse({ success: true, stats: pageStats })
      } else if (message.type === "UPDATE_SETTINGS") {
        if (message.autoBlock !== undefined) autoBlock = message.autoBlock
        if (message.realTimeAlerts !== undefined) realTimeAlerts = message.realTimeAlerts
        sendResponse({ success: true })
      }
    } catch (error) {
      sendResponse({ success: false, error: error.message })
    }
    return true
  })

  function detectPhishing(element) {
    const text = element.textContent || ""
    const links = element.querySelectorAll("a")
    let isPhishing = false
    const reasons = []

    PHISHING_PATTERNS.forEach((pattern) => {
      if (pattern.test(text)) {
        isPhishing = true
        reasons.push("Phishing language detected")
      }
    })

    links.forEach((link) => {
      const href = link.href || ""
      SUSPICIOUS_DOMAIN_PATTERNS.forEach((pattern) => {
        if (pattern.test(href)) {
          isPhishing = true
          reasons.push("Suspicious domain detected")
        }
      })
    })

    return { isPhishing, reasons: [...new Set(reasons)] }
  }

  function scanLinks(element) {
    const links = element.querySelectorAll("a")
    const maliciousLinks = []

    links.forEach((link) => {
      const href = link.href || ""
      MALICIOUS_URL_PATTERNS.forEach((pattern) => {
        if (pattern.test(href)) {
          maliciousLinks.push({ element: link, url: href, reason: "Shortened/suspicious URL" })
        }
      })
      SUSPICIOUS_DOMAIN_PATTERNS.forEach((pattern) => {
        if (pattern.test(href)) {
          maliciousLinks.push({ element: link, url: href, reason: "Fake domain detected" })
        }
      })
    })

    return maliciousLinks
  }

  // Analyze ad content
  function analyzeAd(element) {
    const text = element.textContent || ""
    const links = element.querySelectorAll("a")

    let riskScore = 0
    const reasons = []
    let threatType = "fake_ad"

    // Check for phishing first (higher priority)
    const phishingResult = detectPhishing(element)
    if (phishingResult.isPhishing) {
      riskScore += 50
      reasons.push(...phishingResult.reasons)
      threatType = "phishing"
    }

    // Check for suspicious text patterns
    SUSPICIOUS_PATTERNS.forEach((pattern) => {
      if (pattern.test(text)) {
        riskScore += 20
        reasons.push("Suspicious text pattern")
      }
    })

    // Check for excessive exclamation marks
    const exclamationCount = (text.match(/!/g) || []).length
    if (exclamationCount > 3) {
      riskScore += 10
      reasons.push("Excessive punctuation")
    }

    // Check for all caps text
    const capsRatio = (text.match(/[A-Z]/g) || []).length / text.length
    if (capsRatio > 0.5 && text.length > 20) {
      riskScore += 15
      reasons.push("Excessive capitalization")
    }

    // Check for suspicious domains in links
    const maliciousLinks = scanLinks(element)
    if (maliciousLinks.length > 0) {
      riskScore += 25 * maliciousLinks.length
      maliciousLinks.forEach((ml) => reasons.push(ml.reason))
      if (threatType !== "phishing") threatType = "malicious_link"
    }

    // Normalize score to 0-100
    riskScore = Math.min(100, riskScore)

    return {
      isFake: riskScore >= 40,
      isPhishing: threatType === "phishing",
      isMalicious: threatType === "malicious_link",
      threatType,
      score: riskScore,
      reasons: [...new Set(reasons)],
      maliciousLinks,
    }
  }

  function showThreatNotification(analysis) {
    if (!realTimeAlerts) return

    const notification = document.createElement("div")
    notification.className = "fadaml-notification"
    notification.setAttribute("data-fadaml-notif", "true")

    const icon = analysis.isPhishing
      ? `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10"/><path d="M12 8v4"/><path d="M12 16h.01"/></svg>`
      : `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>`

    const title = analysis.isPhishing ? "Phishing Attempt Detected!" : "Fake Advertisement Blocked!"
    const color = analysis.isPhishing ? "#dc2626" : "#ef4444"

    notification.innerHTML = `
      <div style="display:flex;align-items:flex-start;gap:12px;">
        <div style="color:${color};flex-shrink:0;">${icon}</div>
        <div style="flex:1;">
          <div style="font-weight:600;font-size:14px;margin-bottom:4px;">${title}</div>
          <div style="font-size:12px;color:#a1a1aa;">${analysis.reasons.slice(0, 2).join(", ")}</div>
        </div>
        <button class="fadaml-notif-close" style="background:none;border:none;color:#71717a;cursor:pointer;padding:4px;">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 6L6 18"/><path d="M6 6l12 12"/></svg>
        </button>
      </div>
    `

    notification.style.cssText = `
      position: fixed;
      top: 16px;
      right: 16px;
      background: #18181b;
      border: 1px solid ${color};
      border-radius: 12px;
      padding: 16px;
      max-width: 320px;
      z-index: 2147483647;
      font-family: -apple-system, BlinkMacSystemFont, sans-serif;
      color: #fafafa;
      box-shadow: 0 8px 32px rgba(0,0,0,0.4);
      animation: fadeInSlide 0.3s ease;
    `

    // Add animation styles if not present
    if (!document.getElementById("fadaml-styles")) {
      const style = document.createElement("style")
      style.id = "fadaml-styles"
      style.textContent = `
        @keyframes fadeInSlide {
          from { opacity: 0; transform: translateX(20px); }
          to { opacity: 1; transform: translateX(0); }
        }
        @keyframes fadeOutSlide {
          from { opacity: 1; transform: translateX(0); }
          to { opacity: 0; transform: translateX(20px); }
        }
      `
      document.head.appendChild(style)
    }

    document.body.appendChild(notification)

    const closeBtn = notification.querySelector(".fadaml-notif-close")
    closeBtn.addEventListener("click", () => {
      notification.style.animation = "fadeOutSlide 0.3s ease forwards"
      setTimeout(() => notification.remove(), 300)
    })

    // Auto dismiss after 5 seconds
    setTimeout(() => {
      if (notification.parentNode) {
        notification.style.animation = "fadeOutSlide 0.3s ease forwards"
        setTimeout(() => notification.remove(), 300)
      }
    }, 5000)
  }

  // Create badge element
  function createBadge(analysis) {
    const badge = document.createElement("div")
    badge.className = "fadaml-badge"
    badge.setAttribute("data-fadaml", "true")

    if (analysis.isPhishing) {
      badge.innerHTML = `
        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10"/>
          <path d="M12 8v4"/>
          <path d="M12 16h.01"/>
        </svg>
        <span>Phishing!</span>
      `
      badge.style.cssText = `
        position: absolute;
        top: -8px;
        right: -8px;
        background: #dc2626;
        color: white;
        padding: 4px 8px;
        border-radius: 12px;
        font-size: 11px;
        font-weight: 600;
        display: flex;
        align-items: center;
        gap: 4px;
        z-index: 10000;
        font-family: -apple-system, BlinkMacSystemFont, sans-serif;
        box-shadow: 0 2px 8px rgba(220, 38, 38, 0.5);
        cursor: pointer;
        animation: pulse 1.5s infinite;
      `
    } else if (analysis.isFake) {
      badge.innerHTML = `
        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/>
          <line x1="12" y1="9" x2="12" y2="13"/>
          <line x1="12" y1="17" x2="12.01" y2="17"/>
        </svg>
        <span>Fake (${analysis.score}%)</span>
      `
      badge.style.cssText = `
        position: absolute;
        top: -8px;
        right: -8px;
        background: #ef4444;
        color: white;
        padding: 4px 8px;
        border-radius: 12px;
        font-size: 11px;
        font-weight: 600;
        display: flex;
        align-items: center;
        gap: 4px;
        z-index: 10000;
        font-family: -apple-system, BlinkMacSystemFont, sans-serif;
        box-shadow: 0 2px 8px rgba(239, 68, 68, 0.4);
        cursor: pointer;
      `
    } else {
      badge.innerHTML = `
        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10"/>
          <path d="M9 12l2 2 4-4"/>
        </svg>
        <span>Safe</span>
      `
      badge.style.cssText = `
        position: absolute;
        top: -8px;
        right: -8px;
        background: #22c55e;
        color: white;
        padding: 4px 8px;
        border-radius: 12px;
        font-size: 11px;
        font-weight: 600;
        display: flex;
        align-items: center;
        gap: 4px;
        z-index: 10000;
        font-family: -apple-system, BlinkMacSystemFont, sans-serif;
        box-shadow: 0 2px 8px rgba(34, 197, 94, 0.4);
        cursor: pointer;
      `
    }

    return badge
  }

  function createBlockOverlay(element, analysis) {
    const overlay = document.createElement("div")
    overlay.className = "fadaml-block-overlay"
    overlay.setAttribute("data-fadaml-overlay", "true")

    const title = analysis.isPhishing ? "Phishing Content Blocked" : "Dangerous Ad Blocked"
    const desc = analysis.isPhishing
      ? "This content appears to be a phishing attempt trying to steal your information."
      : "This advertisement has been flagged as potentially harmful."

    overlay.innerHTML = `
      <div style="text-align:center;padding:20px;">
        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#ef4444" stroke-width="2" style="margin-bottom:8px;">
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10"/>
          <path d="M12 8v4"/>
          <path d="M12 16h.01"/>
        </svg>
        <div style="font-weight:600;font-size:14px;margin-bottom:4px;color:#fafafa;">${title}</div>
        <div style="font-size:12px;color:#a1a1aa;margin-bottom:12px;">${desc}</div>
        <button class="fadaml-show-anyway" style="background:#27272a;border:1px solid #3f3f46;color:#a1a1aa;padding:6px 12px;border-radius:6px;font-size:11px;cursor:pointer;">Show Anyway</button>
      </div>
    `

    overlay.style.cssText = `
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      background: rgba(10,10,11,0.95);
      backdrop-filter: blur(4px);
      display: flex;
      align-items: center;
      justify-content: center;
      z-index: 9999;
      font-family: -apple-system, BlinkMacSystemFont, sans-serif;
      border-radius: 8px;
    `

    const showBtn = overlay.querySelector(".fadaml-show-anyway")
    showBtn.addEventListener("click", () => {
      overlay.remove()
    })

    return overlay
  }

  // Mark ad element
  function markAd(element, analysis) {
    if (element.hasAttribute("data-fadaml-scanned")) return

    element.setAttribute("data-fadaml-scanned", "true")
    element.style.position = "relative"

    const badge = createBadge(analysis)
    element.appendChild(badge)

    if (analysis.isPhishing) {
      element.style.outline = "3px solid rgba(220, 38, 38, 0.7)"
      element.style.outlineOffset = "2px"
      globalStats.blocked++
      globalStats.phishing++
      pageStats.blocked++
      pageStats.phishing++

      if (autoBlock) {
        const overlay = createBlockOverlay(element, analysis)
        element.appendChild(overlay)
      }

      showThreatNotification(analysis)
    } else if (analysis.isFake) {
      element.style.outline = "2px solid rgba(239, 68, 68, 0.5)"
      element.style.outlineOffset = "2px"
      globalStats.blocked++
      pageStats.blocked++

      if (autoBlock && analysis.score >= 70) {
        const overlay = createBlockOverlay(element, analysis)
        element.appendChild(overlay)
      }

      showThreatNotification(analysis)
    } else {
      element.style.outline = "2px solid rgba(34, 197, 94, 0.3)"
      element.style.outlineOffset = "2px"
    }

    globalStats.scanned++
    pageStats.scanned++

    window.chrome.storage.local.set({ stats: globalStats })
  }

  // Remove all badges
  function removeAllBadges() {
    document.querySelectorAll("[data-fadaml-scanned]").forEach((el) => {
      el.removeAttribute("data-fadaml-scanned")
      el.style.outline = ""
      el.style.outlineOffset = ""
      const badge = el.querySelector(".fadaml-badge")
      if (badge) badge.remove()
      const overlay = el.querySelector(".fadaml-block-overlay")
      if (overlay) overlay.remove()
    })
    document.querySelectorAll("[data-fadaml-notif]").forEach((el) => el.remove())
  }

  function scanPageLinks() {
    const allLinks = document.querySelectorAll("a[href]")
    allLinks.forEach((link) => {
      if (link.hasAttribute("data-fadaml-link-scanned")) return

      const href = link.href || ""
      let isSuspicious = false

      MALICIOUS_URL_PATTERNS.forEach((pattern) => {
        if (pattern.test(href)) isSuspicious = true
      })
      SUSPICIOUS_DOMAIN_PATTERNS.forEach((pattern) => {
        if (pattern.test(href)) isSuspicious = true
      })

      if (isSuspicious) {
        link.setAttribute("data-fadaml-link-scanned", "true")
        link.style.position = "relative"

        // Add warning indicator
        const indicator = document.createElement("span")
        indicator.innerHTML = `
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#ef4444" stroke-width="2" style="vertical-align:middle;margin-left:4px;">
            <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/>
            <line x1="12" y1="9" x2="12" y2="13"/>
            <line x1="12" y1="17" x2="12.01" y2="17"/>
          </svg>
        `
        indicator.title = "FADAML: Suspicious link detected"
        link.appendChild(indicator)
      }
    })
  }

  // Scan page for ads
  function scanPage() {
    if (!isEnabled) return

    AD_SELECTORS.forEach((selector) => {
      try {
        document.querySelectorAll(selector).forEach((element) => {
          if (!element.hasAttribute("data-fadaml-scanned")) {
            const analysis = analyzeAd(element)
            markAd(element, analysis)
          }
        })
      } catch (e) {
        // Selector might be invalid, skip
      }
    })

    scanPageLinks()
  }

  // Initial scan
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", scanPage)
  } else {
    scanPage()
  }

  // Watch for dynamically loaded ads
  const observer = new MutationObserver((mutations) => {
    if (isEnabled) {
      scanPage()
    }
  })

  observer.observe(document.body, {
    childList: true,
    subtree: true,
  })
})()
