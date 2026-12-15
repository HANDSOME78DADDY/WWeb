const burger = document.querySelector(".burger-menu");
const menu = document.querySelector(".nav__center");

if (burger && menu) {
  function closeMenu() {
    menu.classList.remove("menu_open");
    burger.classList.remove("burger_active");
    document.body.classList.remove("no-scroll");
    burger.setAttribute("aria-expanded", "false");
  }

  function openMenu() {
    menu.classList.add("menu_open");
    burger.classList.add("burger_active");
    document.body.classList.add("no-scroll");
    burger.setAttribute("aria-expanded", "true");
  }

  burger.addEventListener("click", () => {
    if (menu.classList.contains("menu_open")) {
      closeMenu();
    } else {
      openMenu();
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && menu.classList.contains("menu_open")) {
      closeMenu();
    }
  });

  // window.addEventListener("scroll", () => {
  //   if (window.scrollY > 50 && menu.classList.contains("menu_open")) {
  //     closeMenu();
  //   }
  // });
}
