"use strict";

const rowsBody = document.querySelector("#benchmark-rows");
const category = document.querySelector("#category");
const sort = document.querySelector("#sort");
const tableStatus = document.querySelector("#table-status");
const rows = Array.from(rowsBody.querySelectorAll("tr[data-category]"), (row) => {
  const toggle = row.querySelector(".row-toggle");
  const detail = document.getElementById(toggle.getAttribute("aria-controls"));
  toggle.addEventListener("click", () => {
    const open = toggle.getAttribute("aria-expanded") === "true";
    toggle.setAttribute("aria-expanded", String(!open));
    toggle.lastElementChild.textContent = open ? "+" : "−";
    detail.hidden = open;
  });
  row.addEventListener("click", (event) => {
    if (!event.target.closest("button, a") && window.getSelection().isCollapsed) toggle.click();
  });
  return { row, toggle, detail };
});

function updateLeaderboard() {
  const metric = sort.value;
  const ascending = metric === "water" || metric === "sims";
  const sorted = [...rows].sort((a, b) => {
    const left = a.row.dataset[metric];
    const right = b.row.dataset[metric];
    if (left === "" || right === "") return Number(left === "") - Number(right === "");
    return (ascending ? 1 : -1) * (Number(left) - Number(right));
  });
  let count = 0;
  for (const { row, detail, toggle } of sorted) {
    const visible = category.value === "all" || row.dataset.category === category.value;
    row.hidden = !visible;
    detail.hidden = !visible || toggle.getAttribute("aria-expanded") !== "true";
    count += Number(visible);
    rowsBody.append(row, detail);
  }
  tableStatus.textContent = `${count} of ${rows.length} methods`;
}
category.addEventListener("change", updateLeaderboard);
sort.addEventListener("change", updateLeaderboard);
updateLeaderboard();

const dialog = document.querySelector("#lightbox");
const gallery = [...document.querySelectorAll(".zoom")];
const enlarged = document.querySelector("#enlarged");
const original = document.querySelector("#original-image");
let active = 0;
let trigger;

function showFigure(index) {
  active = (index + gallery.length) % gallery.length;
  const figure = gallery[active];
  enlarged.src = figure.href;
  enlarged.alt = figure.querySelector("img").alt;
  original.href = figure.href;
  document.querySelector("#lightbox-title").textContent = figure.dataset.title;
}

gallery.forEach((link, index) => link.addEventListener("click", (event) => {
  if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  event.preventDefault();
  trigger = link;
  showFigure(index);
  dialog.showModal();
}));
document.querySelector("#close-viewer").addEventListener("click", () => dialog.close());
document.querySelector("#previous").addEventListener("click", () => showFigure(active - 1));
document.querySelector("#next").addEventListener("click", () => showFigure(active + 1));
dialog.addEventListener("keydown", (event) => {
  if (event.key === "ArrowLeft") showFigure(active - 1);
  if (event.key === "ArrowRight") showFigure(active + 1);
});
dialog.addEventListener("close", () => trigger?.focus());

const tabs = [...document.querySelectorAll('[role="tab"]')];
function selectTab(chosen) {
  for (const tab of tabs) {
    const selected = tab === chosen;
    tab.setAttribute("aria-selected", String(selected));
    tab.tabIndex = selected ? 0 : -1;
    document.getElementById(tab.getAttribute("aria-controls")).hidden = !selected;
  }
}
for (const [index, tab] of tabs.entries()) {
  tab.addEventListener("click", () => selectTab(tab));
  tab.addEventListener("keydown", (event) => {
    const positions = { ArrowLeft: index - 1, ArrowRight: index + 1, Home: 0, End: tabs.length - 1 };
    if (!Object.hasOwn(positions, event.key)) return;
    event.preventDefault();
    const target = tabs[(positions[event.key] + tabs.length) % tabs.length];
    selectTab(target);
    target.focus();
  });
}

function copyFallback(text) {
  const area = document.createElement("textarea");
  const previous = document.activeElement;
  area.className = "sr-only";
  area.value = text;
  document.body.append(area);
  area.select();
  try {
    return document.execCommand("copy");
  } finally {
    area.remove();
    previous.focus();
  }
}
for (const button of document.querySelectorAll("[data-copy]")) {
  const originalLabel = button.textContent;
  let timeout;
  button.addEventListener("click", async () => {
    const text = document.getElementById(button.dataset.copy).textContent;
    let copied = false;
    try {
      await navigator.clipboard.writeText(text);
      copied = true;
    } catch {
      copied = copyFallback(text);
    }
    button.textContent = copied ? "Copied" : "Select and copy";
    document.querySelector("#clipboard-status").textContent = copied ? "Copied to clipboard." : "Clipboard unavailable. Select the code to copy it.";
    clearTimeout(timeout);
    timeout = setTimeout(() => { button.textContent = originalLabel; }, 2400);
  });
}
