(() => {
  const root = document.documentElement;
  const saved = localStorage.getItem("biniam-theme");
  if (saved === "light" || saved === "dark") root.dataset.theme = saved;
  const themeButton = document.querySelector(".theme-toggle");
  if (themeButton) themeButton.addEventListener("click", () => {
    root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark";
    localStorage.setItem("biniam-theme", root.dataset.theme);
  });

  const menuButton = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".nav");
  if (menuButton && nav) menuButton.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", String(open));
  });

  document.querySelectorAll("[data-year]").forEach(el => el.textContent = new Date().getFullYear());

  const form = document.querySelector("#contact-form");
  if (form) form.addEventListener("submit", event => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    const data = new FormData(form);
    const subject = encodeURIComponent("Portfolio contact from " + data.get("name"));
    const body = encodeURIComponent(data.get("message") + "\\n\\nFrom: " + data.get("name") + " (" + data.get("email") + ")");
    const feedback = form.querySelector(".form-feedback");
    if (feedback) feedback.textContent = "Opening your email application...";
    window.location.href = "mailto:biniamzemenfes2@gmail.com?subject=" + subject + "&body=" + body;
  });
})();