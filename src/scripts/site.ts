/*
 * Theme toggle, language memory, scrollspy (current section, reading progress)
 * and the mobile sections menu. Works with or without motion.
 */
const root = document.documentElement;
const store = (key: string, value: string) => { try { localStorage.setItem(key, value); } catch {} };

// ---- Theme
const toggle = document.querySelector<HTMLButtonElement>("[data-theme-toggle]");
const labelTheme = () => {
  if (!toggle) return;
  const dark = root.dataset.theme !== "light";
  toggle.setAttribute("aria-label", (dark ? toggle.dataset.labelLight : toggle.dataset.labelDark) ?? "");
};
labelTheme();
toggle?.addEventListener("click", () => {
  const theme = root.dataset.theme === "light" ? "dark" : "light";
  root.dataset.theme = theme;
  root.dataset.themeChosen = "";
  document.querySelector('meta[name="theme-color"]')?.setAttribute("content", theme === "light" ? "#e4e6eb" : "#0d0d0d");
  store("theme", theme);
  labelTheme();
});

// ---- Language: the choice wins over the browser's language next time.
for (const link of document.querySelectorAll<HTMLAnchorElement>("[data-lang]")) {
  link.addEventListener("click", () => store("lang", link.dataset.lang!));
}

// ---- Scrollspy
const header = document.querySelector<HTMLElement>("[data-nav]");
const sections = [...document.querySelectorAll<HTMLElement>("main > section[id]:not(#top)")];
const bands = [...document.querySelectorAll<HTMLElement>(".tg-nav__progress > i")];
let current = -2;

function spy() {
  const line = innerHeight * 0.4;
  let index = -1;
  sections.forEach((s, i) => { if (s.getBoundingClientRect().top <= line) index = i; });
  if (innerHeight + scrollY >= document.documentElement.scrollHeight - 4) index = sections.length - 1;
  if (index === current) return;
  current = index;
  const id = sections[index]?.id;
  for (const a of document.querySelectorAll<HTMLAnchorElement>("[data-spy]")) {
    if (a.dataset.spy === id) a.setAttribute("aria-current", "true");
    else a.removeAttribute("aria-current");
  }
  bands.forEach((b, i) => b.classList.toggle("is-lit", i <= index));
  for (const node of document.querySelectorAll<SVGElement>("[data-spy-node]")) {
    node.classList.toggle("is-current", node.dataset.spyNode === id);
  }
  document.dispatchEvent(new CustomEvent("spy:change", { detail: { index, id } }));
}
let queued = false;
addEventListener("scroll", () => {
  if (queued) return;
  queued = true;
  requestAnimationFrame(() => { queued = false; spy(); });
}, { passive: true });
addEventListener("resize", spy);
spy();

// ---- Mobile menu
const menu = document.querySelector<HTMLButtonElement>("[data-menu]");
const setOpen = (open: boolean) => {
  header?.classList.toggle("is-open", open);
  menu?.setAttribute("aria-expanded", String(open));
};
menu?.addEventListener("click", () => setOpen(menu.getAttribute("aria-expanded") !== "true"));
document.querySelector("#nav-sheet")?.addEventListener("click", (e) => {
  if ((e.target as Element).closest("a")) setOpen(false);
});
addEventListener("keydown", (e) => {
  if (e.key === "Escape" && header?.classList.contains("is-open")) { setOpen(false); menu?.focus(); }
});
addEventListener("click", (e) => {
  if (header?.classList.contains("is-open") && !header.contains(e.target as Node)) setOpen(false);
});
