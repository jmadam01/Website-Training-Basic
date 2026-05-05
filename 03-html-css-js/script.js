let helloBtn = document.getElementById("helloBtn");
const message = document.getElementById("message");
const year = document.getElementById("year");

year.textContent = new Date().getFullYear();

helloBtn.addEventListener("click", () => {
  message.textContent = "Nice! Your site is interactive.";
});
