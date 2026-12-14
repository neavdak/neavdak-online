document.addEventListener("DOMContentLoaded", () => {
  // Mouse-tracking radial glow on cards
  document.querySelectorAll(".glow-card").forEach((card) => {
    card.addEventListener("mousemove", (e) => {
      const rect = card.getBoundingClientRect();
      card.style.setProperty("--mx", e.clientX - rect.left + "px");
      card.style.setProperty("--my", e.clientY - rect.top + "px");
    });
  });

  // Hero Telemetry Tabs
  const telTabs = document.querySelectorAll(".tel-tab");
  const telPanels = document.querySelectorAll(".tel-panel");
  telTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const targetId = tab.getAttribute("data-tab");
      telTabs.forEach((t) => t.classList.remove("active"));
      telPanels.forEach((p) => p.classList.remove("active"));
      tab.classList.add("active");
      const targetPanel = document.getElementById(targetId);
      if (targetPanel) targetPanel.classList.add("active");
    });
  });

  // Project Category Filter
  const filterButtons = document.querySelectorAll(".filter-btn");
  const projectCards = document.querySelectorAll(".project-card");
  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = btn.getAttribute("data-filter");
      filterButtons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      projectCards.forEach((card) => {
        const cats = (card.getAttribute("data-category") || "").split(" ");
        if (target === "all" || cats.includes(target)) {
          card.classList.remove("hidden");
        } else {
          card.classList.add("hidden");
        }
      });
    });
  });

  // Copy Email
  const copyBtn = document.getElementById("copy-email-btn");
  const copyEmail = async () => {
    const email = "neavdak@gmail.com";
    try {
      await navigator.clipboard.writeText(email);
      if (copyBtn) {
        const prev = copyBtn.textContent;
        copyBtn.textContent = "Copied: " + email;
        setTimeout(() => {
          copyBtn.textContent = prev;
        }, 2000);
      }
    } catch {
      window.location.href = "mailto:" + email;
    }
  };
  if (copyBtn) copyBtn.addEventListener("click", copyEmail);

  // Mobile Menu Toggle
  const menuBtn = document.getElementById("menu-toggle");
  const drawer = document.getElementById("mobile-drawer");
  if (menuBtn && drawer) {
    menuBtn.addEventListener("click", () => {
      const isOpen = drawer.classList.toggle("open");
      menuBtn.setAttribute("aria-expanded", String(isOpen));
    });
    drawer.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        drawer.classList.remove("open");
        menuBtn.setAttribute("aria-expanded", "false");
      });
    });
  }

  // Command Palette (Cmd+K / Ctrl+K)
  const backdrop = document.getElementById("cmd-backdrop");
  const trigger = document.getElementById("cmd-trigger");
  const input = document.getElementById("cmd-input");
  const items = Array.from(document.querySelectorAll(".cmd-item"));

  const openPalette = () => {
    if (!backdrop) return;
    backdrop.classList.add("open");
    if (input) {
      input.value = "";
      items.forEach((el) => el.classList.remove("hidden"));
      setTimeout(() => input.focus(), 20);
    }
  };

  const closePalette = () => {
    if (!backdrop) return;
    backdrop.classList.remove("open");
  };

  if (trigger) trigger.addEventListener("click", openPalette);
  if (backdrop) {
    backdrop.addEventListener("click", (e) => {
      if (e.target === backdrop) closePalette();
    });
  }

  document.addEventListener("keydown", (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      if (backdrop && backdrop.classList.contains("open")) closePalette();
      else openPalette();
    } else if (e.key === "Escape") {
      closePalette();
    }
  });

  if (input) {
    input.addEventListener("input", () => {
      const q = input.value.trim().toLowerCase();
      items.forEach((el) => {
        const text = el.textContent.toLowerCase();
        el.classList.toggle("hidden", q.length > 0 && !text.includes(q));
      });
    });
  }

  items.forEach((el) => {
    el.addEventListener("click", () => {
      const action = el.getAttribute("data-action");
      const href = el.getAttribute("data-href");
      const external = el.getAttribute("data-external") === "true";
      closePalette();
      if (action === "copy-email") {
        copyEmail();
      } else if (href) {
        if (external) window.open(href, "_blank", "noopener");
        else window.location.href = href;
      }
    });
  });
});
