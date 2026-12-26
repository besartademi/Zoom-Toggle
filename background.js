async function selectedZoom() {
  const { zoom } = await chrome.storage.local.get({ zoom: 1.1 });
  return zoom;
}

async function applyZoom(tabId, zoom) {
  if (tabId == null) return;
  try {
    if (Math.abs(await chrome.tabs.getZoom(tabId) - zoom) > 0.001) {
      await chrome.tabs.setZoom(tabId, zoom);
    }
  } catch {
    // Chrome restricts some pages, and tabs can close during navigation.
  }
}

async function updateAllTabs() {
  const zoom = await selectedZoom();
  await chrome.action.setTitle({
    title: `Zoom all tabs to ${zoom === 1.1 ? 100 : 110}%`,
  });
  const tabs = await chrome.tabs.query({});
  await Promise.all(tabs.map(tab => applyZoom(tab.id, zoom)));
}

chrome.action.onClicked.addListener(async () => {
  const zoom = await selectedZoom();
  await chrome.storage.local.set({ zoom: zoom === 1.1 ? 1 : 1.1 });
  await updateAllTabs();
});

chrome.runtime.onInstalled.addListener(updateAllTabs);
chrome.runtime.onStartup.addListener(updateAllTabs);
chrome.tabs.onUpdated.addListener(async (tabId, change) => {
  if (change.status === "complete") {
    await applyZoom(tabId, await selectedZoom());
  }
});
