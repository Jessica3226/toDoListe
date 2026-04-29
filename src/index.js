const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const tasksList = document.getElementById("tasks");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

// Sauvegarder
function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Afficher les tâches
function renderTasks() {
    tasksList.innerHTML = "";

    if (tasks.length === 0) {
        tasksList.innerHTML = "<li class='empty'>Aucune tâche</li>";
        return;
    }

    tasks.forEach(task => {
        const li = document.createElement("li");
        li.className = "task";
        if (task.done) li.classList.add("done");

        li.innerHTML = `
            <label class="task-label">
                <input type="checkbox" ${task.done ? "checked" : ""}>
                <span>${task.text}</span>
            </label>
            <button class="delete" type="button">
            <i class="fa-solid fa-trash"></i>
        </button>
        `;

        // Toggle done
        li.querySelector("input").addEventListener("change", () => {
            task.done = !task.done;
            saveTasks();
            renderTasks();
        });

        // Delete
        li.querySelector(".delete").addEventListener("click", () => {
            tasks = tasks.filter(t => t.id !== task.id);
            saveTasks();
            renderTasks();
        });

        tasksList.appendChild(li);
    });
}

// Ajouter une tâche
function addTask() {
    const text = taskInput.value.trim();
    if (text === "") return;

    const newTask = {
        id: Date.now(),
        text: text,
        done: false
    };

    tasks.push(newTask);
    saveTasks();
    renderTasks();

    taskInput.value = "";
}

// Events
addBtn.addEventListener("click", addTask);

taskInput.addEventListener("keypress", (e) => {
    if (e.key === "Enter") {
        addTask();
    }
});

// Initial render
renderTasks();