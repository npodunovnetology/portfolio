const iconButtons = document.querySelectorAll(".desktop-icon");
const windows = document.querySelectorAll(".window");
const closeButtons = document.querySelectorAll("[data-close]");

const openWindow = (id) => {
  windows.forEach((windowEl) => {
    const isTarget = windowEl.id === id;
    windowEl.classList.toggle("active", isTarget);
    windowEl.setAttribute("aria-hidden", (!isTarget).toString());
  });
};

iconButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const target = button.dataset.window;
    openWindow(target);
  });
});

closeButtons.forEach((button) => {
  button.addEventListener("click", (event) => {
    const windowEl = event.target.closest(".window");
    if (!windowEl) return;
    windowEl.classList.remove("active");
    windowEl.setAttribute("aria-hidden", "true");
  });
});

openWindow("experience");
