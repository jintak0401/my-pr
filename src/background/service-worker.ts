// Background service worker for GitHub PR Manager

const ALARM_NAME = 'refreshPRs';
const REFRESH_INTERVAL = 5; // minutes

// Install alarm on extension install
chrome.runtime.onInstalled.addListener(() => {
  console.log('GitHub PR Manager installed');
  
  // Create periodic alarm
  chrome.alarms.create(ALARM_NAME, {
    periodInMinutes: REFRESH_INTERVAL,
  });
});

// Handle alarm events
chrome.alarms.onAlarm.addListener((alarm) => {
  if (alarm.name === ALARM_NAME) {
    console.log('Refreshing PR data...');
    // Send message to refresh data
    chrome.runtime.sendMessage({ type: 'REFRESH_PRS' }).catch(() => {
      // No listeners, which is fine
    });
  }
});

// Handle messages from content scripts or popup
chrome.runtime.onMessage.addListener((message, _sender, sendResponse) => {
  if (message.type === 'GET_PR_COUNT') {
    // Can be extended to return badge count
    sendResponse({ count: 0 });
  }
  return true;
});

// Clear cache on token change
chrome.storage.onChanged.addListener((changes, areaName) => {
  if (areaName === 'local' && changes['github-pr-manager-settings']) {
    const oldToken = changes['github-pr-manager-settings'].oldValue?.state?.githubToken;
    const newToken = changes['github-pr-manager-settings'].newValue?.state?.githubToken;
    
    if (oldToken !== newToken) {
      console.log('Token changed, clearing cache...');
      // Send message to clear cache
      chrome.runtime.sendMessage({ type: 'CLEAR_CACHE' }).catch(() => {
        // No listeners, which is fine
      });
    }
  }
});

