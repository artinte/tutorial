const links = [...document.querySelectorAll(".stock-directory-nav a")];
const currentPath = window.location.pathname.endsWith("/")
  ? window.location.pathname + "index.html"
  : window.location.pathname;

for (const link of links) {
  const target = new URL(link.getAttribute("href"), window.location.href).pathname;
  const categoryPath = target.slice(0, target.lastIndexOf("/") + 1);
  if (currentPath === target || currentPath.startsWith(categoryPath)) {
    link.classList.add("is-active");
    link.setAttribute("aria-current", "page");
  }
}
