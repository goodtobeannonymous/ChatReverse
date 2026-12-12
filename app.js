"use strict";

const OWNER = "goodtobeannonymous";
const REPO = "ChatReverse";
const API = `https://api.github.com/repos/${OWNER}/${REPO}/releases`;

const byId = id => document.getElementById(id);
const formatCount = value => {
  const number = Number(value);
  return Number.isFinite(number) && number >= 0
    ? Math.floor(number).toLocaleString()
    : "0";
};
const formatDate = value => {
  if (!value) return "Date unavailable";
  const date = new Date(value);
  return Number.isNaN(date.getTime())
    ? "Date unavailable"
    : date.toLocaleDateString(undefined, { year: "numeric", month: "short", day: "numeric" });
};
const getApks = release => Array.isArray(release?.assets)
  ? release.assets.filter(asset => asset && typeof asset.name === "string" && asset.name.toLowerCase().endsWith(".apk"))
  : [];

function trustedApkUrl(value) {
  try {
    const url = new URL(value);
    if (url.protocol !== "https:" || url.username || url.password || url.hostname !== "github.com") return null;
    const prefix = `/${OWNER}/${REPO}/releases/download/`;
    return url.pathname.startsWith(prefix) && url.pathname.length > prefix.length ? url.href : null;
  } catch {
    return null;
  }
}

function setDownloadState(url, filename, description) {
  for (const id of ["heroDownload", "downloadButton"]) {
    const link = byId(id);
    if (url) {
      link.href = url;
      link.setAttribute("download", filename || "ChatReverse.apk");
      link.removeAttribute("aria-disabled");
      link.classList.remove("is-disabled");
    } else {
      link.removeAttribute("href");
      link.removeAttribute("download");
      link.setAttribute("aria-disabled", "true");
      link.classList.add("is-disabled");
    }
  }
  byId("downloadMeta").textContent = description;
}

async function loadReleases() {
  const status = byId("apiStatus");
  try {
    const response = await fetch(`${API}?per_page=100`, {
      method: "GET",
      mode: "cors",
      credentials: "omit",
      cache: "no-store",
      redirect: "error",
      referrerPolicy: "no-referrer",
      headers: { Accept: "application/vnd.github+json" }
    });
    if (!response.ok) {
      throw new Error(response.status === 404
        ? "Repository or releases not found. Confirm the repository is public."
        : `GitHub API error ${response.status}`);
    }

    const payload = await response.json();
    if (!Array.isArray(payload)) throw new Error("Unexpected GitHub response.");
    const releases = payload.filter(release => release && release.draft !== true && release.prerelease !== true);
    if (!releases.length) throw new Error("No published stable releases found.");

    const latest = releases[0];
    const latestAssets = getApks(latest);
    const countFor = assets => assets.reduce((sum, asset) => {
      const count = Number(asset.download_count);
      return sum + (Number.isFinite(count) && count > 0 ? count : 0);
    }, 0);

    byId("version").textContent = String(latest.tag_name || latest.name || "Latest");
    byId("date").textContent = `Released ${formatDate(latest.published_at)}`;
    byId("total").textContent = formatCount(releases.reduce((sum, release) => sum + countFor(getApks(release)), 0));
    byId("latest").textContent = formatCount(countFor(latestAssets));

    const list = byId("releaseList");
    list.replaceChildren();
    releases.slice(0, 8).forEach(release => {
      const assets = getApks(release);
      const row = document.createElement("div");
      row.className = "release";
      const left = document.createElement("div");
      const name = document.createElement("strong");
      const subtitle = document.createElement("small");
      const right = document.createElement("div");
      const count = document.createElement("b");
      name.textContent = String(release.name || release.tag_name || "Release");
      subtitle.textContent = `${String(release.tag_name || "")} · ${formatDate(release.published_at)} · ${assets.length} APK asset(s)`;
      left.append(name, subtitle);
      right.className = "count";
      count.textContent = formatCount(countFor(assets));
      right.append(count, document.createTextNode(" downloads"));
      row.append(left, right);
      list.append(row);
    });

    // Prefer a universal/release APK, otherwise use the first APK attached to the latest stable release.
    const selected = latestAssets.find(asset => /universal|release/i.test(asset.name)) || latestAssets[0];
    const directUrl = selected ? trustedApkUrl(selected.browser_download_url) : null;
    if (selected && directUrl) {
      const size = Number(selected.size);
      const sizeLabel = Number.isFinite(size) && size > 0 ? `${(size / 1048576).toFixed(1)} MB` : "size unavailable";
      setDownloadState(directUrl, selected.name,
        `${String(latest.tag_name || latest.name || "Latest")} · ${selected.name} · ${sizeLabel}`);
      byId("downloadDesc").textContent = `Download ChatReverse ${String(latest.tag_name || "")} for Android. Your APK download will start directly.`;
    } else {
      setDownloadState(null, null, "No valid APK asset was found in the latest stable release. Check All releases for availability.");
      byId("downloadDesc").textContent = "The latest release does not currently contain a downloadable APK asset.";
    }

    status.textContent = `Live GitHub data · ${releases.length} published stable releases checked (maximum 100) · APK asset downloads only`;
    status.className = "status";
  } catch (error) {
    status.textContent = "Live release details are temporarily unavailable. The download button will be enabled when a valid APK link can be verified.";
    status.className = "status error";
    byId("version").textContent = "Unavailable";
    byId("date").textContent = "Check release status";
    byId("releaseList").replaceChildren();
    setDownloadState(null, null, "Could not verify the latest APK link. Please try again later.");
  }
}

byId("year").textContent = String(new Date().getFullYear());
loadReleases();

// Discourage casual copying only. This cannot prevent screenshots, source inspection, or developer tools.
document.addEventListener("contextmenu", event => event.preventDefault());
document.addEventListener("copy", event => event.preventDefault());
