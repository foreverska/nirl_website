// Toggle between light and dark, remembering the choice.
// With no saved choice the page follows the system setting.
(function () {
  const root = document.documentElement;
  const key = "nirl-theme";
  const btn = document.querySelector(".theme-btn");
  if (!btn) return;

  const current = () =>
    root.dataset.theme ||
    (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");

  btn.addEventListener("click", () => {
    const next = current() === "dark" ? "light" : "dark";
    root.dataset.theme = next;
    try { localStorage.setItem(key, next); } catch (e) {}
  });
})();
