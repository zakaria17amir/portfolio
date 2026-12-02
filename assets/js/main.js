/**
 * Progressive enhancement only. Every feature here is optional: with this file
 * blocked or failing, the site still reads, navigates and links correctly.
 *
 * Every function is null-safe on purpose — the project pages share this file
 * but have no #site-nav, so initNav() must simply do nothing there.
 */

/** Theme toggle. The initial class is set by the inline script in <head>. */
function initTheme() {
  const toggle = document.querySelector("#theme-toggle");
  if (!toggle) return;

  const sync = () => {
    const isDark = document.documentElement.classList.contains("dark");
    toggle.setAttribute("aria-pressed", String(isDark));
  };

  sync();

  toggle.addEventListener("click", () => {
    const isDark = document.documentElement.classList.toggle("dark");
    try {
      localStorage.setItem("theme", isDark ? "dark" : "light");
    } catch (e) {
      /* storage blocked: the toggle still works for this page view */
    }
    sync();
  });
}

/** Mobile navigation. */
function initNav() {
  const toggle = document.querySelector("#nav-toggle");
  const nav = document.querySelector("#site-nav");
  if (!toggle || !nav) return;

  const setOpen = (open) => {
    nav.classList.toggle("hidden", !open);
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  };

  toggle.addEventListener("click", () => {
    setOpen(toggle.getAttribute("aria-expanded") !== "true");
  });

  // Close after following an in-page link, and on Escape.
  nav.addEventListener("click", (e) => {
    if (e.target.closest("a")) setOpen(false);
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") {
      setOpen(false);
      toggle.focus();
    }
  });
}

/**
 * Assemble the email address at runtime so it is not sitting in the HTML as a
 * scrapeable plain string. Anchors carry a visible fallback until this runs.
 *
 * Duplicated from `profile.emailParts` in content.js on purpose: importing
 * content.js here would cost an extra module fetch for two short strings.
 * If you change the address, change it in BOTH files.
 */
function initEmail() {
  const user = "mailtoamir17";
  const domain = "gmail.com";
  const address = `${user}@${domain}`;

  document.querySelectorAll("[data-email]").forEach((el) => {
    el.setAttribute("href", `mailto:${address}`);
    if (el.dataset.email === "text") el.textContent = address;
  });
}

/** Highlight the nav link for the section currently on screen. */
function initActiveNav() {
  const links = document.querySelectorAll('#site-nav a[href^="#"]');
  if (!links.length || !("IntersectionObserver" in window)) return;

  const byId = new Map();
  links.forEach((link) => byId.set(link.getAttribute("href").slice(1), link));

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        const link = byId.get(entry.target.id);
        if (!link) return;
        link.classList.toggle("text-accent", entry.isIntersecting);
        link.classList.toggle("dark:text-accent-dark", entry.isIntersecting);
        link.classList.toggle("text-muted", !entry.isIntersecting);
        link.classList.toggle("dark:text-muted-dark", !entry.isIntersecting);
      });
    },
    { rootMargin: "-40% 0px -55% 0px" }
  );

  byId.forEach((_, id) => {
    const section = document.getElementById(id);
    if (section) observer.observe(section);
  });
}

/**
 * Read more. Long copy collapses to five lines with a fade; the button appears
 * only when there is genuinely something hidden.
 *
 * Markup contract:
 *   <div class="rm" data-readmore [data-readmore-label="about me"]>
 *     <div class="rm-body">…long text…</div>
 *   </div>
 *
 * Progressive enhancement: the CSS clamp is keyed on `data-state`, which is only
 * ever set here, so with this file blocked or failing the text is simply all
 * there. A previous attempt put the clamp in the markup and a bare inline script
 * after it, and one missing element took the whole page's behaviour down — every
 * lookup below is null-checked for that reason.
 */
function initReadMore() {
  const roots = document.querySelectorAll("[data-readmore]");
  if (!roots.length) return;

  const reduceMotion =
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const chevron =
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" ' +
    'stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6" /></svg>';

  roots.forEach((root, index) => {
    const body = root.querySelector(".rm-body");
    if (!body) return;

    body.id = body.id || `rm-body-${index}`;

    // What the control is about, for screen-reader users who list every button.
    const heading = root.closest("li") && root.closest("li").querySelector("h4");
    const subject = root.dataset.readmoreLabel || (heading ? heading.textContent.trim() : "");

    const button = document.createElement("button");
    button.type = "button";
    button.className = "rm-toggle";
    button.hidden = true;
    button.setAttribute("aria-expanded", "false");
    button.setAttribute("aria-controls", body.id);

    const label = document.createElement("span");
    const context = document.createElement("span");
    context.className = "sr-only";
    context.textContent = subject ? ` about ${subject}` : "";
    button.append(label, context);
    button.insertAdjacentHTML("beforeend", chevron);
    root.append(button);

    const render = (expanded) => {
      label.textContent = expanded ? "Show less" : "Read more";
      button.setAttribute("aria-expanded", String(expanded));
    };
    render(false);

    /** Collapse, then keep the button only if that actually hides something. */
    const measure = () => {
      const state = root.dataset.state;
      if (state === "expanded" || state === "animating") return;
      root.dataset.state = "collapsed";
      const hidden = body.scrollHeight - body.clientHeight > 4;
      if (hidden) {
        button.hidden = false;
      } else {
        root.dataset.state = "static";
        button.hidden = true;
      }
    };

    const open = () => {
      if (reduceMotion) {
        root.dataset.state = "expanded";
        render(true);
        return;
      }
      const from = body.clientHeight;
      root.dataset.state = "animating";
      body.style.maxHeight = `${from}px`;
      void body.offsetHeight; // commit the starting height before animating
      body.style.maxHeight = `${body.scrollHeight}px`;

      let finished = false;
      const finish = () => {
        if (finished) return;
        finished = true;
        body.style.maxHeight = "";
        root.dataset.state = "expanded";
      };
      body.addEventListener(
        "transitionend",
        (e) => e.propertyName === "max-height" && finish(),
        { once: true }
      );
      window.setTimeout(finish, 700); // transitionend does not fire if nothing moved
      render(true);
    };

    const close = () => {
      if (reduceMotion) {
        root.dataset.state = "collapsed";
      } else {
        body.style.maxHeight = `${body.scrollHeight}px`;
        root.dataset.state = "animating";
        void body.offsetHeight;
        root.dataset.state = "collapsed";
        body.style.maxHeight = "";
      }
      render(false);
      // Collapsing a long block from far below its top would strand the reader
      // in the next section; bring the start of it back into view.
      if (root.getBoundingClientRect().top < 0) {
        root.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
      }
    };

    button.addEventListener("click", () => {
      if (button.getAttribute("aria-expanded") === "true") close();
      else open();
    });

    measure();

    // Re-measure when the width changes (rotation, window resize): the same text
    // is five lines on a desktop and nine on a phone.
    if ("ResizeObserver" in window) {
      let lastWidth = root.clientWidth;
      new ResizeObserver(() => {
        if (root.clientWidth === lastWidth) return;
        lastWidth = root.clientWidth;
        measure();
      }).observe(root);
    }
  });
}

/**
 * Every screenshot is `loading="lazy"`, which is right for a page with nineteen
 * of them and wrong for printing: an image that was never scrolled into view can
 * reach the print layout as an empty frame. Browsers are supposed to force these
 * to load before printing and current ones do, but the failure mode is a
 * portfolio whose screenshots are blank squares, so this does not rely on it.
 */
function initPrint() {
  // Hidden in the markup: a print button is useless if this file never runs.
  const button = document.querySelector("#print-page");
  if (button) {
    button.classList.remove("hidden");
    button.addEventListener("click", () => window.print());
  }

  const eager = () => {
    document
      .querySelectorAll('img[loading="lazy"]')
      .forEach((img) => img.setAttribute("loading", "eager"));
  };

  window.addEventListener("beforeprint", eager);

  // Safari fires no beforeprint; this is the same hook under a different name.
  if (window.matchMedia) {
    const mql = window.matchMedia("print");
    if (mql.addEventListener) mql.addEventListener("change", (e) => e.matches && eager());
  }
}

initTheme();
initNav();
initEmail();
initActiveNav();
initReadMore();
initPrint();
