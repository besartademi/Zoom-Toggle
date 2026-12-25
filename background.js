function nextZoom(current) {
  return Math.abs(current - 1.1) < 0.01 ? 1 : 1.1;
}

chrome.action.onClicked.addListener(async ({ id }) => {
  if (id == null) return;
  try {
    const current = await chrome.tabs.getZoom(id);
    await chrome.tabs.setZoom(id, nextZoom(current));
  } catch (error) {
    console.warn("Could not change zoom on this page:", error);
  }
});

async function refreshTitle(tabId) {
  if (tabId == null) return;
  try {
    const zoom = await chrome.tabs.getZoom(tabId);
    const target = Math.round(nextZoom(zoom) * 100);
    await chrome.action.setTitle({ tabId, title: `Zoom to ${target}%` });
  } catch {
    // The tab may have closed while Chrome was reading its zoom.
  }
}

async function refreshActiveTabs() {
  const tabs = await chrome.tabs.query({ active: true });
  await Promise.all(tabs.map(({ id }) => refreshTitle(id)));
}

chrome.runtime.onInstalled.addListener(refreshActiveTabs);
chrome.runtime.onStartup.addListener(refreshActiveTabs);
chrome.tabs.onActivated.addListener(({ tabId }) => refreshTitle(tabId));
chrome.tabs.onZoomChange.addListener(({ tabId }) => refreshTitle(tabId));
chrome.tabs.onUpdated.addListener((tabId, change, tab) => {
  if (tab.active && change.status === "complete") refreshTitle(tabId);
});
