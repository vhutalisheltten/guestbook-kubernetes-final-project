"use strict";

const form = document.getElementById("guestbook-form");
const input = document.getElementById("message");
const entries = document.getElementById("entries");

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const entry = document.createElement("li");
  entry.textContent = input.value.trim();
  entries.prepend(entry);
  input.value = "";
  input.focus();
});
