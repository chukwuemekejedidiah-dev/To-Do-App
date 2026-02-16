const taskInput = document.getElementById("new-task");
const addTaskBtn = document.getElementById("add-task");
const tasksUl = document.getElementById("tasks");
const emptyState = document.getElementById("empty-state");
const filterButtons = document.querySelectorAll("nav button");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function renderTasks(filter = "all") {
  tasksUl.innerHTML = "";
  let filteredTasks = tasks.filter(task => {
    if (filter === "completed") return task.completed;
    if (filter === "pending") return !task.completed;
    return true;
  });
  

  if (filteredTasks.length === 0) {
    emptyState.style.display = "block";
  } else {
    emptyState.style.display = "none";
    
    filteredTasks.forEach((task, index) => {
      const li = document.createElement("li");
      li.className = task.completed ? "completed" : "";
      li.innerHTML = `
        <span>${task.title}</span>
        <div>
          <button onclick="toggleTask(${index})">${task.completed ? "Undo" : "Done"}</button>
          <button onclick="deleteTask(${index})">Delete</button>
        </div>
      `;
      tasksUl.appendChild(li);
    });
  }
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function addTask() {
  const title = taskInput.value.trim();
  if (title === "") return;
  tasks.push({ title, completed: false });
  taskInput.value = "";
  renderTasks();
}

function toggleTask(index) {
  tasks[index].completed = !tasks[index].completed;
  renderTasks();
}

function deleteTask(index) {
  tasks.splice(index, 1);
  renderTasks();
}

addTaskBtn.addEventListener("click", addTask);
taskInput.addEventListener("keypress", e => {
  if (e.key === "Enter") addTask();
});

filterButtons.forEach(btn => {
  btn.addEventListener("click", () => renderTasks(btn.dataset.filter));
});

renderTasks();




