const links = [...document.querySelectorAll(".stock-directory-nav a")];
const currentPath = window.location.pathname.replace(/\\/$/, "/");
for (const link of links) {
  const target = new URL(link.getAttribute("href"), window.location.href).pathname;
  if (currentPath === target || currentPath.startsWith(target.replace(/index\\.html$/, ""))) {
    link.classList.add("is-active");
    link.setAttribute("aria-current", "page");
  }
}
