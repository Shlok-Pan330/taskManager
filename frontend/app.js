// Change from: const API_URL = "http://localhost:8000/api";
// To this:
const API_URL = "/api";

//const API_URL = "http://localhost:8000/api";

// Load tasks when page opens
async function fetchTasks() {
    const response = await fetch(API_URL);
    const tasks = await response.json();
    const list = document.getElementById("taskList");
    list.innerHTML = "";

    tasks.forEach(task => {
        const li = document.createElement("li");

        const span = document.createElement("span");
        span.textContent = task.title;
        span.className = task.completed ? "task-title completed" : "task-title";
        span.onclick = () => toggleTask(task.id);

        const delBtn = document.createElement("button");
        delBtn.textContent = "Delete";
        delBtn.className = "delete-btn";
        delBtn.onclick = () => deleteTask(task.id);

        li.appendChild(span);
        li.appendChild(delBtn);
        list.appendChild(li);
    });
}

// Add a new task
async function addTask() {
    const input = document.getElementById("taskInput");
    const title = input.value.trim();
    if (!title) return;

    await fetch(`${API_URL}/add-tasks`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title: title })
    });

    input.value = "";
    fetchTasks();
}

// Toggle completed status
async function toggleTask(id) {
    await fetch(`${API_URL}/tasks/${id}`, { method: "PUT" });
    fetchTasks();
}

// Delete a task
async function deleteTask(id) {
    await fetch(`${API_URL}/tasks/${id}`, { method: "DELETE" });
    fetchTasks();
}

// Initial load
fetchTasks();
