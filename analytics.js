// Privacy-friendly visitor counts (GoatCounter: no cookies, no personal data).
// Paste your GoatCounter site code below (the part before .goatcounter.com). Leave empty to turn tracking off.
const goatCounterCode = "drrutled";

if (goatCounterCode && typeof document !== "undefined") {
  const script = document.createElement("script");
  script.async = true;
  script.dataset.goatcounter = `https://${goatCounterCode}.goatcounter.com/count`;
  script.src = "https://gc.zgo.at/count.js";
  document.head.appendChild(script);
}
