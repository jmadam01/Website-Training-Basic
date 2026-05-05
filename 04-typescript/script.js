"use strict";
const helloBtn = document.getElementById("helloBtn");
const message = document.getElementById("message");
const year = document.getElementById("year");
if (year) {
    year.textContent = new Date().getFullYear().toString();
}
if (helloBtn && message) {
    helloBtn.addEventListener("click", () => {
        message.textContent = "Nice! Your TypeScript site is interactive.";
    });
}
