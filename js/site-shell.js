/* =========================================================
   Tutorial Studio · Shared Site Shell
   公共导航状态与轻量交互
========================================================= */

const currentPath = window.location.pathname.replace(/\/$/, "") || "/";
const navLinks = document.querySelectorAll(".site-nav a[data-nav]");

for (const link of navLinks) {
    const target = link.getAttribute("href");
    if (!target || !target.startsWith("#")) continue;

    const isCurrentPage = currentPath === "/" || currentPath.endsWith("/index.html");
    if (isCurrentPage && target === "#courseGrid") {
        link.setAttribute("aria-current", "page");
    } else {
        link.removeAttribute("aria-current");
    }
}

// 公共导航使用页面内锚点，不依赖额外框架或第三方脚本。
document.querySelectorAll('.site-nav a[href^="#"]').forEach((link) => {
    link.addEventListener("click", () => {
        const target = document.querySelector(link.getAttribute("href"));
        target?.setAttribute("tabindex", "-1");
    });
});
