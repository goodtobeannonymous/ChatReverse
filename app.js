(() => {
  "use strict";

  const OWNER = "goodtobeannonymous";
  const REPO = "ChatReverse";
  const API = `https://api.github.com/repos/${OWNER}/${REPO}/releases`;
  const RELEASES_URL = `https://github.com/${OWNER}/${REPO}/releases`;
  const byId = id => document.getElementById(id);

  const formatCount = value => {
    const count = Number(value);
    return Number.isFinite(count) && count >= 0
      ? Math.floor(count).toLocaleString()
      : "0";
  };

  const formatDate = value => {
    if (!value) return "Date unavailable";
    const date = new Date(value);
    return Number.isNaN(date.getTime())
      ? "Date unavailable"
      : date.toLocaleDateString(undefined, {
          year: "numeric", month: "short", day: "numeric"
        });
  };

  const getApks = release => Array.isArray(release?.assets)
    ? release.assets.filter(asset =>
        asset &&
        typeof asset.name === "string" &&
        asset.name.toLowerCase().endsWith(".apk") &&
        typeof asset.browser_download_url === "string"
      )
    : [];

  const trustedReleaseUrl = value => {
    try {
      const url = new URL(value);
      const prefix = `/${OWNER}/${REPO}/releases`;
      return url.protocol === "https:" &&
        url.hostname === "github.com" &&
        !url.username && !url.password &&
        (url.pathname === prefix || url.pathname.startsWith(prefix + "/"))
        ? url.href : null;
    } catch {
      return null;
    }
  };

  const trustedAssetUrl = value => {
    try {
      const url = new URL(value);
      return url.protocol === "https:" &&
        url.hostname === "github.com" &&
        !url.username && !url.password &&
        url.pathname.startsWith(`/${OWNER}/${REPO}/releases/download/`)
        ? url.href : null;
    } catch {
      return null;
    }
  };

  const setDownloadUnavailable = message => {
    ["downloadButton", "heroDownload"].forEach(id => {
      const link = byId(id);
      link.removeAttribute("href");
      link.setAttribute("aria-disabled", "true");
      link.classList.add("is-disabled");
      link.setAttribute("title", message);
    });
    byId("downloadMeta").textContent = message;
  };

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
          ? "Public repository or releases were not found."
          : `GitHub API error ${response.status}`);
      }

      const payload = await response.json();
      if (!Array.isArray(payload)) throw new Error("Unexpected GitHub response.");

      const releases = payload.filter(release =>
        release && release.draft !== true
      );
      if (!releases.length) throw new Error("No published releases found.");

      const latest = releases[0];
      const latestAssets = getApks(latest);
      const countOf = assets => assets.reduce((sum, asset) => {
        const count = Number(asset.download_count);
        return sum + (Number.isFinite(count) && count > 0 ? count : 0);
      }, 0);

      byId("version").textContent = String(latest.tag_name || latest.name || "Latest");
      byId("date").textContent = `Released ${formatDate(latest.published_at)}`;
      byId("latest").textContent = formatCount(countOf(latestAssets));
      byId("total").textContent = formatCount(
        releases.reduce((sum, release) => sum + countOf(getApks(release)), 0)
      );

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
        const number = document.createElement("b");

        name.textContent = String(release.name || release.tag_name || "Release");
        subtitle.textContent =
          `${String(release.tag_name || "")} · ${formatDate(release.published_at)} · ${assets.length} APK asset(s)`;
        left.append(name, subtitle);

        right.className = "count";
        number.textContent = formatCount(countOf(assets));
        right.append(number, document.createTextNode(" downloads"));
        row.append(left, right);
        list.append(row);
      });

      const chosen = latestAssets.find(asset =>
        /universal|release/i.test(asset.name)
      ) || latestAssets[0];

      const apkUrl = chosen
        ? trustedAssetUrl(chosen.browser_download_url)
        : null;

      if (!chosen || !apkUrl) {
        setDownloadUnavailable(
          "No verified APK asset is available in the latest release yet."
        );
      } else {
        ["downloadButton", "heroDownload"].forEach(id => {
          const link = byId(id);
          link.href = apkUrl;
          link.removeAttribute("aria-disabled");
          link.classList.remove("is-disabled");
          link.setAttribute("download", chosen.name);
          link.setAttribute("rel", "noopener noreferrer");
        });

        const size = Number(chosen.size);
        const sizeText = Number.isFinite(size) && size > 0
          ? ` · ${(size / 1048576).toFixed(1)} MB` : "";
        byId("downloadMeta").textContent =
          `${String(latest.tag_name || latest.name || "Latest")} · ${chosen.name}${sizeText}`;
      }

      byId("downloadDesc").textContent =
        `Download ChatReverse ${String(latest.tag_name || "")} for Android directly from the official release asset.`;

      status.textContent =
        `Live GitHub data · ${releases.length} published releases checked (maximum 100) · APK asset downloads only`;
      status.className = "status";
    } catch (error) {
      byId("version").textContent = "Unavailable";
      byId("date").textContent = "Check again later";
      byId("total").textContent = "—";
      byId("latest").textContent = "—";
      byId("releaseList").replaceChildren();
      status.textContent =
        "Live release details are temporarily unavailable. The direct APK link cannot be verified right now; please try again later.";
      status.className = "status error";
      setDownloadUnavailable("Direct APK download is temporarily unavailable.");
    }
  }

  byId("year").textContent = String(new Date().getFullYear());
  loadReleases();

  // These are casual-copy deterrents only, not security boundaries.
  document.addEventListener("contextmenu", event => event.preventDefault());
  document.addEventListener("copy", event => event.preventDefault());
})();