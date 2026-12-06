const menuToggle = document.querySelector('#menu-toggle');
const siteNav = document.querySelector('#site-nav');

if (menuToggle && siteNav) {
  const mobile = window.matchMedia('(max-width: 39.999rem)');

  function setMenuExpanded(expanded) {
    menuToggle.setAttribute('aria-expanded', String(expanded));
    siteNav.dataset.collapsed = String(!expanded);
  }

  setMenuExpanded(!mobile.matches);
  menuToggle.hidden = false;

  mobile.addEventListener('change', () => setMenuExpanded(!mobile.matches));

  menuToggle.addEventListener('click', () => {
    setMenuExpanded(menuToggle.getAttribute('aria-expanded') !== 'true');
  });

  siteNav.addEventListener('click', (event) => {
    const link = event.target.closest('a[href^="#"]');
    if (!mobile.matches || !link) return;

    setMenuExpanded(false);
    const section = document.getElementById(link.hash.slice(1));
    if (section) {
      section.setAttribute('tabindex', '-1');
      section.focus({ preventScroll: true });
    }
  });

  document.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape' || !mobile.matches ||
        menuToggle.getAttribute('aria-expanded') !== 'true') return;
    setMenuExpanded(false);
    menuToggle.focus();
  });
}
document.querySelector("#classcue-form")?.addEventListener("submit", (event) => {
  event.preventDefault();

  const [hours, minutes] = document.querySelector("#class-time")
    .value.split(":").map(Number);
  const prep = document.querySelector("#prep-time").valueAsNumber;

  const wake = (hours * 60 + minutes - prep + 1440) % 1440;
  const hour = Math.floor(wake / 60);
  const minute = String(wake % 60).padStart(2, "0");
  const period = hour < 12 ? "a.m." : "p.m.";
  const day = hours * 60 + minutes < prep ? " (previous day)" : "";

  document.querySelector("#wake-time").textContent =
    `${hour % 12 || 12}:${minute} ${period}${day}`;
});