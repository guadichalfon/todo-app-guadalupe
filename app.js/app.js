
let tasks = getTasks();

function renderTasks() {
  const list = document.getElementById("taskList");
  list.innerHTML = "";

  tasks.forEach((task, index) => {
    list.innerHTML += `
      <li>
        ${task}
        <button onclick="deleteTask(${index})">Eliminar</button>
      </li>
    `;
  });
}

function addTask() {
  const input = document.getElementById("taskInput");
  const value = input.value;

  if (!validateTask(value)) return;

  tasks.push(value);
  saveTasks(tasks);
  renderTasks();
  input.value = "";
}

function deleteTask(index) {
  if (confirm("¿Eliminar tarea?")) {
    tasks.splice(index, 1);
    saveTasks(tasks);
    renderTasks();
  }
}

renderTasks();