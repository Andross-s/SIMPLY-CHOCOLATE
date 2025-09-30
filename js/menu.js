(() => {
  const refs = {
    openBtn: document.querySelector("[data-menu-open]"),
    closeBtn: document.querySelector("[data-menu-close]"),
    menu: document.querySelector("[data-menu]"),
    links: document.querySelectorAll(".mobile-menu__link"),
    burgerBtn: document.querySelector(".burger-btn"),
  };

  const openMenu = () => {
    refs.menu.classList.add("is-open");
    refs.burgerBtn?.setAttribute("aria-expanded", "true");
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onEscClose);
  };

  const closeMenu = () => {
    refs.menu.classList.remove("is-open");
    refs.burgerBtn?.setAttribute("aria-expanded", "false");
    document.body.style.overflow = "";
    window.removeEventListener("keydown", onEscClose);
  };

  const onEscClose = (e) => {
    if (e.key === "Escape") closeMenu();
  };

  refs.openBtn?.addEventListener("click", openMenu);
  refs.closeBtn?.addEventListener("click", closeMenu);
  refs.menu?.addEventListener("click", (e) => {
    if (e.target === refs.menu) closeMenu();
  });
  refs.links.forEach((a) => a.addEventListener("click", closeMenu));
})();
