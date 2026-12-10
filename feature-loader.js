// Scripts for pages other than the homepage (quiz, pay, swipe, community, trade guide extras...).
// They load when one of those pages opens, or quietly once the homepage has finished loading,
// so a first visit on a phone downloads less. Bump a file's ?v= here, not in index.html.
const featureScripts = [
  "/share-card.js?v=share2",
  "/swipe.js?v=lazy1",
  "/profile.js?v=concise2",
  "/quiz.js?v=concise2",
  "/myths.js?v=fix1",
  "/tools.js?v=trade-decks1",
  "/privacy.js?v=pathways1",
  "/home-facts.js?v=explore1",
  "/explore.js?v=explore1",
  "/challenge.js?v=lazy1",
  "/pay.js?v=concise2",
  "/stories.js?v=moderation1",
  "/plan.js?v=1",
  "/first-90.js?v=f92",
  "/wage-data.js?v=1",
  "/jobs-wages.js?v=2",
  "/hired.js?v=1",
  "/entrance.js?v=1"
];
const featureLoads = {};
let featuresReady = false;

function loadFeatureScript(src) {
  if (!featureLoads[src]) {
    featureLoads[src] = new Promise((resolve, reject) => {
      const script = document.createElement("script");
      script.src = src;
      // Run in list order, like the deferred tags they replace.
      script.async = false;
      script.onload = resolve;
      script.onerror = () => {
        script.remove?.();
        reject(new Error(`${src} did not load`));
      };
      document.head.appendChild(script);
    }).catch((error) => {
      delete featureLoads[src];
      throw error;
    });
  }
  return featureLoads[src];
}

function ensureFeatures() {
  return Promise.all(featureScripts.map(loadFeatureScript)).then(() => { featuresReady = true; });
}
