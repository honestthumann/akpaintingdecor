const header = document.querySelector("[data-header]");
const navToggle = document.querySelector("[data-nav-toggle]");
const nav = document.querySelector("[data-nav]");
const year = document.querySelector("[data-year]");
const copyButton = document.querySelector("[data-copy]");
const galleryImages = document.querySelectorAll(".gallery-card img");

const setHeaderState = () => {
  header?.classList.toggle("is-scrolled", window.scrollY > 16);
};

setHeaderState();
window.addEventListener("scroll", setHeaderState, { passive: true });

if (year) {
  year.textContent = new Date().getFullYear();
}

navToggle?.addEventListener("click", () => {
  const isOpen = document.body.classList.toggle("nav-open");
  navToggle.setAttribute("aria-expanded", String(isOpen));
  navToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
});

nav?.addEventListener("click", (event) => {
  if (event.target instanceof HTMLAnchorElement) {
    document.body.classList.remove("nav-open");
    navToggle?.setAttribute("aria-expanded", "false");
    navToggle?.setAttribute("aria-label", "Open navigation");
  }
});

copyButton?.addEventListener("click", async () => {
  const value = copyButton.dataset.copy;

  if (!value || !navigator.clipboard) {
    return;
  }

  try {
    await navigator.clipboard.writeText(value);
    copyButton.textContent = "Number Copied";
    copyButton.classList.add("is-copied");

    window.setTimeout(() => {
      copyButton.textContent = "Copy Number";
      copyButton.classList.remove("is-copied");
    }, 1800);
  } catch {
    copyButton.textContent = value;
  }
});

galleryImages.forEach((image) => {
  image.addEventListener("error", () => {
    image.style.display = "none";
  });
});
