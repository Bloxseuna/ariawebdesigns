// South African number in international format for wa.me (local 0 replaced by 27).
const WHATSAPP_NUMBER = "27731598126";

const demoDetails = {
  barber: {
    title: "A site concept for a local salon or barber",
    body: "A simple service and price menu, opening hours, location details and a WhatsApp contact link give customers the basics in one place."
  },
  tutor: {
    title: "A clear home for a tutor or learning centre",
    body: "List subjects and grade levels, explain lesson formats, show class times and give parents or students a straightforward way to enquire."
  },
  event: {
    title: "An event page with the details up front",
    body: "Put the date, venue, directions, schedule and RSVP information together so guests can quickly find what they need."
  }
};

const topBtn = document.getElementById("topWhatsappBtn");
topBtn.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Hi! I saw your website and want to ask about a project.")}`;

const themeToggle = document.getElementById("themeToggle");
const seasonalToggle = document.getElementById("seasonalToggle");
const storedTheme = localStorage.getItem("studio-theme");
const initialTheme = storedTheme === "dark" || storedTheme === "light" ? storedTheme : "light";

function setTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme);
  localStorage.setItem("studio-theme", theme);
  themeToggle.setAttribute("aria-label", `Switch to ${theme === "dark" ? "light" : "dark"} theme`);
  themeToggle.textContent = theme === "dark" ? "☼" : "◐";
}

setTheme(initialTheme);

themeToggle.addEventListener("click", () => {
  const current = document.documentElement.getAttribute("data-theme");
  setTheme(current === "dark" ? "light" : "dark");
});

function setSeasonalDecorations(enabled) {
  document.body.classList.toggle("seasonal-on", enabled);
  seasonalToggle.setAttribute("aria-pressed", String(enabled));
  seasonalToggle.setAttribute("aria-label", `Turn winter decorations ${enabled ? "off" : "on"}`);
  seasonalToggle.title = `Turn winter decorations ${enabled ? "off" : "on"}`;
  seasonalToggle.textContent = enabled ? "✦" : "❄";
  localStorage.setItem("studio-seasonal", String(enabled));
}

setSeasonalDecorations(localStorage.getItem("studio-seasonal") === "true");

seasonalToggle.addEventListener("click", () => {
  setSeasonalDecorations(seasonalToggle.getAttribute("aria-pressed") !== "true");
});

const menuToggle = document.getElementById("menuToggle");
const primaryNav = document.getElementById("primaryNav");
const menuLabel = menuToggle.querySelector(".sr-only");

function closeMenu() {
  menuToggle.setAttribute("aria-expanded", "false");
  menuLabel.textContent = "Open menu";
  primaryNav.classList.remove("is-open");
}

menuToggle.addEventListener("click", () => {
  const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isExpanded));
  menuLabel.textContent = isExpanded ? "Open menu" : "Close menu";
  primaryNav.classList.toggle("is-open", !isExpanded);
});

primaryNav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", closeMenu);
});

const packageOptions = {
  "Starter 1-Page Site": "Starter 1-Page Site (R600)",
  "Business Pro Site": "Business Pro Site (R1,600)"
};

const packageValue = document.getElementById("packageSelect");
const packageDropdownButton = document.getElementById("packageDropdownButton");
const packageDropdownLabel = document.getElementById("packageDropdownLabel");
const packageMenu = document.getElementById("packageOptions");
const packageMenuItems = Array.from(packageMenu.querySelectorAll(".dropdown-option"));

function setSelectedPackage(value) {
  const selectedOption = packageMenuItems.find((option) => option.dataset.value === value);
  if (!selectedOption) {
    return;
  }

  packageValue.value = value;
  packageDropdownLabel.textContent = selectedOption.dataset.label;
  packageMenuItems.forEach((option) => {
    option.setAttribute("aria-selected", String(option === selectedOption));
  });
}

function openPackageMenu() {
  packageMenu.hidden = false;
  packageDropdownButton.setAttribute("aria-expanded", "true");
  const selectedOption = packageMenuItems.find((option) => option.getAttribute("aria-selected") === "true");
  (selectedOption || packageMenuItems[0]).focus();
}

function closePackageMenu(returnFocus) {
  if (packageMenu.hidden) {
    return;
  }
  packageMenu.hidden = true;
  packageDropdownButton.setAttribute("aria-expanded", "false");
  if (returnFocus) {
    packageDropdownButton.focus();
  }
}

packageDropdownButton.addEventListener("click", () => {
  if (packageDropdownButton.getAttribute("aria-expanded") === "true") {
    closePackageMenu(false);
  } else {
    openPackageMenu();
  }
});

packageDropdownButton.addEventListener("keydown", (event) => {
  if (event.key === "ArrowDown" || event.key === "ArrowUp") {
    event.preventDefault();
    openPackageMenu();
  }
});

packageMenu.addEventListener("click", (event) => {
  const option = event.target.closest(".dropdown-option");
  if (!option) {
    return;
  }
  setSelectedPackage(option.dataset.value);
  closePackageMenu(true);
});

packageMenu.addEventListener("keydown", (event) => {
  const currentOption = event.target.closest(".dropdown-option");
  const currentIndex = packageMenuItems.indexOf(currentOption);
  if (currentIndex < 0) {
    return;
  }

  let nextIndex = currentIndex;
  if (event.key === "ArrowDown") {
    nextIndex = (currentIndex + 1) % packageMenuItems.length;
  } else if (event.key === "ArrowUp") {
    nextIndex = (currentIndex - 1 + packageMenuItems.length) % packageMenuItems.length;
  } else if (event.key === "Home") {
    nextIndex = 0;
  } else if (event.key === "End") {
    nextIndex = packageMenuItems.length - 1;
  } else if (event.key === "Enter" || event.key === " ") {
    event.preventDefault();
    currentOption.click();
    return;
  } else if (event.key === "Escape" || event.key === "Tab") {
    closePackageMenu(true);
    return;
  } else {
    return;
  }

  event.preventDefault();
  packageMenuItems[nextIndex].focus();
});

document.addEventListener("click", (event) => {
  if (!packageMenu.hidden && !packageMenu.parentElement.contains(event.target)) {
    closePackageMenu(false);
  }
});

document.querySelectorAll(".select-pkg").forEach((button) => {
  button.addEventListener("click", () => {
    const packageName = button.getAttribute("data-pkg");
    const optionValue = packageOptions[packageName.split(" (")[0]];

    if (optionValue) {
      setSelectedPackage(optionValue);
    }

    document.getElementById("quote").scrollIntoView({ behavior: "smooth" });
    document.getElementById("clientName").focus({ preventScroll: true });
  });
});

const modal = document.getElementById("demoModal");
const closeModalButton = document.getElementById("closeModal");
let lastFocusedCard = null;

function closeModal() {
  modal.classList.add("hidden");
  if (lastFocusedCard) {
    lastFocusedCard.focus();
  }
}

document.querySelectorAll(".demo-card").forEach((card) => {
  card.addEventListener("click", () => {
    const details = demoDetails[card.getAttribute("data-demo")];
    if (!details) {
      return;
    }
    lastFocusedCard = card;
    document.getElementById("modalTitle").textContent = details.title;
    document.getElementById("modalBody").textContent = details.body;
    modal.classList.remove("hidden");
    closeModalButton.focus();
  });
});

closeModalButton.addEventListener("click", closeModal);
document.getElementById("modalCta").addEventListener("click", () => {
  closeModal();
});

modal.addEventListener("click", (event) => {
  if (event.target === modal) {
    closeModal();
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeModal();
    closeMenu();
    closePackageMenu(true);
  }
});

function buildMessage() {
  const name = document.getElementById("clientName").value.trim() || "New Client";
  const packageName = packageValue.value;
  const details = document.getElementById("projectDetails").value.trim() || "Looking to get started soon.";
  return `Hi! My name is ${name}.\nI'm interested in: ${packageName}\nDetails: ${details}`;
}

document.getElementById("quoteForm").addEventListener("submit", (event) => {
  event.preventDefault();
  const message = buildMessage();
  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`, "_blank", "noopener,noreferrer");
});

document.getElementById("copyQuoteBtn").addEventListener("click", async () => {
  const hint = document.getElementById("formHint");
  try {
    await navigator.clipboard.writeText(buildMessage());
    hint.textContent = "Message copied. Paste it into WhatsApp or email.";
  } catch (error) {
    hint.textContent = "Couldn’t copy automatically. Please select and copy your message manually.";
    console.error("Could not copy the inquiry message.", error);
  }
});
