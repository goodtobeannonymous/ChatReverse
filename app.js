(() => {
  "use strict";
  const OWNER = "goodtobeannonymous";
  const REPO = "ChatReverse";
  const API = `https://api.github.com/repos/${OWNER}/${REPO}/releases?per_page=100`;
  const MANIFEST = "assets/release-manifest.json";
  const $ = id => document.getElementById(id);
  const editions = {
    lite: { version: "2.2.4", name: "ChatReverse-Lite-2.2.4.apk", size: 5042933, url: "https://github.com/goodtobeannonymous/ChatReverse/releases/download/2.2.4/ChatReverse-Lite-2.2.4.apk", release: "https://github.com/goodtobeannonymous/ChatReverse/releases/tag/2.2.4" },
    standard: { version: "2.3.0", name: "ChatReverse-Standard-2.3.0.apk", size: 5092145, url: "https://github.com/goodtobeannonymous/ChatReverse/releases/download/2.3.0/ChatReverse-Standard-2.3.0.apk", release: "https://github.com/goodtobeannonymous/ChatReverse/releases/tag/2.3.0" },
    pro: { version: "2.4.3", name: "ChatReverse-Pro-2.4.3.apk", size: 11332036, url: "https://github.com/goodtobeannonymous/ChatReverse/releases/download/2.4.3/ChatReverse-Pro-2.4.3.apk", release: "https://github.com/goodtobeannonymous/ChatReverse/releases/tag/2.4.3" }
  };
  const formatCount = value => Number.isFinite(Number(value)) ? Math.max(0, Math.floor(Number(value))).toLocaleString() : "—";
  const formatSize = value => `${(Number(value) / 1048576).toFixed(2)} MB`;
  const formatDate = value => {
    const d = new Date(value);
    return Number.isNaN(d.getTime()) ? "Date unavailable" : d.toLocaleDateString(undefined, {year:"numeric",month:"short",day:"numeric"});
  };
  const trustedAssetUrl = value => {
    try {
      const u = new URL(value);
      return u.protocol === "https:" && u.hostname === "github.com" && !u.username && !u.password &&
        u.pathname.startsWith(`/${OWNER}/${REPO}/releases/download/`) ? u.href : null;
    } catch { return null; }
  };
  const trustedReleaseUrl = value => {
    try {
      const u = new URL(value);
      return u.protocol === "https:" && u.hostname === "github.com" && !u.username && !u.password &&
        u.pathname.startsWith(`/${OWNER}/${REPO}/releases/tag/`) ? u.href : null;
    } catch { return null; }
  };
  function applyEdition(key, item) {
    const download = document.querySelector(`[data-edition-download="${key}"]`);
    const version = document.querySelector(`[data-version="${key}"]`);
    const meta = document.querySelector(`[data-edition-meta="${key}"]`);
    const release = document.querySelector(`[data-release-link="${key}"]`);
    const safeAsset = trustedAssetUrl(item.url);
    const safeRelease = trustedReleaseUrl(item.release);
    if (version) version.textContent = item.version;
    if (meta) meta.textContent = `Android APK · ${formatSize(item.size)} · v${item.version}`;
    if (download) {
      if (safeAsset) {
        download.href = safeAsset;
        download.removeAttribute("aria-disabled");
        download.classList.remove("is-disabled");
        download.setAttribute("download", item.name);
      } else {
        download.removeAttribute("href");
        download.setAttribute("aria-disabled", "true");
        download.classList.add("is-disabled");
      }
    }
    if (release && safeRelease) release.href = safeRelease;
  }
  async function loadManifest() {
    const response = await fetch(MANIFEST, {method:"GET", credentials:"omit", cache:"no-cache"});
    if (!response.ok) throw new Error("Release manifest unavailable");
    const records = await response.json();
    if (!Array.isArray(records)) throw new Error("Invalid release manifest");
    for (const record of records) {
      const key = String(record.edition || "").toLowerCase();
      if (!Object.prototype.hasOwnProperty.call(editions, key)) continue;
      const assetUrl = trustedAssetUrl(record.download_url);
      const releaseUrl = trustedReleaseUrl(record.release_url);
      if (!assetUrl || !releaseUrl || !/^\\d+\\.\\d+\\.\\d+$/.test(String(record.version || ""))) continue;
      editions[key] = {
        version: String(record.version),
        name: String(record.filename || ""),
        size: Number(record.size_bytes) || editions[key].size,
        url: assetUrl,
        release: releaseUrl
      };
    }
  }
  function applyFallback() {
    Object.entries(editions).forEach(([key, item]) => applyEdition(key, item));
    const status = $("apiStatus");
    if (status) {
      status.textContent = "Edition links and versions are available from the verified repository manifest. Live download counters may be temporarily unavailable.";
      status.className = "status";
    }
    $("version").textContent = editions.pro.version;
    $("date").textContent = "Latest published edition · Pro";
    $("total").textContent = "—";
    $("latest").textContent = "—";
    $("releaseList").replaceChildren();
    Object.entries(editions).forEach(([key, item]) => {
      const row = document.createElement("div");
      row.className = "release";
      const left = document.createElement("div");
      const name = document.createElement("strong");
      const detail = document.createElement("small");
      const right = document.createElement("div");
      name.textContent = `ChatReverse ${key[0].toUpperCase()}${key.slice(1)} · ${item.version}`;
      detail.textContent = `${item.name} · ${formatSize(item.size)}`;
      right.className = "count";
      right.textContent = "Official APK";
      left.append(name, detail);
      row.append(left, right);
      $("releaseList").append(row);
    });
    $("downloadDesc").textContent = "Choose Lite, Standard or Pro above to download its verified APK directly.";
    $("downloadMeta").textContent = "Three edition-specific APK links are available above.";
    ["downloadButton", "heroDownload"].forEach(id => {
      const link = $(id);
      if (link) {
        link.href = "#editions";
        link.removeAttribute("aria-disabled");
        link.classList.remove("is-disabled");
      }
    });
  }
  async function loadReleases() {
    try { await loadManifest(); } catch (_) { /* Use the built-in verified defaults. */ }
    applyFallback();
    try {
      const response = await fetch(API, {
        method: "GET", mode: "cors", credentials: "omit", cache: "no-store",
        redirect: "error", referrerPolicy: "no-referrer",
        headers: {Accept: "application/vnd.github+json"}
      });
      if (!response.ok) throw new Error(`GitHub API ${response.status}`);
      const payload = await response.json();
      if (!Array.isArray(payload)) throw new Error("Unexpected release response");
      const releases = payload.filter(r => r && r.draft !== true && r.prerelease !== true);
      if (!releases.length) throw new Error("No published releases");
      const keys = { "2.2.4": "lite", "2.3.0": "standard", "2.4.3": "pro" };
      let total = 0;
      let latestCount = 0;
      let latestRelease = null;
      for (const release of releases) {
        const apks = Array.isArray(release.assets) ? release.assets.filter(a =>
          a && typeof a.name === "string" && a.name.toLowerCase().endsWith(".apk") &&
          typeof a.browser_download_url === "string" && trustedAssetUrl(a.browser_download_url)
        ) : [];
        const count = apks.reduce((sum,a) => sum + (Number.isFinite(Number(a.download_count)) ? Number(a.download_count) : 0), 0);
        total += count;
        if (!latestRelease) { latestRelease = release; latestCount = count; }
        const key = keys[String(release.tag_name || "")];
        if (key) {
          const expected = editions[key];
          const asset = apks.find(a => a.name === expected.name);
          if (asset) {
            applyEdition(key, {...expected, url: asset.browser_download_url, size: asset.size || expected.size, version: String(release.tag_name), release: release.html_url || expected.release});
          }
        }
      }
      if (latestRelease) {
        $("version").textContent = String(latestRelease.tag_name || latestRelease.name || "Latest");
        $("date").textContent = `Latest published · ${formatDate(latestRelease.published_at)}`;
        $("latest").textContent = formatCount(latestCount);
        $("total").textContent = formatCount(total);
      }
      const list = $("releaseList");
      list.replaceChildren();
      releases.slice(0, 8).forEach(release => {
        const apks = Array.isArray(release.assets) ? release.assets.filter(a => a && typeof a.name === "string" && a.name.toLowerCase().endsWith(".apk")) : [];
        const count = apks.reduce((sum,a) => sum + (Number.isFinite(Number(a.download_count)) ? Number(a.download_count) : 0), 0);
        const row = document.createElement("div"); row.className = "release";
        const left = document.createElement("div"); const name = document.createElement("strong"); const detail = document.createElement("small");
        const right = document.createElement("div"); right.className = "count";
        name.textContent = String(release.name || release.tag_name || "ChatReverse release");
        detail.textContent = `${String(release.tag_name || "")} · ${formatDate(release.published_at)} · ${apks.length} APK asset(s)`;
        right.textContent = `${formatCount(count)} downloads`;
        left.append(name, detail); row.append(left, right); list.append(row);
      });
      $("apiStatus").textContent = `Live GitHub data · ${releases.length} published releases checked · APK asset downloads only`;
      $("apiStatus").className = "status";
      $("downloadDesc").textContent = "Choose an edition above, or use the latest release details to review all published builds.";
    } catch (error) {
      // Static verified edition details remain available when GitHub rate limits are reached.
      $("apiStatus").textContent = "Live release counters are temporarily unavailable. Verified edition versions and direct APK links remain available above.";
      $("apiStatus").className = "status error";
    }
  }
  const year = $("year");
  if (year) year.textContent = String(new Date().getFullYear());
  loadReleases();
})();
