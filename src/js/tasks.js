document.addEventListener("DOMContentLoaded", () => {
  // Elementos
  const taskInput = document.getElementById("task-input");
  const taskPriority = document.getElementById("task-priority");
  const addTaskBtn = document.getElementById("add-task-btn");
  const tasksList = document.getElementById("tasks-list");
  const emptyState = document.getElementById("empty-state");
  const filterTabs = document.querySelectorAll(".filter-tab");

  // Estado
  let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  let currentFilter = "todas";

  // Inicializa
  renderTasks();
  updateStats();

  // Adicionar tarefa
  addTaskBtn.addEventListener("click", addTask);
  taskInput.addEventListener("keypress", (e) => {
    if (e.key === "Enter") addTask();
  });

  function addTask() {
    const text = taskInput.value.trim();
    if (!text) return;

    const task = {
      id: Date.now(),
      text: text,
      priority: taskPriority.value,
      completed: false,
      createdAt: new Date().toISOString()
    };

    tasks.unshift(task);
    saveTasks();
    renderTasks();
    updateStats();

    taskInput.value = "";
    taskInput.focus();
  }

  // Renderizar tarefas
  function renderTasks() {
    tasksList.innerHTML = "";
    
    const filteredTasks = filterTasks();

    if (filteredTasks.length === 0) {
      emptyState.classList.add("show");
      return;
    }

    emptyState.classList.remove("show");

    filteredTasks.forEach(task => {
      const taskEl = createTaskElement(task);
      tasksList.appendChild(taskEl);
    });
  }

  // Criar elemento de tarefa
  function createTaskElement(task) {
    const div = document.createElement("div");
    div.className = `task-item priority-${task.priority} ${task.completed ? "completed" : ""}`;
    div.dataset.id = task.id;

    const date = new Date(task.createdAt).toLocaleDateString("pt-BR", {
      day: "2-digit",
      month: "short"
    });

    div.innerHTML = `
      <div class="task-checkbox ${task.completed ? "checked" : ""}" onclick="toggleTask(${task.id})"></div>
      <div class="task-content">
        <div class="task-text">${task.text}</div>
        <div class="task-meta">
          <span class="task-priority-badge ${task.priority}">${task.priority}</span>
          <span>📅 ${date}</span>
        </div>
      </div>
      <div class="task-actions">
        <button class="task-btn edit" onclick="editTask(${task.id})" title="Editar">✏️</button>
        <button class="task-btn delete" onclick="deleteTask(${task.id})" title="Excluir">🗑️</button>
      </div>
    `;

    return div;
  }

  // Toggle tarefa (marcar/desmarcar)
  window.toggleTask = function(id) {
    const task = tasks.find(t => t.id === id);
    if (task) {
      task.completed = !task.completed;
      saveTasks();
      renderTasks();
      updateStats();
    }
  };

  // Editar tarefa
  window.editTask = function(id) {
    const task = tasks.find(t => t.id === id);
    if (task) {
      const newText = prompt("Editar tarefa:", task.text);
      if (newText && newText.trim()) {
        task.text = newText.trim();
        saveTasks();
        renderTasks();
      }
    }
  };

  // Deletar tarefa
  window.deleteTask = function(id) {
    if (confirm("Tem certeza que deseja excluir esta tarefa?")) {
      tasks = tasks.filter(t => t.id !== id);
      saveTasks();
      renderTasks();
      updateStats();
    }
  };

  // Filtrar tarefas
  function filterTasks() {
    switch (currentFilter) {
      case "pendentes":
        return tasks.filter(t => !t.completed);
      case "concluidas":
        return tasks.filter(t => t.completed);
      case "alta":
        return tasks.filter(t => t.priority === "alta" && !t.completed);
      default:
        return tasks;
    }
  }

  // Filtros
  filterTabs.forEach(tab => {
    tab.addEventListener("click", () => {
      filterTabs.forEach(t => t.classList.remove("active"));
      tab.classList.add("active");
      currentFilter = tab.dataset.filter;
      renderTasks();
    });
  });

  // Atualizar estatísticas
  function updateStats() {
    const total = tasks.length;
    const completed = tasks.filter(t => t.completed).length;
    const pending = total - completed;
    const high = tasks.filter(t => t.priority === "alta" && !t.completed).length;

    document.getElementById("total-tasks").textContent = total;
    document.getElementById("completed-tasks").textContent = completed;
    document.getElementById("pending-tasks").textContent = pending;

    document.getElementById("count-all").textContent = total;
    document.getElementById("count-pending").textContent = pending;
    document.getElementById("count-completed").textContent = completed;
    document.getElementById("count-high").textContent = high;
  }

  // Salvar no localStorage
  function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }
});