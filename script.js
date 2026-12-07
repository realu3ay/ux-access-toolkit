const foreground = document.querySelector("#foreground");
const background = document.querySelector("#background");
const foregroundValue = document.querySelector("#foreground-value");
const backgroundValue = document.querySelector("#background-value");
const preview = document.querySelector("#preview");

function channelToLinear(value) {
  const channel = value / 255;
  return channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4;
}

function luminance(hex) {
  const clean = hex.replace("#", "");
  const values = [0, 2, 4].map((index) => parseInt(clean.slice(index, index + 2), 16));
  const [r, g, b] = values.map(channelToLinear);
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function contrastRatio(first, second) {
  const one = luminance(first);
  const two = luminance(second);
  const lighter = Math.max(one, two);
  const darker = Math.min(one, two);
  return (lighter + 0.05) / (darker + 0.05);
}

function setResult(id, passes) {
  const element = document.getElementById(id);
  element.textContent = passes ? "Pass" : "Needs work";
  element.classList.toggle("pass", passes);
  element.classList.toggle("fail", !passes);
}

function updateContrast() {
  const textColour = foreground.value.toUpperCase();
  const surfaceColour = background.value.toUpperCase();
  const ratio = contrastRatio(textColour, surfaceColour);

  foregroundValue.textContent = textColour;
  backgroundValue.textContent = surfaceColour;
  preview.style.color = textColour;
  preview.style.backgroundColor = surfaceColour;

  document.querySelector("#ratio").textContent = `${ratio.toFixed(2)}:1`;
  document.querySelector("#ratio-summary").textContent =
    ratio >= 7 ? "Strong contrast" :
    ratio >= 4.5 ? "Meets AA for normal text" :
    ratio >= 3 ? "Suitable for large text only at AA" :
    "Insufficient text contrast";

  setResult("normal-aa", ratio >= 4.5);
  setResult("large-aa", ratio >= 3);
  setResult("normal-aaa", ratio >= 7);
  setResult("large-aaa", ratio >= 4.5);
}

foreground.addEventListener("input", updateContrast);
background.addEventListener("input", updateContrast);

document.querySelector("#swap-colours").addEventListener("click", () => {
  const previousForeground = foreground.value;
  foreground.value = background.value;
  background.value = previousForeground;
  updateContrast();
});

const checklist = document.querySelector("#checklist");
const checks = [...checklist.querySelectorAll('input[type="checkbox"]')];
const progressBar = document.querySelector("#progress-bar");

function updateProgress() {
  const completed = checks.filter((check) => check.checked).length;
  const percentage = Math.round((completed / checks.length) * 100);

  document.querySelector("#progress-label").textContent = `${completed} of ${checks.length} reviewed`;
  document.querySelector("#progress-percent").textContent = `${percentage}%`;
  document.querySelector("#progress-fill").style.width = `${percentage}%`;
  progressBar.setAttribute("aria-valuenow", String(completed));
  document.querySelector("#checklist-status").textContent =
    completed === checks.length ? "All items reviewed. Keep testing with real users." : "Your checks stay in this page only.";
}

checks.forEach((check) => check.addEventListener("change", updateProgress));

document.querySelector("#reset-checklist").addEventListener("click", () => {
  checks.forEach((check) => { check.checked = false; });
  updateProgress();
  checks[0].focus();
});

updateContrast();
updateProgress();
