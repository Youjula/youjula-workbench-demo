// Keep the guide usable on its own, without loading the full workbench.
const modes = document.querySelector(".switch");
const buttons = modes.querySelectorAll("button");
const tasks = document.querySelectorAll(".tasks input");
const lines = document.getElementById("task-lines");

function updateDraft() {
  lines.textContent = Array.from(tasks, task =>
    `- [${task.checked ? "x" : " "}] ${task.labels[0].textContent.trim()}`
  ).join("\n");
}

for (const button of buttons) {
  button.addEventListener("click", () => {
    for (const tab of buttons) {
      tab.setAttribute("aria-pressed", String(tab === button));
      document.getElementById(tab.getAttribute("aria-controls")).hidden = tab !== button;
    }
    updateDraft();
  });
}
modes.hidden = false;
document.querySelector(".hint").hidden = false;
