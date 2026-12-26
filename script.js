const menuToggle = document.querySelector(".menu-toggle");
const siteNav = document.querySelector("#site-nav");

if (menuToggle && siteNav) {
  menuToggle.addEventListener("click", () => {
    const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!isExpanded));
    siteNav.classList.toggle("is-open", !isExpanded);
  });

  siteNav.addEventListener("click", (event) => {
    if (event.target instanceof HTMLAnchorElement) {
      menuToggle.setAttribute("aria-expanded", "false");
      siteNav.classList.remove("is-open");
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && menuToggle.getAttribute("aria-expanded") === "true") {
      menuToggle.setAttribute("aria-expanded", "false");
      siteNav.classList.remove("is-open");
      menuToggle.focus();
    }
  });
}

const year = document.querySelector("#current-year");
if (year) {
  year.textContent = String(new Date().getFullYear());
}

const contactToggle = document.querySelector("#contact-toggle");
const contactPanel = document.querySelector("#contact-panel");
const contactClose = document.querySelector(".contact-close");
const contactForm = document.querySelector("#contact-form");
const contactSuccess = document.querySelector("#contact-success");
const contactError = document.querySelector("#contact-error");
const contactSubmit = contactForm?.querySelector(".contact-submit");

function setContactPanelOpen(isOpen) {
  if (!contactToggle || !contactPanel) return;
  contactToggle.setAttribute("aria-expanded", String(isOpen));
  contactPanel.hidden = !isOpen;
  if (isOpen) {
    contactClose?.focus();
  } else {
    contactToggle.focus();
  }
}

contactToggle?.addEventListener("click", () => {
  setContactPanelOpen(contactToggle.getAttribute("aria-expanded") !== "true");
});

contactClose?.addEventListener("click", () => setContactPanelOpen(false));

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && contactToggle?.getAttribute("aria-expanded") === "true") {
    setContactPanelOpen(false);
  }
});

contactForm?.addEventListener("submit", async (event) => {
  event.preventDefault();

  if (!contactSuccess || !contactError || !contactSubmit) return;

  contactSuccess.hidden = true;
  contactError.hidden = true;

  const configuredEndpoint = contactForm.dataset.formspreeEndpoint?.trim() ?? "";
  let endpoint;
  try {
    endpoint = new URL(configuredEndpoint);
  } catch (error) {
    if (!(error instanceof TypeError)) throw error;
  }

  if (
    !endpoint ||
    endpoint.protocol !== "https:" ||
    endpoint.hostname !== "formspree.io" ||
    !/^\/f\/[^/]+\/?$/.test(endpoint.pathname)
  ) {
    contactError.textContent =
      "The contact form needs its Formspree endpoint configured. Please call or email Cup Recovery directly in the meantime.";
    contactError.hidden = false;
    return;
  }

  const buttonLabel = contactSubmit.textContent;
  contactSubmit.disabled = true;
  contactSubmit.textContent = "Sending…";
  contactForm.setAttribute("aria-busy", "true");

  try {
    const response = await fetch(endpoint.href, {
      method: "POST",
      body: new FormData(contactForm),
      headers: { Accept: "application/json" },
    });

    if (!response.ok) {
      contactError.textContent =
        "Your message could not be sent. Please try again, or call or email Cup Recovery directly.";
      contactError.hidden = false;
      return;
    }

    contactForm.reset();
    contactSuccess.hidden = false;
  } catch {
    contactError.textContent =
      "We couldn't reach the form service. Please try again, or call or email Cup Recovery directly.";
    contactError.hidden = false;
  } finally {
    contactSubmit.disabled = false;
    contactSubmit.textContent = buttonLabel;
    contactForm.removeAttribute("aria-busy");
  }
});
