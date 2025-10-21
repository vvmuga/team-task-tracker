// Sample team data
const teamMembers = [
  { id: 1, name: "Alice Johnson", email: "alice@example.com", role: "Developer" },
  { id: 2, name: "Bob Smith", email: "bob@example.com", role: "Designer" },
  { id: 3, name: "Cynthia Lee", email: "cynthia@example.com", role: "Project Manager" }
];

// Get saved tasks or start with an empty array
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

// DOM elements
const teamList = document.getElementById("teamList");
const taskList = document.getElementById("taskList");
const taskForm = document.getElementById("taskForm");
const taskDescription = document.getElementById("taskDescription");
const taskAssignee = document.getElementById("taskAssignee");
const filterSelect = document.getElementById("filterSelect");

// Load everything on page load
document.addEventListener("DOMContentLoaded", () => {
  renderTeamMembers();
  populateAssigneeDropdown();
  renderTasks();
});

// Create team member cards
function renderTeamMembers() {
  teamList.innerHTML = "";
  teamMembers.forEach(member => {
    const div = document.createElement("div");
    div.className = "team-member";
    div.innerHTML = `<strong>${member.name}</strong><br>${member.role}`;
    teamList.appendChild(div);
  });
}

// Populate dropdowns
function populateAssigneeDropdown() {
  taskAssignee.innerHTML = "";
  filterSelect.innerHTML = `<option value="all">All</option>`;
  teamMembers.forEach(member => {
    const option = document.createElement("option");
    option.value = member.id;
    option.textContent = member.name;
    taskAssignee.appendChild(option);

    const filterOption = option.cloneNode(true);
    filterSelect.appendChild(filterOption);
  });
}

// Render all tasks
function renderTasks(filter = "all") {
  taskList.innerHTML = "";
  let filteredTasks = filter === "all" ? tasks : tasks.filter(t => t.assignedTo == filter);

  filteredTasks.forEach(task => {
    const li = document.createElement("li");
    li.className = "task-item" + (task.completed ? " completed" : "");
    li.innerHTML = `
      <span class="description">${task.description} — <small>${getMemberName(task.assignedTo)}</small></span>
      <div>
        <input type="checkbox" ${task.completed ? "checked" : ""} onchange="toggleComplete(${task.id})">
        <button onclick="deleteTask(${task.id})">🗑</button>
      </div>
    `;
    taskList.appendChild(li);
  });
}

// Helper: get member name by ID
function getMemberName(id) {
  const member = teamMembers.find(m => m.id === id);
  return member ? member.name : "Unknown";
}

// Add new task
taskForm.addEventListener("submit", e => {
  e.preventDefault();
  const description = taskDescription.value.trim();
  const assignedTo = parseInt(taskAssignee.value);

  if (!description) return alert("Please enter a task description.");

  const newTask = {
    id: Date.now(),
    description,
    assignedTo,
    completed: false
  };

  tasks.push(newTask);
  saveTasks();
  taskForm.reset();
  renderTasks();
});

// Toggle completion
function toggleComplete(id) {
  tasks = tasks.map(task =>
    task.id === id ? { ...task, completed: !task.completed } : task
  );
  saveTasks();
  renderTasks(filterSelect.value);
}

// Delete task
function deleteTask(id) {
  tasks = tasks.filter(task => task.id !== id);
  saveTasks();
  renderTasks(filterSelect.value);
}

// Filter tasks by member
filterSelect.addEventListener("change", e => renderTasks(e.target.value));

// Save to local storage
function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}
