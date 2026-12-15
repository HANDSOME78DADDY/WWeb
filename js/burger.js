document.addEventListener('DOMContentLoaded', () => {
    const burger = document.querySelector(".burger-menu");
    const menu = document.querySelector(".nav__center");

    if (burger && menu) {
        function closeMenu() {
            menu.classList.remove("menu_open");
            burger.classList.remove("burger_active");
            document.body.classList.remove("no-scroll");
        }

        function openMenu() {
            menu.classList.add("menu_open");
            burger.classList.add("burger_active");
            document.body.classList.add("no-scroll");
        }

        burger.addEventListener("click", () => {
            if (menu.classList.contains("menu_open")) {
                closeMenu();
            } else {
                openMenu();
            }
        });

        // Закрытие по Escape
        document.addEventListener("keydown", (event) => {
            if (event.key === "Escape" && menu.classList.contains("menu_open")) {
                closeMenu();
            }
        });
    }
});