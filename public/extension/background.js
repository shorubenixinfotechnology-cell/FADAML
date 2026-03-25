// FADAML Background Service Worker

// Declare chrome variable
const chrome = window.chrome

// Initialize stats on install
chrome.runtime.onInstalled.addListener(() => {
  chrome.storage.local.set({
    enabled: true,
    stats: { scanned: 0, blocked: 0 },
  })
})

// Handle messages from content script
chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (message.type === "ANALYZE_AD") {
    // In a real implementation, this would call the FADAML API
    // For now, we use the client-side analysis
    const analysis = analyzeWithML(message.data)
    sendResponse(analysis)
  }
  return true
})

// Simulated ML analysis (would be replaced with actual API call)
function analyzeWithML(data) {
  const { text, imageCount } = data

  // Simplified scoring logic
  let score = 0

  // Text analysis
  if (/free|won|prize|claim/i.test(text)) score += 30
  if (/urgent|limited|act now/i.test(text)) score += 20
  if ((text.match(/!/g) || []).length > 3) score += 10

  return {
    isFake: score >= 40,
    score: Math.min(100, score),
    confidence: 0.87,
  }
}

// Update badge icon based on page status
chrome.tabs.onUpdated.addListener((tabId, changeInfo, tab) => {
  if (changeInfo.status === "complete") {
    // Reset stats for new page
    chrome.storage.local.set({
      stats: { scanned: 0, blocked: 0 },
    })
  }
})
