import { AboutPage } from "./pages/about.js";
import { HomePage } from "./pages/home.js";
import { KontakPage } from "./pages/kontak.js";
import { EskulPage } from "./pages/eskul.js";

export const routes = {
  "/home": HomePage,
  "/about": AboutPage,
  "/kontak": KontakPage,
  "/eskul": EskulPage,
};

export function router() {
  let path = window.location.hash.replace("#", "");

  if (path === "") {
    path = "/home";
  }

  const pageClass = routes[path] || HomePages;

  const page = new pageClass();
  document.getElementById("app").innerHTML = page.render();
}
