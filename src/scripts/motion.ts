/*
 * Motion, with anime.js. The rules (from the design system's Motion section):
 * entrances play once, only the ongoing loops, small things land with a
 * spring, and with reduced motion nothing moves. Start states live in
 * site.css under html.motion, which the inline script in <head> sets.
 */
import { animate, createScope, createTimeline, onScroll, set, splitText, spring, stagger, svg } from "animejs";

const root = document.documentElement;
(window as unknown as { __motion: boolean }).__motion = true;

createScope({ mediaQueries: { reduce: "(prefers-reduced-motion: reduce)" } }).add(({ matches }) => {
  if (matches.reduce) {
    root.classList.remove("motion");
    return;
  }
  root.classList.add("motion");
  // Split text after the fonts settle, but never wait more than a second for them.
  Promise.race([document.fonts.ready, new Promise((r) => setTimeout(r, 1000))]).then(start);
});

// Play once on entry and always finish, even if the section scrolls away mid-way.
const once = (target: Element) => onScroll({ target, enter: "bottom-=12% top", sync: "play", repeat: false });

function start() {
  hero();
  for (const head of document.querySelectorAll<HTMLElement>(".tg-section-head")) sectionHead(head);
  for (const tl of document.querySelectorAll<HTMLElement>(".tg-timeline")) timeline(tl);
  for (const body of document.querySelectorAll<HTMLElement>(".section-body")) reveal(body);
  navPill();
}

function hero() {
  const name = document.querySelector<HTMLElement>(".tg-hero__name");
  const rotor = document.querySelector<HTMLElement>(".tg-rotor");
  if (!name || !rotor) return;
  const { words } = splitText(name, { words: { wrap: "clip" } });
  const { chars } = splitText(rotor, { chars: true });
  set(words, { y: "100%" });
  set(chars, { opacity: 0 });
  name.style.visibility = "visible";

  // The one loop on the page: the job is ongoing.
  animate(".tg-glyph > i", {
    opacity: [0.35, 1, 0.35], scale: [0.8, 1.15, 0.8],
    duration: 1400, delay: stagger(180), loop: true, ease: "inOut(2)",
  });

  createTimeline({ defaults: { ease: "out(4)" } })
    .add(".tg-hero [data-in]", { opacity: [0, 1], y: [10, 0], duration: 600, delay: stagger(90) })
    .add(words, { y: ["100%", "0%"], duration: 900, delay: stagger(110) }, 150)
    .add(chars, { opacity: [0, 1], duration: 1, delay: stagger(28) }, 650)
    .add(".tg-hero__caret", { opacity: [1, 0], duration: 400, ease: "linear" }, "+=900")
    .add(".tg-hero__actions > *", { opacity: [0, 1], y: [8, 0], duration: 500, delay: stagger(70) }, 700)
    .add(".tg-chip", { opacity: [0, 1], x: [-14, 0], duration: 700, delay: stagger(80), ease: spring({ bounce: 0.35 }) }, 850);

  // The page map draws itself: the main line, each section's branch, its commit, its name.
  const graph = document.querySelector(".tg-graph");
  if (!graph || !graph.getClientRects().length) return;
  const [main, ...branches] = svg.createDrawable(graph.querySelectorAll("path"));
  set([main, ...branches], { draw: "0 0" });
  graph.querySelector<SVGElement>(".tg-graph__lines")!.style.visibility = "visible";
  createTimeline({ defaults: { ease: "out(4)" }, delay: 400 })
    .add(main, { draw: ["0 0", "0 1"], duration: 1100, ease: "inOut(3)" })
    .add(branches, { draw: ["0 0", "0 1"], duration: 500, delay: stagger(110) }, 200)
    .add(graph.querySelectorAll(".tg-graph__commit"), { scale: [0, 1], duration: 500, delay: stagger(110), ease: spring({ bounce: 0.45 }) }, 450)
    .add(graph.querySelectorAll("li"), { opacity: [0, 1], x: [-6, 0], duration: 500, delay: stagger(110) }, 500);
}

function sectionHead(head: HTMLElement) {
  const title = head.querySelector<HTMLElement>(".tg-section-head__title")!;
  const { words } = splitText(title, { words: { wrap: "clip" } });
  const lines = svg.createDrawable(head.querySelectorAll(".tg-branch .line"));
  const commits = head.querySelectorAll(".tg-branch .dot");
  set(words, { y: "100%" });
  set(lines, { draw: "0 0" });
  title.style.visibility = "visible";
  head.querySelector<HTMLElement>(".tg-branch")!.style.visibility = "visible";

  createTimeline({ defaults: { ease: "out(4)" }, autoplay: once(head) })
    .add(words, { y: ["100%", "0%"], duration: 650, delay: stagger(60) })
    .add(lines, { draw: ["0 0", "0 1"], duration: 900, delay: stagger(250), ease: "inOut(3)" }, "-=400")
    .add(commits, { scale: [0, 1], duration: 500, delay: stagger(90), ease: spring({ bounce: 0.4 }) }, "-=500")
    .add(head.querySelector(".tg-branch__rail")!, { scaleX: [0, 1], duration: 900, ease: "inOut(3)" }, "-=700")
    .add(head.querySelector(".tg-branch__tag")!, { opacity: [0, 1], x: [8, 0], duration: 500 }, "-=400");
}

function timeline(tl: HTMLElement) {
  createTimeline({ defaults: { ease: "out(4)" }, autoplay: once(tl) })
    .add(tl.querySelector(".tg-timeline__spine")!, { scaleY: [0, 1], duration: 1100, ease: "inOut(3)" })
    .add(tl.querySelectorAll(".tg-timeline__node"), { scale: [0, 1], duration: 500, delay: stagger(260), ease: spring({ bounce: 0.45 }) }, 120)
    .add(tl.querySelectorAll(".tg-timeline__item > article, .tg-timeline__period"), { opacity: [0, 1], x: [-8, 0], duration: 600, delay: stagger(130) }, 160)
    .add(tl.querySelectorAll(".tg-tag"), { opacity: [0, 1], y: [4, 0], duration: 380, delay: stagger(22) }, 500);
}

function reveal(body: HTMLElement) {
  const items = body.querySelectorAll("[data-reveal]");
  if (!items.length) return;
  animate(items, { opacity: [0, 1], y: [12, 0], duration: 600, delay: stagger(70), ease: "out(4)", autoplay: once(body) });
}

function navPill() {
  const nav = document.querySelector<HTMLElement>(".tg-nav");
  const pill = nav?.querySelector<HTMLElement>(".tg-nav__pill");
  if (!nav || !pill) return;
  nav.classList.add("has-pill");
  let shown = false;
  const place = (id?: string) => {
    const item = id ? nav.querySelector<HTMLElement>(`.tg-nav__item[data-spy="${id}"]`) : null;
    if (!item || !item.offsetParent) {
      animate(pill, { opacity: 0, duration: 200 });
      shown = false;
      return;
    }
    const r = item.getBoundingClientRect(), n = nav.getBoundingClientRect();
    const to = { x: r.left - n.left, y: r.top - n.top, width: r.width };
    if (!shown) {
      set(pill, to);
      animate(pill, { opacity: [0, 1], duration: 200 });
      shown = true;
    } else {
      animate(pill, { ...to, ease: spring({ bounce: 0.18, duration: 420 }) });
    }
  };
  set(pill, { opacity: 0 });
  document.addEventListener("spy:change", (e) => place((e as CustomEvent).detail.id));
  addEventListener("resize", () => { shown = false; place(document.querySelector<HTMLElement>(".tg-nav__item[aria-current]")?.dataset.spy); });
  place(document.querySelector<HTMLElement>(".tg-nav__item[aria-current]")?.dataset.spy);
}
