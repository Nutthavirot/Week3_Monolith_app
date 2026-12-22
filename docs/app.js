// app.js - Frontend Logic
// ENGSE207 Software Architecture - Week 3 Lab

// ========================================
// PART 1: STATE MANAGEMENT
// ========================================
let allTasks = [];
let currentFilter = "ALL";


// ========================================
// PART 2: DOM ELEMENTS
// ========================================
const addTaskForm = document.getElementById("addTaskForm");
const statusFilter = document.getElementById("statusFilter");
const loadingOverlay = document.getElementById("loadingOverlay");

// Task list containers
const todoTasks = document.getElementById("todoTasks");
const progressTasks = document.getElementById("progressTasks");
const doneTasks = document.getElementById("doneTasks");

// Task counters
const todoCount = document.getElementById("todoCount");
const progressCount = document.getElementById("progressCount");
const doneCount = document.getElementById("doneCount");


// Local-only storage for the GitHub Pages demo.
const storageKey = "week3-task-board-demo-v1";

function saveTasks() {
    try {
        localStorage.setItem(storageKey, JSON.stringify(allTasks));
    } catch (error) {
        alert("Browser storage is unavailable. Changes will only last until this page is closed.");
    }
}

function fetchTasks() {
    try {
        const saved = localStorage.getItem(storageKey);
        if (saved === null) {
            const created = new Date().toISOString();
            allTasks = [
                { id: 1, title: "Plan the task board", description: "Outline the main features.", priority: "MEDIUM", status: "TODO", created_at: created },
                { id: 2, title: "Build the interface", description: "Arrange the three status columns.", priority: "HIGH", status: "IN_PROGRESS", created_at: created },
                { id: 3, title: "Set up the project", description: "Prepare the Week 3 workspace.", priority: "LOW", status: "DONE", created_at: created }
            ];
            saveTasks();
        } else {
            const parsed = JSON.parse(saved);
            if (!Array.isArray(parsed)) throw new Error("Invalid saved tasks");
            allTasks = parsed;
        }
    } catch (error) {
        console.error(error);
        allTasks = [];
        alert("Could not read saved tasks from this browser.");
    }
    renderTasks();
}

function createTask(taskData) {
    const id = Math.max(0, ...allTasks.map(task => Number(task.id) || 0)) + 1;
    allTasks.unshift({ ...taskData, id, status: "TODO", created_at: new Date().toISOString() });
    saveTasks();
    addTaskForm.reset();
    renderTasks();
}

function updateTaskStatus(taskId, newStatus) {
    const task = allTasks.find(item => item.id === taskId);
    if (!task) return;
    task.status = newStatus;
    saveTasks();
    renderTasks();
}

function deleteTask(taskId) {
    if (!confirm("Are you sure?")) return;
    allTasks = allTasks.filter(task => task.id !== taskId);
    saveTasks();
    renderTasks();
}

// ========================================
// PART 7: MAIN RENDER FUNCTION
// ========================================
function renderTasks() {
    todoTasks.innerHTML = "";
    progressTasks.innerHTML = "";
    doneTasks.innerHTML = "";

    let filtered = allTasks;
    if (currentFilter !== "ALL") {
        filtered = allTasks.filter(t => t.status === currentFilter);
    }

    const todo = filtered.filter(t => t.status === "TODO");
    const progress = filtered.filter(t => t.status === "IN_PROGRESS");
    const done = filtered.filter(t => t.status === "DONE");

    todoCount.textContent = todo.length;
    progressCount.textContent = progress.length;
    doneCount.textContent = done.length;

    renderTaskList(todo, todoTasks, "TODO");
    renderTaskList(progress, progressTasks, "IN_PROGRESS");
    renderTaskList(done, doneTasks, "DONE");
}


// ========================================
// PART 8: RENDER TASK LIST
// ========================================
function renderTaskList(tasks, container, currentStatus) {
    if (tasks.length === 0) {
        container.innerHTML = `<p class="empty-state">No tasks</p>`;
        return;
    }

    tasks.forEach(task => container.appendChild(createTaskCard(task, currentStatus)));
}


// ========================================
// PART 9: TASK CARD COMPONENT
// ========================================
function createTaskCard(task, currentStatus) {
    const card = document.createElement("div");
    card.className = "task-card";

    const priorityClass = `priority-${task.priority?.toLowerCase() || "low"}`;

    card.innerHTML = `
        <div class="task-header">
            <h4>${escapeHtml(task.title)}</h4>
            <span class="priority-badge ${priorityClass}">${task.priority}</span>
        </div>
        ${task.description ? `<p>${escapeHtml(task.description)}</p>` : ""}
        <small>Created: ${formatDate(task.created_at)}</small>

        <div class="task-actions">
            ${createStatusButtons(task.id, currentStatus)}
            <button class="btn btn-danger btn-sm" onclick="deleteTask(${task.id})">🗑 Delete</button>
        </div>
    `;

    return card;
}


// ========================================
// PART 10: STATUS BUTTONS GENERATOR
// ========================================
function createStatusButtons(taskId, currentStatus) {
    const btn = [];

    if (currentStatus !== "TODO") {
        btn.push(`<button class="btn btn-warning btn-sm" onclick="updateTaskStatus(${taskId}, 'TODO')">← To Do</button>`);
    }
    if (currentStatus !== "IN_PROGRESS") {
        btn.push(`<button class="btn btn-info btn-sm" onclick="updateTaskStatus(${taskId}, 'IN_PROGRESS')">→ In Progress</button>`);
    }
    if (currentStatus !== "DONE") {
        btn.push(`<button class="btn btn-success btn-sm" onclick="updateTaskStatus(${taskId}, 'DONE')">✔ Done</button>`);
    }

    return btn.join("");
}


// ========================================
// PART 11: UTILITIES
// ========================================
function escapeHtml(text) {
    const div = document.createElement("div");
    div.textContent = text;
    return div.innerHTML;
}

function formatDate(dateStr) {
    return new Date(dateStr).toLocaleString();
}

function showLoading() { loadingOverlay.style.display = "flex"; }
function hideLoading() { loadingOverlay.style.display = "none"; }


// ========================================
// PART 12: EVENT LISTENERS
// ========================================
addTaskForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const title = document.getElementById("taskTitle").value.trim();
    const description = document.getElementById("taskDescription").value.trim();
    const priority = document.getElementById("taskPriority").value;

    if (!title) return alert("Please enter a title");

    createTask({ title, description, priority });
});

statusFilter.addEventListener("change", (e) => {
    currentFilter = e.target.value;
    renderTasks();
});


// ========================================
// PART 13: INITIALIZATION
// ========================================
document.addEventListener("DOMContentLoaded", () => {
    console.log("Task board initialized.");
    fetchTasks();
});


// ========================================
// PART 14: GLOBAL
// ========================================
window.updateTaskStatus = updateTaskStatus;
window.deleteTask = deleteTask;