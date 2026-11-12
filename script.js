const loaderBg = document.querySelector("#loaderBg");
const replayButton = document.querySelector("#replayLoader");
let hideTimer;

function hideLoader() {
  loaderBg.classList.add("is-hidden");
  loaderBg.setAttribute("aria-hidden", "true");
}

function showLoader() {
  clearTimeout(hideTimer);
  loaderBg.classList.remove("is-hidden");
  loaderBg.removeAttribute("aria-hidden");
  hideTimer = window.setTimeout(hideLoader, 2500);
}

// Mirrors the 2.5-second timeout shown in the tutorial's JavaScript panel.
hideTimer = window.setTimeout(hideLoader, 2500);

replayButton.addEventListener("click", showLoader);
