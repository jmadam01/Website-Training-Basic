const helloBtn = document.getElementById("helloBtn") as HTMLButtonElement | null;
const message = document.getElementById("message") as HTMLDivElement | null;
const year = document.getElementById("year") as HTMLSpanElement | null;

if (year) {
  year.textContent = new Date().getFullYear().toString();
}

if (helloBtn && message) {
  helloBtn.addEventListener("click", () => {
    message.textContent = "Nice! Your TypeScript site is interactive.";
  });
}
