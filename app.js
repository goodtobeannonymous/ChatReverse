(() => {
  "use strict";
  const OWNER = "goodtobeannonymous";
  const REPO = "ChatReverse";
  const MANIFEST = "assets/release-manifest.json";
  const $ = id => document.getElementById(id);
  const formatCount = value => Number.isFinite(Number(value))
    ? Math.max(0, Math.floor(Number(value))).toLocaleString()
    : "—";
  const formatSize = value => `${(Number(value) / 1048576).toFixed(2)} MB`;
  const formatDate = value => {
    const date = new Date(value);
    return Number.isNaN(date.getTime()) ? "Date unavailable" :
      date.toLocaleDateString(undefined, {year:"numeric",month:"short",day:"numeric"});
  };
  const safeAsset = value => {
    try {
      const url = new URL(value);
      return url.protocol === "https:" && url.hostname === "github.com" &&
        !url.username && !url.password &&
        url.pathname.startsWith(`/${OWNER}/${REPO}/releases/download/`) ? url.href : null;
    } catch { return null; }
  };
  const safeRelease = value => {
    try {
      const url = new URL(value);
      return url.protocol === "https:" && url.hostname === "github.com" &&
        !url.username && !url.password &&
        url.pathname.startsWith(`/${OWNER}/${REPO}/releases/tag/`) ? url.href : null;
    } catch { return null; }
  };
  function renderEdition(record) {
    const key = String(record.edition || "").toLowerCase();
    if (!["lite","standard","pro"].includes(key)) return;
    const version = document.querySelector(`[data-version="${key}"]`);
    const meta = document.querySelector(`[data-edition-meta="${key}"]`);
    const download = document.querySelector(`[data-edition-download="${key}"]`);
    const release = document.querySelector(`[data-release-link="${key}"]`);
    const apkUrl = safeAsset(record.download_url);
    const releaseUrl = safeRelease(record.release_url);
    if (version) version.textContent = String(record.version || "—");
    if (meta) meta.textContent = `Android APK · ${formatSize(record.size_bytes)} · v${record.version}`;
    if (download) {
      if (apkUrl) {
        download.href = apkUrl;
        download.setAttribute("download", String(record.filename || "ChatReverse.apk"));
        download.removeAttribute("aria-disabled");
        download.classList.remove("is-disabled");
      } else {
        download.removeAttribute("href");
        download.setAttribute("aria-disabled", "true");
        download.classList.add("is-disabled");
      }
    }
    if (release && releaseUrl) release.href = releaseUrl;
  }
  function renderReleaseRows(records) {
    const list = $("releaseList");
    if (!list) return;
    list.replaceChildren();
    for (const record of records) {
      const row = document.createElement("div");
      row.className = "release";
      const left = document.createElement("div");
      const title = document.createElement("strong");
      const detail = document.createElement("small");
      const count = document.createElement("div");
      count.className = "count";
      title.textContent = `ChatReverse ${record.edition} · ${record.version}`;
      detail.textContent = `${record.filename} · ${formatSize(record.size_bytes)}`;
      count.textContent = `${formatCount(record.download_count)} downloads`;
      left.append(title, detail);
      row.append(left, count);
      list.append(row);
    }
  }
  async function init() {
    const year = $("year");
    if (year) year.textContent = String(new Date().getFullYear());
    try {
      const response = await fetch(MANIFEST, {
        method:"GET", credentials:"omit", cache:"no-cache",
        headers:{Accept:"application/json"}
      });
      if (!response.ok) throw new Error("Manifest unavailable");
      const data = await response.json();
      if (!data || !Array.isArray(data.editions)) throw new Error("Invalid release data");
      const records = data.editions.filter(item =>
        item && typeof item.edition === "string" &&
        /^\d+\.\d+\.\d+$/.test(String(item.version || "")) &&
        safeAsset(item.download_url) && safeRelease(item.release_url)
      );
      if (!records.length) throw new Error("No verified APK entries");
      records.forEach(renderEdition);
      renderReleaseRows(records);
      if ($("version")) $("version").textContent = String(data.latest_release?.version || "2.4.3");
      if ($("date")) $("date").textContent = `Updated ${formatDate(data.updated_at)}`;
      if ($("total")) $("total").textContent = formatCount(data.total_apk_downloads);
      if ($("latest")) $("latest").textContent = formatCount(data.latest_release?.apk_downloads);
      if ($("apiStatus")) {
        $("apiStatus").textContent = `Release statistics last refreshed ${formatDate(data.updated_at)}.`;
        $("apiStatus").className = "status";
      }
      if ($("downloadDesc")) $("downloadDesc").textContent = "Choose Lite, Standard or Pro to download the matching official APK.";
      if ($("downloadMeta")) $("downloadMeta").textContent = "Direct APK links are checked against the official ChatReverse repository.";
      ["downloadButton","heroDownload"].forEach(id => {
        const link = $(id);
        if (link) {
          link.href = "#editions";
          link.removeAttribute("aria-disabled");
          link.classList.remove("is-disabled");
        }
      });
    } catch (_) {
      if ($("apiStatus")) {
        $("apiStatus").textContent = "Release statistics are temporarily unavailable. Please check back soon.";
        $("apiStatus").className = "status error";
      }
      if ($("version")) $("version").textContent = "—";
      if ($("total")) $("total").textContent = "—";
      if ($("latest")) $("latest").textContent = "—";
    }
  }
  init();
})();
