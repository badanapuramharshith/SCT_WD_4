const addBtn = document.getElementById("add-btn");
const taskInput = document.getElementById("task-input");
const taskDate = document.getElementById("task-date");
const taskList = document.getElementById("task-list");

addBtn.addEventListener("click", addTask);

function addTask() {
  const taskText = taskInput.value.trim();
  const dateTime = taskDate.value;

  if (taskText === "") {
    alert("Please enter a task!");
    return;
  }

  const li = document.createElement("li");
  li.classList.add("task-item");

  const taskDetails = document.createElement("div");
  taskDetails.classList.add("task-details");

  const taskName = document.createElement("span");
  taskName.textContent = taskText;

  const dateSpan = document.createElement("span");
  dateSpan.classList.add("task-date");
  if (dateTime) {
    const date = new Date(dateTime);
    dateSpan.textContent = `🕒 ${date.toLocaleString()}`;
  }

  taskDetails.appendChild(taskName);
  taskDetails.appendChild(dateSpan);
  li.appendChild(taskDetails);

  const buttonsDiv = document.createElement("div");
  buttonsDiv.classList.add("task-buttons");

  const completeBtn = document.createElement("button");
  completeBtn.textContent = "Done";
  completeBtn.classList.add("complete-btn");
  completeBtn.addEventListener("click", () => {
    li.classList.toggle("completed");
  });

  const editBtn = document.createElement("button");
  editBtn.textContent = "Edit";
  editBtn.classList.add("edit-btn");
  editBtn.addEventListener("click", () => {
    const newTask = prompt("Edit your task:", taskName.textContent);
    if (newTask) taskName.textContent = newTask;
  });

  const deleteBtn = document.createElement("button");
  deleteBtn.textContent = "Del";
  deleteBtn.classList.add("delete-btn");
  deleteBtn.addEventListener("click", () => {
    li.remove();
  });

  buttonsDiv.appendChild(completeBtn);
  buttonsDiv.appendChild(editBtn);
  buttonsDiv.appendChild(deleteBtn);
  li.appendChild(buttonsDiv);

  taskList.appendChild(li);

  taskInput.value = "";
  taskDate.value = "";
}
