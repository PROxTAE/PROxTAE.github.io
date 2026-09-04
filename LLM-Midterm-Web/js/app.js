/**
 * ADVANCED ML & LLM MIDTERM PREP - MAIN APPLICATION LOGIC
 * Sidebar collapse, ScrollSpy, global search, reading progress, and UI interactions.
 */

document.addEventListener("DOMContentLoaded", () => {
  initSidebar();
  initScrollSpy();
  initReadingProgress();
  initGlobalSearch();
  initCodeCopy();
  initTheme();
});

// =============================================================================
// 1. COLLAPSIBLE SIDEBAR & MOBILE DRAWER
// =============================================================================

function initSidebar() {
  const sidebar = document.getElementById("app-sidebar");
  const toggleBtn = document.getElementById("sidebar-toggle");
  const mobileBtn = document.getElementById("mobile-menu-toggle");

  if (toggleBtn && sidebar) {
    toggleBtn.addEventListener("click", () => {
      sidebar.classList.toggle("collapsed");
      const isCollapsed = sidebar.classList.contains("collapsed");
      localStorage.setItem("sidebar-collapsed", isCollapsed ? "true" : "false");
      
      // Update toggle icon
      toggleBtn.innerHTML = isCollapsed 
        ? `<svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 5l7 7-7 7M5 5l7 7-7 7" /></svg>`
        : `<svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 19l-7-7 7-7m8 14l-7-7 7-7" /></svg>`;
    });

    // Restore saved state
    if (localStorage.getItem("sidebar-collapsed") === "true") {
      sidebar.classList.add("collapsed");
      toggleBtn.innerHTML = `<svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 5l7 7-7 7M5 5l7 7-7 7" /></svg>`;
    }
  }

  // Mobile Drawer Toggle
  if (mobileBtn && sidebar) {
    mobileBtn.addEventListener("click", () => {
      sidebar.classList.toggle("mobile-open");
    });

    // Close mobile drawer when clicking links
    const navLinks = sidebar.querySelectorAll(".nav-link");
    navLinks.forEach(link => {
      link.addEventListener("click", () => {
        if (window.innerWidth <= 1024) {
          sidebar.classList.remove("mobile-open");
        }
      });
    });
  }
}

// =============================================================================
// 2. SCROLLSPY & BREADCRUMB TRACKER
// =============================================================================

function initScrollSpy() {
  const sections = document.querySelectorAll("section[id], div[id].chapter-section");
  const navLinks = document.querySelectorAll(".sidebar-nav .nav-link");
  const breadcrumbCurrent = document.getElementById("breadcrumb-current");

  window.addEventListener("scroll", () => {
    let currentId = "";
    const scrollPos = window.scrollY + 120;

    sections.forEach(sec => {
      const top = sec.offsetTop;
      const height = sec.offsetHeight;
      if (scrollPos >= top && scrollPos < top + height) {
        currentId = sec.getAttribute("id");
      }
    });

    if (currentId) {
      navLinks.forEach(link => {
        const href = link.getAttribute("href").replace("#", "");
        if (href === currentId) {
          link.classList.add("active");
          const textSpan = link.querySelector(".nav-link-text");
          if (textSpan && breadcrumbCurrent) {
            breadcrumbCurrent.textContent = textSpan.textContent;
          }
        } else {
          link.classList.remove("active");
        }
      });
    }
  });
}

// =============================================================================
// 3. READING PROGRESS BAR
// =============================================================================

function initReadingProgress() {
  const bar = document.getElementById("reading-progress");
  if (!bar) return;

  window.addEventListener("scroll", () => {
    const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = totalHeight > 0 ? (window.scrollY / totalHeight) * 100 : 0;
    bar.style.width = `${progress}%`;
  });
}

// =============================================================================
// 4. GLOBAL SEARCH BAR
// =============================================================================

function initGlobalSearch() {
  const searchInput = document.getElementById("sidebar-search-input");
  if (!searchInput) return;

  searchInput.addEventListener("input", (e) => {
    const query = e.target.value.toLowerCase().trim();
    const navLinks = document.querySelectorAll(".sidebar-nav .nav-link");

    navLinks.forEach(link => {
      const text = link.textContent.toLowerCase();
      if (!query || text.includes(query)) {
        link.style.display = "flex";
      } else {
        link.style.display = "none";
      }
    });
  });
}

// =============================================================================
// 5. CODE COPY CLIPBOARD HELPER
// =============================================================================

function initCodeCopy() {
  const copyButtons = document.querySelectorAll(".copy-code-btn");

  copyButtons.forEach(btn => {
    btn.addEventListener("click", () => {
      const wrapper = btn.closest(".code-block-wrapper");
      if (!wrapper) return;
      const code = wrapper.querySelector("pre.code-content");
      if (!code) return;

      navigator.clipboard.writeText(code.innerText).then(() => {
        const originalText = btn.textContent;
        btn.textContent = "✓ Copied!";
        btn.style.color = "var(--accent-emerald)";
        setTimeout(() => {
          btn.textContent = originalText;
          btn.style.color = "";
        }, 2000);
      });
    });
  });
}

// =============================================================================
// 6. THEME TOGGLE (LIGHT / DARK)
// =============================================================================

function initTheme() {
  const toggleBtn = document.getElementById("theme-toggle");
  if (!toggleBtn) return;

  toggleBtn.addEventListener("click", () => {
    const currentTheme = document.documentElement.getAttribute("data-theme") || "light";
    const newTheme = currentTheme === "light" ? "dark" : "light";
    document.documentElement.setAttribute("data-theme", newTheme);
    localStorage.setItem("app-theme", newTheme);

    toggleBtn.innerHTML = newTheme === "dark"
      ? `<svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" /></svg>`
      : `<svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" /></svg>`;
  });

  // Load saved theme
  const savedTheme = localStorage.getItem("app-theme");
  if (savedTheme) {
    document.documentElement.setAttribute("data-theme", savedTheme);
  }
}
