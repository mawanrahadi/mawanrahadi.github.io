const projectDetails = {
  bluelaundry: {
    category: "WEB BUILD · TECHNICAL SEO",
    title: "BlueLaundry.id — Web & Technical SEO Build",
    description: "Built and optimized a service-business web presence focused on clean site architecture, crawlability, mobile UX, and local/organic visibility.",
    outcome: "Explore the live project at https://bluelaundry.id."
  },
  gsc: {
    category: "SEO · ORGANIC GROWTH",
    title: "Organic Search Growth (GSC Case Study)",
    description: "Scaled daily search impressions from around 300 to peaks near 900 per day, generating more than 42.5K impressions in three months. The work focused on technical diagnostics, cleaning up indexing issues, and improving structured data.",
    outcome: "Focus areas: crawl and indexation diagnostics, structured data optimization, and Google Search Console monitoring."
  },
  ghl: {
    category: "GOHIGHLEVEL · CONVERSION",
    title: "GoHighLevel (GHL) Funnel & Custom JS",
    description: "Built high-converting landing pages inside GoHighLevel and extended them with custom JavaScript validation, dynamic tracking scripts, and automated webhook lead routing.",
    outcome: "Focus areas: form experience, lead attribution, custom embeds, and dependable CRM handoff."
  },
  audit: {
    category: "PYTHON · JAVASCRIPT",
    title: "Automated SEO Auditing Workflow",
    description: "Developed lightweight Python and JavaScript scripts to automate bulk meta checks, redirect mapping, and HTTP status monitoring across multi-domain setups.",
    outcome: "Focus areas: repeatable technical checks, faster issue discovery, and clear audit outputs."
  }
};

const menuToggle = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".nav-links");
const modal = document.querySelector("#project-modal");
const modalTitle = document.querySelector("#modal-title");
const modalCategory = document.querySelector("#modal-category");
const modalDescription = document.querySelector("#modal-description");
const modalOutcome = document.querySelector("#modal-outcome");
let lastFocusedElement = null;

// Opens or closes the mobile navigation and keeps its accessibility state in sync.
function toggleMenu(forceOpen) {
  const isOpen = forceOpen ?? menuToggle.getAttribute("aria-expanded") !== "true";
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Close navigation menu" : "Open navigation menu");
  navigation.classList.toggle("is-open", isOpen);
}

// Scrolls to an in-page destination and closes the mobile menu when needed.
function handleAnchorClick(event) {
  const link = event.target.closest('a[href^="#"]');
  if (!link) return;
  const destination = document.querySelector(link.getAttribute("href"));
  if (!destination) return;
  event.preventDefault();
  toggleMenu(false);
  destination.scrollIntoView({ behavior: "smooth", block: "start" });
  history.replaceState(null, "", link.getAttribute("href"));
}

// Populates the dialog with the selected case study and moves keyboard focus into it.
function openProjectModal(projectKey) {
  const project = projectDetails[projectKey];
  if (!project) return;
  lastFocusedElement = document.activeElement;
  modalCategory.textContent = project.category;
  modalTitle.textContent = project.title;
  modalDescription.textContent = project.description;
  modalOutcome.textContent = project.outcome;
  modal.classList.add("is-open");
  modal.setAttribute("aria-hidden", "false");
  document.body.classList.add("modal-open");
  modal.querySelector(".modal-close").focus();
}

// Closes the project dialog and restores focus to its opener.
function closeProjectModal() {
  if (!modal.classList.contains("is-open")) return;
  modal.classList.remove("is-open");
  modal.setAttribute("aria-hidden", "true");
  document.body.classList.remove("modal-open");
  if (lastFocusedElement) lastFocusedElement.focus();
}

// Marks the navigation item for the section currently visible in the viewport.
function observeActiveSection() {
  const sections = document.querySelectorAll("main section[id]");
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      document.querySelectorAll(".nav-link").forEach((link) => {
        const isActive = link.getAttribute("href") === `#${entry.target.id}`;
        link.classList.toggle("active", isActive);
        if (isActive) link.setAttribute("aria-current", "location");
        else link.removeAttribute("aria-current");
      });
    });
  }, { rootMargin: "-35% 0px -55% 0px" });
  sections.forEach((section) => observer.observe(section));
}

// Reveals content as it enters view, while leaving it visible on older browsers.
function observeReveals() {
  const elements = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window)) {
    elements.forEach((element) => element.classList.add("is-visible"));
    return;
  }
  const observer = new IntersectionObserver((entries, currentObserver) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("is-visible");
      currentObserver.unobserve(entry.target);
    });
  }, { threshold: 0.12 });
  elements.forEach((element) => observer.observe(element));
}

// Shows a designed fallback when an optional local image asset is unavailable.
function handleImageFallbacks() {
  document.querySelectorAll(".portrait-frame img, .project-image img").forEach((image) => {
    const showFallback = () => {
      image.hidden = true;
      image.nextElementSibling.hidden = false;
    };
    image.addEventListener("error", showFallback, { once: true });
    if (image.complete && image.naturalWidth === 0) showFallback();
  });
}

menuToggle.addEventListener("click", () => toggleMenu());
document.addEventListener("click", handleAnchorClick);
document.querySelectorAll(".project-open").forEach((button) => {
  button.addEventListener("click", () => openProjectModal(button.dataset.project));
});
modal.addEventListener("click", (event) => {
  if (event.target.closest("[data-modal-close]")) closeProjectModal();
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeProjectModal();
    toggleMenu(false);
  }
});
observeActiveSection();
observeReveals();
handleImageFallbacks();
