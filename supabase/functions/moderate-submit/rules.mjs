// Pure validation and screening rules for community submissions. Used by the edge function and its tests.

export const limits = { title: [4, 120], body: [1, 5000], reply: [1, 3000], name: [2, 30], category: [1, 60] };

const patterns = {
  email: /[^\s@]+@[^\s@]+\.[a-z]{2,}/i,
  phone: /(?:\+?1[\s.-]?)?\(?\d{3}\)?[\s.-]?\d{3}[\s.-]?\d{4}/,
  repeated: /(.)\1{9,}/
};

const categoryLabels = {
  sexual: "sexual content", "sexual/minors": "sexual content", harassment: "harassment",
  "harassment/threatening": "threats", hate: "hate", "hate/threatening": "hate and threats",
  illicit: "illegal activity", "illicit/violent": "violent illegal activity", violence: "violence",
  "violence/graphic": "graphic violence", "self-harm": "self-harm", "self-harm/intent": "self-harm", "self-harm/instructions": "self-harm"
};

const inRange = (text, [min, max]) => typeof text === "string" && text.trim().length >= min && text.trim().length <= max;

// Returns the cleaned fields to store, or an error message to show the writer.
export function validateSubmission(input) {
  const type = input?.type;
  if (type === "profile") {
    if (!inRange(input.display_name, limits.name)) return { error: "Choose a display name between 2 and 30 characters." };
    return { type, text: input.display_name.trim(), fields: { display_name: input.display_name.trim() } };
  }
  if (type === "reply") {
    if (!Number.isInteger(input.post_id) || input.post_id < 1) return { error: "That discussion is not available." };
    if (!inRange(input.body, limits.reply)) return { error: "Replies must be between 1 and 3000 characters." };
    return { type, text: input.body.trim(), fields: { post_id: input.post_id, body: input.body.trim() } };
  }
  if (type === "post") {
    if (input.kind !== "discussion") return { error: "Only discussions can be posted right now." };
    if (typeof input.trade !== "string" || !/^[a-z0-9-]{1,60}$/.test(input.trade)) return { error: "Choose a valid trade." };
    if (!inRange(input.category, limits.category)) return { error: "Choose a category." };
    if (!inRange(input.title, limits.title)) return { error: "Titles must be between 4 and 120 characters." };
    if (!inRange(input.body, limits.body)) return { error: "Messages must be between 1 and 5000 characters." };
    const fields = { trade: input.trade, kind: "discussion", category: input.category.trim(), title: input.title.trim(), body: input.body.trim() };
    return { type, text: `${fields.title}\n\n${fields.body}`, fields };
  }
  return { error: "Unknown submission." };
}

// Cheap checks that run before the moderation API: personal information and spam.
export function screenText(text) {
  if (patterns.email.test(text)) return "Please don't share email addresses.";
  if (patterns.phone.test(text)) return "Please don't share phone numbers.";
  if ((text.match(/https?:\/\/|www\./gi) || []).length > 2) return "Please don't include more than two links.";
  if (patterns.repeated.test(text)) return "That looks like spam. Please rewrite it.";
  return null;
}

export function flaggedMessage(categories) {
  const labels = [...new Set(Object.entries(categories || {}).filter(([, flagged]) => flagged).map(([name]) => categoryLabels[name] || name))];
  return `Your submission was flagged by automatic moderation${labels.length ? ` (${labels.join(", ")})` : ""} and was not posted. Please revise it and try again.`;
}
