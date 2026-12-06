/* =========================================================
   Tutorial Studio · Main Site Header
   移动端导航交互
========================================================= */

(() => {
    "use strict";

    const button = document.getElementById("mobileMenuButton");
    const menu = document.getElementById("mobileMenu");

    if (!button || !menu) {
        return;
    }

    function setMenuOpen(open) {
        button.classList.toggle("active", open);
        menu.classList.toggle("is-open", open);
        button.setAttribute("aria-expanded", String(open));
        button.setAttribute(
            "aria-label",
            open ? "关闭导航菜单" : "打开导航菜单"
        );
    }

    button.addEventListener("click", () => {
        const isOpen = button.getAttribute("aria-expanded") === "true";
        setMenuOpen(!isOpen);
    });

    menu.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", () => setMenuOpen(false));
    });

    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape") {
            setMenuOpen(false);
        }
    });

    document.addEventListener("click", (event) => {
        if (
            button.getAttribute("aria-expanded") === "true" &&
            !menu.contains(event.target) &&
            !button.contains(event.target)
        ) {
            setMenuOpen(false);
        }
    });

    window.addEventListener("resize", () => {
        if (window.innerWidth > 760) {
            setMenuOpen(false);
        }
    });
})();
