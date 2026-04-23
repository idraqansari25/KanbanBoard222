let draggedTask = null;

function addTask(inputId, columnId) {
  const input = document.getElementById(inputId);
  const text = input.value.trim();

  if (text === "") return;

  const task = document.createElement("div");
  task.className = "task";
  task.draggable = true;
  task.innerText = text;

  task.addEventListener("dragstart", () => {
    draggedTask = task;
  });

  document.getElementById(columnId).appendChild(task);
  input.value = "";
}

/* Drag & Drop */
document.querySelectorAll(".column").forEach(column => {
  column.addEventListener("dragover", (e) => {
    e.preventDefault();
    column.classList.add("drag-over");
  });

  column.addEventListener("dragleave", () => {
    column.classList.remove("drag-over");
  });

  column.addEventListener("drop", () => {
    column.classList.remove("drag-over");
    const list = column.querySelector(".task-list");

    if (draggedTask) {
      list.appendChild(draggedTask);
    }
  });
});
