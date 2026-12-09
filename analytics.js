// Leave the site code empty to turn visitor counting off.
const goatCounterCode = "drrutled";

function analyticsPage(pathname, hash) {
  if (/^\/guides\/[a-z0-9-]+\.html$/.test(pathname)) return "/guides";
  if (pathname !== "/") return null;
  if (["", "#home-view", "#school", "#browse", "#start-here", "#about", "#test-yourself"].includes(hash)) return "/";
  const simple = ["quiz", "explore", "hired", "entrance", "pay", "privacy", "credits", "profile"];
  if (simple.includes(hash.slice(1))) return `/${hash.slice(1)}`;
  if (hash === "#stories") return "/community";
  const grouped = ["trade", "compare", "swipe", "challenge", "community", "plan", "myths", "tools"];
  const route = grouped.find((name) => hash === `#${name}` || hash.startsWith(`#${name}/`));
  return route ? `/${route}` : null;
}

if (goatCounterCode && typeof document !== "undefined") {
  window.goatcounter = { no_onload: true };
  let lastPage = null;
  let ready = false;
  const pending = [];

  function flushCounts() {
    if (!ready || window.location.search) return;
    while (pending.length) {
      const path = pending.shift();
      window.goatcounter.count({ path, title: `ApprenticeHub ${path}`, referrer: "" });
    }
  }

  function trackPage() {
    // GoatCounter's client includes location.search automatically, so don't count
    // any URL with a query string, even when our explicit path is normalized.
    const page = window.location.search ? null : analyticsPage(window.location.pathname, window.location.hash);
    if (page === lastPage) return;
    lastPage = page;
    if (page) pending.push(page);
    flushCounts();
  }

  const script = document.createElement("script");
  script.async = true;
  script.referrerPolicy = "no-referrer";
  script.dataset.goatcounter = `https://${goatCounterCode}.goatcounter.com/count`;
  script.src = "https://gc.zgo.at/count.js";
  script.onload = () => { ready = true; flushCounts(); };
  window.addEventListener("hashchange", trackPage);
  trackPage();
  document.head.appendChild(script);
}
