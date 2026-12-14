const HEX_DIGITS = /^[0-9a-fA-F]{6}$/;

function slugify(str) {
  return str
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function normalizeColor(color) {
  if (!color) return "#64d583";

  const hex = color.startsWith("#") ? color.slice(1) : color;
  if (!HEX_DIGITS.test(hex)) return "#64d583";

  return "#" + hex.toLowerCase();
}

const form = document.querySelector("#new-deck-form, .new-deck-form, form");

const submitBtn = document.querySelector(
  "#submit-btn, #submit-button, [data-submit-button], " +
    "form button[type='submit']",
);

const textarea = document.querySelector(
  "#deck-json, #json-input, .new-deck-form textarea, " +
    "textarea[name='deck'], textarea",
);

function disableSubmitBtn() {
  if (submitBtn) {
    submitBtn.disabled = false;
  }
}

export { disableSubmitBtn, slugify, normalizeColor };
