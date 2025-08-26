// ————————————————————————————————————————————————————————————
// 1.
// selectors and initial variables
// ————————————————————————————————————————————————————————————
const taskInput = document.getElementById("taskInput");
const addTaskButton = document.getElementById("addTask");
const taskList = document.getElementById("taskList");

// ————————————————————————————————————————————————————————————
// 2.
// create event listener to add item to the list
// ————————————————————————————————————————————————————————————
addTaskButton.addEventListener("click", () => {
  const text = taskInput.value.trim();
  if (!text) return;
  addTask(text);
  taskInput.value = "";
  taskInput.focus();
});

// ————————————————————————————————————————————————————————————
// 3. & 4.
// create function to add input into the output list
// ————————————————————————————————————————————————————————————
function addTask(text) {
  const li = document.createElement("li");
  li.textContent = text;

  const doneButton = document.createElement("button");
  doneButton.textContent = "Done";
  doneButton.className = "done";
  li.appendChild(doneButton);

  const deleteButton = document.createElement("button");
  deleteButton.textContent = "Delete";
  deleteButton.className = "delete";
  li.appendChild(deleteButton);

  taskList.appendChild(li);
}

// ————————————————————————————————————————————————————————————
// 4.
// create event handler to handle buttons
// ————————————————————————————————————————————————————————————

taskList.addEventListener("click", function (event) {
  if (event.target.classList.contains("done")) {
    event.target.parentElement.classList.toggle("completed");
  }
  if (event.target.classList.contains("delete")) {
    taskList.removeChild(event.target.parentElement);
  }
});
