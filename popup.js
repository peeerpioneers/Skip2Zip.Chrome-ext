const cb = document.getElementById("toggle");

chrome.storage.local.get({ enabled: true }, ({ enabled }) => {
  cb.checked = enabled;
});

cb.addEventListener("change", () => {
  chrome.storage.local.set({ enabled: cb.checked });
});