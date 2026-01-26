function injectMouseMove(tabId) {
  chrome.scripting.executeScript({
    target: { tabId: tabId },
    func: () => {
      setInterval(() => {
        const event = new MouseEvent('mousemove', {
          bubbles: true,
          cancelable: true,
          clientX: Math.floor(Math.random() * window.innerWidth),
          clientY: Math.floor(Math.random() * window.innerHeight)
        });
        window.dispatchEvent(event);
        console.log("🟢 PresencePulse: mousemove dispatched");
      }, 295000); // Interval in milliseconds (adjust as needed)
    }
  });
}

// Listen for when a tab is activated
chrome.tabs.onActivated.addListener((activeInfo) => {
  chrome.tabs.get(activeInfo.tabId, (tab) => {
    if (tab.url && tab.url.startsWith("https://teams.microsoft.com")) {
      injectMouseMove(activeInfo.tabId);
    }
  });
});

// Listen for when a tab is updated (e.g., page reload)
chrome.tabs.onUpdated.addListener((tabId, changeInfo, tab) => {
  if (changeInfo.status === 'complete' && tab.url && tab.url.startsWith("https://teams.microsoft.com")) {
    injectMouseMove(tabId);
  }
});

let teamsWindowId = null; // Variable to track the Teams window

// Listen for clicks on the extension icon
chrome.action.onClicked.addListener(() => {
  if (teamsWindowId) {
    // If the window is already open, focus it
    chrome.windows.update(teamsWindowId, { focused: true }, (window) => {
      if (chrome.runtime.lastError) {
        // If the window ID is invalid (e.g., the window was closed), reset the ID and open a new window
        console.log("🟡 Teams window ID is invalid. Opening a new window.");
        teamsWindowId = null;
        openTeamsWindow();
      } else {
        console.log("🟢 Focused the existing Teams window.");
      }
    });
  } else {
    // If the window is not open, create a new one
    openTeamsWindow();
  }
});

// Function to open a new Teams window
function openTeamsWindow() {
  chrome.windows.create({
    url: "https://teams.microsoft.com",
    type: "popup", // Opens a frameless popup window without the address bar
    width: 1200,   // Optional: Set the width of the window
    height: 800    // Optional: Set the height of the window
  }, (window) => {
    console.log("🟢 Opened a new Teams window.");
    teamsWindowId = window.id; // Store the window ID
  });
}
