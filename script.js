const APK_URLS = {
  lite: "https://github.com/goodtobeannonymous/ChatReverse/releases/download/2.2.4/ChatReverse-Lite-2.2.4.apk",
  standard: "https://github.com/goodtobeannonymous/ChatReverse/releases/download/2.3.0/ChatReverse-Standard-2.3.0.apk",
  pro: "https://github.com/goodtobeannonymous/ChatReverse/releases/download/2.4.3/ChatReverse-Pro-2.4.3.apk"
};

// Download in the existing hidden frame: no popup and no navigation away.
const statusNode = document.getElementById("download-status");
const downloadFrame = document.querySelector(".download-frame");
document.querySelectorAll("[data-download]").forEach((button) => {
  button.addEventListener("click", () => {
    const url = APK_URLS[button.dataset.download];
    if (!url || !downloadFrame) return;
    button.disabled = true;
    const original = button.innerHTML;
    button.innerHTML = 'Starting download… <span>↓</span>';
    downloadFrame.src = "about:blank";
    const link = document.createElement("a");
    link.href = url;
    link.target = "download-frame";
    link.download = "";
    link.style.display = "none";
    document.body.appendChild(link);
    link.click();
    link.remove();
    if (statusNode) statusNode.textContent = "Download requested. Your browser should save the APK without leaving this page.";
    window.setTimeout(() => {
      button.disabled = false;
      button.innerHTML = original;
    }, 1800);
  });
});

const toggle = document.querySelector(".nav-toggle");
const links = document.querySelector(".nav-links");
if (toggle && links) {
  toggle.addEventListener("click", () => {
    const open = links.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(open));
  });
  links.querySelectorAll("a").forEach(a => a.addEventListener("click", () => {
    links.classList.remove("open");
    toggle.setAttribute("aria-expanded", "false");
  }));
}

// Full-size gallery preview stays on the same page.
const lightbox = document.getElementById("image-lightbox");
if (lightbox) {
  const lightboxImage = lightbox.querySelector("img");
  const closeButton = lightbox.querySelector(".lightbox-close");
  document.querySelectorAll(".all-gallery a").forEach(card => {
    card.addEventListener("click", event => {
      event.preventDefault();
      const image = card.querySelector("img");
      lightboxImage.src = card.href;
      lightboxImage.alt = image?.alt || "ChatReverse screenshot";
      lightbox.classList.add("open");
      lightbox.setAttribute("aria-hidden", "false");
      document.body.style.overflow = "hidden";
    });
  });
  const closeLightbox = () => {
    lightbox.classList.remove("open");
    lightbox.setAttribute("aria-hidden", "true");
    lightboxImage.removeAttribute("src");
    document.body.style.overflow = "";
  };
  closeButton?.addEventListener("click", closeLightbox);
  lightbox.addEventListener("click", event => { if (event.target === lightbox) closeLightbox(); });
  document.addEventListener("keydown", event => { if (event.key === "Escape") closeLightbox(); });
}

const year = document.getElementById("year");
if (year) year.textContent = new Date().getFullYear();
