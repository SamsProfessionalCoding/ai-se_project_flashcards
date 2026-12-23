import { decks } from "./decks.js";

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

// Declare more variables for the HTML capturing
const form = document.querySelector("#new-deck-form");
const submitBtn = form.querySelector('button[type="submit"]');
const textarea = form.querySelector("textarea");

function disableSubmitBtn() {
  submitBtn.disabled = false;
}

// prevent default event and list form details in variables //
form.addEventListener("submit", (e) => {
  e.preventDefault();

  const formData = new FormData(e.target);
  const values = Object.fromEntries(formData);
  const jsonData = JSON.parse(textarea.value);
  const name = jsonData.name;
  const color = normalizeColor(values.color);
  const id = `${slugify(name)}-${Date.now()}`;

  decks.push({
    id,
    color,
    name,
    cards: jsonData.cards,
  });

  window.location.hash = `deck/${id}`;
});

// Error modal //
const errorModal = document.querySelector("#error-modal");
const errorModalCloseButton = errorModal.querySelector(
  ".modal__btn_type_confirm",
);
const errorModalMessage = errorModal.querySelector(".modal__error");

errorModalCloseButton.addEventListener("click", () => {
  errorModal.classList.remove("modal_visible");
});

export { disableSubmitBtn, slugify, normalizeColor };
