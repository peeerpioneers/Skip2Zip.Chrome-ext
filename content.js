let enabled = true;
const zipCache = new Map();

// Fast offline fallback for common test ZIPs
const LOCAL_ZIPS = {
  "76102": { city: "Fort Worth", stateAbbr: "TX", stateName: "Texas", country: "US" },
  "84075": { city: "Roy", stateAbbr: "UT", stateName: "Utah", country: "US" }
};

chrome.storage.local.get({ enabled: true }, (data) => {
  enabled = data.enabled;
});

chrome.storage.onChanged.addListener((changes) => {
  if (changes.enabled) enabled = changes.enabled.newValue;
});

async function lookupZip(zip) {
  if (zipCache.has(zip)) return zipCache.get(zip);

  if (Object.prototype.hasOwnProperty.call(LOCAL_ZIPS, zip)) {
    const local = LOCAL_ZIPS[zip];
    zipCache.set(zip, local);
    return local;
  }

  try {
    const res = await fetch(`https://api.zippopotam.us/us/${zip}`);
    if (!res.ok) return null;
    const data = await res.json();
    const place = data.places?.[0];
    if (!place) return null;

    const payload = {
      city: place["place name"],
      stateAbbr: place["state abbreviation"],
      stateName: place["state"],
      country: "US"
    };
    zipCache.set(zip, payload);
    return payload;
  } catch {
    return null;
  }
}

// Dispatches real input/change events so React/Vue forms accept the value
function setFieldValue(el, value) {
  if (!el || el.value) return;

  const proto =
    el.tagName === "SELECT"
      ? window.HTMLSelectElement.prototype
      : window.HTMLInputElement.prototype;
  const setter = Object.getOwnPropertyDescriptor(proto, "value")?.set;

  if (setter) {
    setter.call(el, value);
  } else {
    el.value = value;
  }

  el.dispatchEvent(new Event("input", { bubbles: true }));
  el.dispatchEvent(new Event("change", { bubbles: true }));
}

function isZipField(el) {
  if (!el || el.tagName !== "INPUT") return false;
  const hint = `${el.name || ""} ${el.id || ""} ${el.autocomplete || ""} ${el.placeholder || ""}`;
  return /zip|postal/i.test(hint);
}

document.addEventListener("input", async (e) => {
  if (!enabled) return;
  const el = e.target;
  if (!isZipField(el)) return;

  const zip = String(el.value || "").replace(/\D/g, "").slice(0, 5);
  if (zip.length !== 5) return;

  const hit = await lookupZip(zip);
  if (!hit) return;

  const scope = el.closest("form") || document;
  const city = scope.querySelector('[name*="city" i], [id*="city" i], [autocomplete="address-level2"]');
  const state = scope.querySelector('[name*="state" i], [id*="state" i], [autocomplete="address-level1"]');
  const country = scope.querySelector('[name*="country" i], [id*="country" i], [autocomplete="country"]');

  setFieldValue(city, hit.city);
  setFieldValue(state, hit.stateAbbr);
  setFieldValue(country, hit.country);
}, true);