(() => {
  "use strict";
  const OWNER = "goodtobeannonymous";
  const REPO = "ChatReverse";
  const MANIFEST = "assets/release-manifest.json";
  const $ = id => document.getElementById(id);
  const formatCount = value => Number.isFinite(Number(value)) ? Math.max(0, Math.floor(Number(value))).toLocaleString() : "—";
  const formatSize = value => Number.isFinite(Number(value)) && Number(value) > 0 ? `${(Number(value) / 1048576).toFixed(2)} MB` : "Size unavailable";
  const formatDate = value => {
    const date = new Date(value);
    return Number.isNaN(date.getTime()) ? "Date unavailable" : date.toLocaleDateString(undefined, {year:"numeric",month:"short",day:"numeric"});
  };
  const safeAsset = (value, filename) => {
    try {
      const url = new URL(value);
      const expectedPath = new RegExp(`^/${OWNER}/${REPO}/releases/download/[^/]+/${String(filename || "").replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}$`);
      return url.protocol === "https:" && url.hostname === "github.com" && !url.username && !url.password && expectedPath.test(url.pathname) ? url.href : null;
    } catch { return null; }
  };
  const safeRelease = value => {
    try {
      const url = new URL(value);
      return url.protocol === "https:" && url.hostname === "github.com" && !url.username && !url.password && new RegExp(`^/${OWNER}/${REPO}/releases/tag/[^/]+$`).test(url.pathname) ? url.href : null;
    } catch { return null; }
  };
  function disableAllDownloads() {
    document.querySelectorAll("[data-edition-download]").forEach(link => {
      link.removeAttribute("href");
      link.removeAttribute("download");
      link.setAttribute("aria-disabled", "true");
      link.classList.add("is-disabled");
    });
    const latest = $("downloadButton");
    if (latest) {
      latest.removeAttribute("href");
      latest.removeAttribute("download");
      latest.setAttribute("aria-disabled", "true");
      latest.classList.add("is-disabled");
      latest.textContent = "Download temporarily unavailable";
    }
  }
  function renderEdition(record) {
    const key = String(record.edition || "").toLowerCase();
    if (!["lite", "standard", "pro"].includes(key)) return null;
    const version = String(record.version || "");
    const filename = String(record.filename || "");
    const editionName = key === "lite" ? "Lite" : key === "standard" ? "Standard" : "Pro";
    if (!/^\d+\.\d+\.\d+$/.test(version) || filename !== `ChatReverse-${editionName}-${version}.apk`) return null;
    const apkUrl = safeAsset(record.download_url, filename);
    const releaseUrl = safeRelease(record.release_url);
    if (!apkUrl || !releaseUrl || !Number.isFinite(Number(record.size_bytes)) || Number(record.size_bytes) <= 0) return null;
    const versionNode = document.querySelector(`[data-version="${key}"]`);
    const meta = document.querySelector(`[data-edition-meta="${key}"]`);
    const download = document.querySelector(`[data-edition-download="${key}"]`);
    const release = document.querySelector(`[data-release-link="${key}"]`);
    if (versionNode) versionNode.textContent = version;
    if (meta) meta.textContent = `Android APK · ${formatSize(record.size_bytes)} · v${version}`;
    if (download) {
      download.href = apkUrl;
      download.download = filename;
      download.removeAttribute("aria-disabled");
      download.classList.remove("is-disabled");
    }
    if (release) release.href = releaseUrl;
    return {...record, edition:key, version, filename, download_url:apkUrl, release_url:releaseUrl};
  }
  function renderReleaseRows(records) {
    const list = $("releaseList");
    if (!list) return;
    list.replaceChildren();
    records.forEach(record => {
      const row = document.createElement("div"); row.className = "release-row";
      const info = document.createElement("div");
      const title = document.createElement("strong"); title.textContent = `ChatReverse ${record.edition} · ${record.version}`;
      const detail = document.createElement("small"); detail.textContent = `${record.filename} · ${formatSize(record.size_bytes)}`;
      info.append(title, detail);
      const count = document.createElement("span"); count.className = "release-count"; count.textContent = `${formatCount(record.download_count)} downloads`;
      row.append(info, count); list.append(row);
    });
  }
  function initMenu() {
    const button = $("menuToggle"); const links = $("navLinks");
    if (!button || !links) return;
    button.addEventListener("click", () => {
      const open = button.getAttribute("aria-expanded") !== "true";
      button.setAttribute("aria-expanded", String(open));
      button.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
      links.classList.toggle("is-open", open);
    });
    links.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
      links.classList.remove("is-open"); button.setAttribute("aria-expanded", "false"); button.setAttribute("aria-label", "Open navigation");
    }));
    document.addEventListener("keydown", event => {
      if (event.key === "Escape") { links.classList.remove("is-open"); button.setAttribute("aria-expanded", "false"); button.setAttribute("aria-label", "Open navigation"); }
    });
  }
  async function init() {
    disableAllDownloads();
    initMenu();
    if ($("year")) $("year").textContent = String(new Date().getFullYear());
    try {
      const response = await fetch(MANIFEST, {method:"GET", credentials:"omit", cache:"no-cache", headers:{Accept:"application/json"}});
      if (!response.ok) throw new Error("Release manifest unavailable");
      const data = await response.json();
      if (!data || !Array.isArray(data.editions)) throw new Error("Invalid release manifest");
      const seen = new Set();
      const records = data.editions.map(renderEdition).filter(record => {
        if (!record || seen.has(record.edition)) return false;
        seen.add(record.edition); return true;
      });
      if (!records.length) throw new Error("No verified APK entries");
      renderReleaseRows(records);
      const latest = data.latest_release || {};
      const latestVersion = String(latest.version || "");
      const latestFilename = String(latest.filename || "");
      const latestUrl = safeAsset(latest.download_url, latestFilename);
      const latestReleaseUrl = safeRelease(latest.release_url);
      const latestValid = /^v?\d+\.\d+\.\d+$/.test(latestVersion) &&
        /^ChatReverse-[A-Za-z0-9_-]+-\d+\.\d+\.\d+\.apk$/.test(latestFilename) &&
        latestUrl && latestReleaseUrl && Number.isFinite(Number(latest.size_bytes)) && Number(latest.size_bytes) > 0;
      if ($("version")) $("version").textContent = latestVersion || "—";
      if ($("date")) $("date").textContent = `Updated ${formatDate(data.updated_at)}`;
      if ($("total")) $("total").textContent = formatCount(data.total_apk_downloads);
      if ($("latest")) $("latest").textContent = formatCount(latest.apk_downloads);
      if ($("apiStatus")) { $("apiStatus").textContent = `Release data last refreshed ${formatDate(data.updated_at)}. Counts represent GitHub APK asset downloads, not unique visitors or confirmed installs.`; $("apiStatus").className = "status"; }
      if (latestValid && $("downloadButton")) {
        const link = $("downloadButton");
        link.href = latestUrl; link.download = latestFilename;
        link.removeAttribute("aria-disabled"); link.classList.remove("is-disabled");
        link.textContent = `Download latest APK · v${latestVersion.replace(/^v/, "")} ↓`;
        if ($("downloadDesc")) $("downloadDesc").textContent = "Get the latest verified stable ChatReverse APK directly from GitHub.";
        if ($("downloadMeta")) $("downloadMeta").textContent = `${latestFilename} · ${formatSize(latest.size_bytes)} · direct GitHub asset`;
      } else {
        if ($("downloadMeta")) $("downloadMeta").textContent = "No valid latest stable APK could be verified. Use one of the verified edition links above.";
      }
    } catch (_) {
      disableAllDownloads();
      if ($("apiStatus")) { $("apiStatus").textContent = "Release information is temporarily unavailable. Download links remain disabled until an official APK can be verified."; $("apiStatus").className = "status error"; }
      if ($("version")) $("version").textContent = "—";
      if ($("total")) $("total").textContent = "—";
      if ($("latest")) $("latest").textContent = "—";
      if ($("date")) $("date").textContent = "Release data unavailable";
      if ($("downloadDesc")) $("downloadDesc").textContent = "The latest APK could not be verified right now.";
      if ($("downloadMeta")) $("downloadMeta").textContent = "Please try again later. No unverified download link is shown.";
    }
  }
  init();
})();

// Basic copy/drag/context-menu friction; this does not prevent screenshots or developer tools.
document.addEventListener("contextmenu", event => {
  if (event.target.closest("img, svg")) event.preventDefault();
});
document.addEventListener("dragstart", event => {
  if (event.target.closest("img, svg")) event.preventDefault();
});
document.addEventListener("copy", event => {
  if (!event.target.closest("input, textarea, [contenteditable='true']")) event.preventDefault();
});
