// Set this to your Amazon Associates Canada tracking ID (for example, "example-20").
window.APPRENTICEHUB_AMAZON_TAG = "apprenticeh0f-20";

window.amazonSearchUrl = function (query) {
  const params = new URLSearchParams({ k: String(query) });
  const tag = String(window.APPRENTICEHUB_AMAZON_TAG || "").trim();
  if (tag) params.set("tag", tag);
  return `https://www.amazon.ca/s?${params}`;
};

window.amazonHomeUrl = function () {
  const params = new URLSearchParams();
  const tag = String(window.APPRENTICEHUB_AMAZON_TAG || "").trim();
  if (tag) params.set("tag", tag);
  return `https://www.amazon.ca/${params.toString() ? `?${params}` : ""}`;
};

window.hasAmazonAssociateTag = function () {
  return Boolean(String(window.APPRENTICEHUB_AMAZON_TAG || "").trim());
};

const amazonShopLink = document.getElementById("amazon-shop-link");
if (amazonShopLink) amazonShopLink.href = window.amazonHomeUrl();
const amazonShopDisclosure = document.getElementById("amazon-shop-disclosure");
if (amazonShopDisclosure) {
  amazonShopDisclosure.textContent = window.hasAmazonAssociateTag()
    ? "As an Amazon Associate I earn from qualifying purchases. Affiliate proceeds help pay for hosting, site improvements, and attending future trade events."
    : "Amazon links are not affiliate links until a tracking ID is configured.";
}
