/* Load in <head> to apply the stored palette before the first paint. */
(() => {
  "use strict";
  const root = document.documentElement;
  const key = "campus-design-kit:theme";
  const system = matchMedia("(prefers-color-scheme: dark)");
  const pointer = matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)");
  const toggle = ".campus-ui .cu-switch[role=switch]";
  const control = ".campus-ui :is(.cu-button, .cu-option)";
  const isTheme = value => value === "dark" || value === "light";

  function storedTheme() {
    try { return localStorage.getItem(key); } catch { return null; }
  }
  let preference = storedTheme();

  function updateToggle(button) {
    button.setAttribute("aria-checked", String(root.dataset.campusTheme === "dark"));
  }
  function apply() {
    root.dataset.campusTheme = isTheme(preference) ? preference : (system.matches ? "dark" : "light");
    document.querySelectorAll(toggle).forEach(updateToggle);
  }

  apply();
  document.addEventListener("click", event => {
    if (!event.target.closest?.(toggle)) return;
    preference = root.dataset.campusTheme === "dark" ? "light" : "dark";
    try { localStorage.setItem(key, preference); } catch { /* Keep the choice in this tab. */ }
    apply();
  });
  window.addEventListener("storage", event => {
    if (event.key === key || event.key === null) { preference = storedTheme(); apply(); }
  });
  window.addEventListener("pageshow", event => {
    if (event.persisted) { preference = storedTheme(); apply(); }
  });
  system.addEventListener("change", apply);

  document.addEventListener("pointerover", event => {
    if (!pointer.matches || event.pointerType !== "mouse") return;
    const button = event.target.closest?.(control);
    if (!button || button.contains(event.relatedTarget) || button.matches(":disabled, [aria-disabled=true]")) return;
    const box = button.getBoundingClientRect();
    button.style.setProperty("--cu-pointer-x", (event.clientX - box.left) + "px");
    button.style.setProperty("--cu-pointer-y", (event.clientY - box.top) + "px");
    button.classList.add("cu-ripple");
  }, { passive: true });
  document.addEventListener("pointerout", event => {
    const button = event.target.closest?.(control);
    if (button && !button.contains(event.relatedTarget)) button.classList.remove("cu-ripple");
  }, { passive: true });
  document.addEventListener("animationend", event => {
    if (event.animationName === "cu-water") event.target.classList.remove("cu-ripple");
  });

  const shape = ".campus-ui :is(.cu-card, .cu-group, .cu-button, .cu-option)";
  const useFallback = !CSS.supports("corner-shape", "squircle") &&
    CSS.supports("clip-path", "path('M0 0H1V1Z')") && "ResizeObserver" in window;

  // The doubled control points make the corner meet the straight edge with zero curvature.
  function curve(w, h, radius, inset = 0) {
    const a = inset, b = w - inset, c = h - inset;
    const r = Math.min(radius, (b-a)/2, (c-a)/2);
    return `M${a+r} ${a}H${b-r}C${b} ${a} ${b} ${a} ${b} ${a+r}V${c-r}C${b} ${c} ${b} ${c} ${b-r} ${c}H${a+r}C${a} ${c} ${a} ${c} ${a} ${c-r}V${a+r}C${a} ${a} ${a} ${a} ${a+r} ${a}Z`;
  }
  function draw(element) {
    const w = element.offsetWidth, h = element.offsetHeight;
    if (!w || !h) return;
    const style = getComputedStyle(element);
    const radius = parseFloat(style.getPropertyValue("--cu-radius")) ||
      parseFloat(style.getPropertyValue("--cu-control-radius")) || 24;
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}"><path d="${curve(w,h,radius,.5)}" fill="none" stroke="white"/></svg>`;
    element.style.setProperty("--cu-outline-path", `path('${curve(w,h,radius)}')`);
    element.style.setProperty("--cu-outline-mask", `url("data:image/svg+xml,${encodeURIComponent(svg)}")`);
    element.classList.add("cu-curve");
  }
  const resize = useFallback ? new ResizeObserver(entries => entries.forEach(entry => draw(entry.target))) : null;
  function visit(node, selector, fn) {
    if (node.nodeType !== 1) return;
    if (node.matches(selector)) fn(node);
    node.querySelectorAll(selector).forEach(fn);
  }
  function attach(node) {
    visit(node, toggle, updateToggle);
    if (resize) visit(node, shape, element => resize.observe(element));
  }
  function start() {
    attach(document.body);
    new MutationObserver(records => {
      for (const record of records) {
        if (resize) record.removedNodes.forEach(node => visit(node, ".cu-curve", element => resize.unobserve(element)));
        record.addedNodes.forEach(attach);
      }
    }).observe(document.body, { childList: true, subtree: true });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start, { once: true });
  else start();
})();
