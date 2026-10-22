
const taskForm = document.getElementById("taskForm");
const taskInput = document.getElementById("taskInput");
const taskPriority = document.getElementById("taskPriority");
const taskList = document.getElementById("taskList");

let tasks = JSON.parse(localStorage.getItem("cozyTasks")) || [];
let currentFilter = "all";

const today = new Date();

function dateKey(date) {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;
}

let selectedDate = dateKey(today);
let calendarDate = new Date(today.getFullYear(), today.getMonth(), 1);

// ---------- DATE AND CLOCK ----------

function updateClock() {
    const now = new Date();

    document.getElementById("todayDate").textContent =
        now.toLocaleDateString("en-IN", {
            weekday: "short",
            day: "numeric",
            month: "short",
            year: "numeric"
        });

    document.getElementById("clock").textContent =
        now.toLocaleTimeString("en-US", {
            hour: "2-digit",
            minute: "2-digit",
            hour12: true
        });
}

updateClock();
setInterval(updateClock, 1000);

// ---------- SAVE TASKS ----------

function saveTasks() {
    localStorage.setItem("cozyTasks", JSON.stringify(tasks));
}

// ---------- ADD TASK ----------

taskForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const title = taskInput.value.trim();

    if (title === "") return;

    const task = {
        id: Date.now() + Math.random(),
        title: title,
        priority: taskPriority.value,
        completed: false,
        date: selectedDate,
        createdAt: Date.now()
    };

    tasks.push(task);

    saveTasks();
    renderTasks();

    taskInput.value = "";
    taskInput.focus();
});

// ---------- DISPLAY TASKS ----------

function renderTasks() {
    taskList.innerHTML = "";

    let visibleTasks = tasks.filter(function(task) {
        if (currentFilter === "today") {
            return task.date === dateKey(today);
        }

        if (currentFilter === "important") {
            return task.priority === "high" && !task.completed;
        }

        if (currentFilter === "completed") {
            return task.completed;
        }

        return true;
    });

    document.getElementById("emptyMessage").hidden =
        visibleTasks.length !== 0;

    visibleTasks.forEach(function(task) {
        const li = document.createElement("li");
        li.className = "task-item";

        if (task.completed) {
            li.classList.add("completed");
        }

        // Checkbox
        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.className = "task-check";
        checkbox.checked = task.completed;
        checkbox.setAttribute("aria-label", "Complete task");

        checkbox.addEventListener("change", function() {
            task.completed = checkbox.checked;
            saveTasks();
            renderTasks();
        });

        // Task name
        const name = document.createElement("span");
        name.className = "task-name";
        name.textContent = task.title;

        // Priority badge
        const priority = document.createElement("span");
        priority.className = `priority ${task.priority}`;
        priority.textContent =
            task.priority.charAt(0).toUpperCase() +
            task.priority.slice(1);

        // Edit and delete buttons
        const actions = document.createElement("div");
        actions.className = "task-actions";

        const editButton = document.createElement("button");
        editButton.textContent = "✎";
        editButton.title = "Edit task";
        editButton.setAttribute("aria-label", "Edit task");

        editButton.addEventListener("click", function() {
            const updatedTitle = prompt("Edit your task:", task.title);

            if (updatedTitle !== null && updatedTitle.trim() !== "") {
                task.title = updatedTitle.trim();
                saveTasks();
                renderTasks();
            }
        });

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "♧";
        deleteButton.title = "Delete task";
        deleteButton.setAttribute("aria-label", "Delete task");

        deleteButton.addEventListener("click", function() {
            tasks = tasks.filter(function(item) {
                return item.id !== task.id;
            });

            saveTasks();
            renderTasks();
        });

        actions.append(editButton, deleteButton);

        li.append(checkbox, name, priority, actions);
        taskList.appendChild(li);
    });

    updateStats();
}

// ---------- FILTER BUTTONS ----------

document.querySelectorAll("[data-filter]").forEach(function(button) {
    button.addEventListener("click", function() {
        currentFilter = button.dataset.filter;

        document.querySelectorAll("[data-filter]").forEach(function(item) {
            item.classList.toggle(
                "active",
                item.dataset.filter === currentFilter
            );
        });

        renderTasks();
    });
});

// ---------- TASK STATISTICS ----------

function updateStats() {
    const total = tasks.length;
    const completed = tasks.filter(task => task.completed).length;
    const remaining = total - completed;

    const highPriority = tasks.filter(function(task) {
        return task.priority === "high" && !task.completed;
    }).length;

    const percentage = total === 0
        ? 0
        : Math.round((completed / total) * 100);

    document.getElementById("totalStat").textContent = total;
    document.getElementById("completedStat").textContent = completed;
    document.getElementById("remainingStat").textContent = remaining;
    document.getElementById("priorityStat").textContent = highPriority;

    document.getElementById("taskCount").textContent =
        `${total} task${total !== 1 ? "s" : ""}`;

    document.getElementById("remainingText").textContent =
        `${remaining} task${remaining !== 1 ? "s" : ""} remaining`;

    document.getElementById("progressBar").style.width =
        `${percentage}%`;

    document.getElementById("progressText").textContent =
        `${percentage}% completed`;

    document.querySelector(".progress-section").setAttribute(
        "aria-label",
        `${percentage}% of tasks completed`
    );
}

// ---------- CLEAR COMPLETED TASKS ----------

document.getElementById("clearCompleted").addEventListener("click", function() {
    tasks = tasks.filter(task => !task.completed);

    saveTasks();
    renderTasks();
});

// ---------- CALENDAR ----------

const calendarDays = document.getElementById("calendarDays");

function renderCalendar() {
    calendarDays.innerHTML = "";

    const year = calendarDate.getFullYear();
    const month = calendarDate.getMonth();

    document.getElementById("monthLabel").textContent =
        calendarDate.toLocaleDateString("en-US", {
            month: "long",
            year: "numeric"
        });

    const weekdays = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];

    weekdays.forEach(function(day) {
        const heading = document.createElement("span");
        heading.className = "calendar-day weekday";
        heading.textContent = day;
        calendarDays.appendChild(heading);
    });

    const firstDay = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();

    // Empty cells before the first day
    for (let i = 0; i < firstDay; i++) {
        const empty = document.createElement("span");
        empty.className = "calendar-day empty";
        calendarDays.appendChild(empty);
    }

    // Actual dates
    for (let day = 1; day <= daysInMonth; day++) {
        const date = new Date(year, month, day);
        const key = dateKey(date);

        const button = document.createElement("button");
        button.className = "calendar-day";
        button.textContent = day;

        if (key === dateKey(today)) {
            button.classList.add("today");
        }

        if (key === selectedDate) {
            button.classList.add("selected");
        }

        button.setAttribute("aria-label", date.toDateString());

        button.addEventListener("click", function() {
            selectedDate = key;

            document.getElementById("selectedDateText").textContent =
                `Selected: ${date.toLocaleDateString("en-IN", {
                    day: "numeric",
                    month: "short",
                    year: "numeric"
                })}`;

            renderCalendar();
        });

        calendarDays.appendChild(button);
    }

    document.getElementById("selectedDateText").textContent =
        `Selected: ${new Date(
            year,
            month,
            Number(selectedDate.slice(8, 10))
        ).toLocaleDateString("en-IN", {
            day: "numeric",
            month: "short",
            year: "numeric"
        })}`;
}

document.getElementById("prevMonth").addEventListener("click", function() {
    calendarDate.setMonth(calendarDate.getMonth() - 1);
    renderCalendar();
});

document.getElementById("nextMonth").addEventListener("click", function() {
    calendarDate.setMonth(calendarDate.getMonth() + 1);
    renderCalendar();
});

// ---------- FOCUS TIMER ----------

let timerSeconds = 25 * 60;
let timerInterval = null;
let timerRunning = false;

const timerDisplay = document.getElementById("timerDisplay");
const startTimerButton = document.getElementById("startTimer");

function updateTimerDisplay() {
    const minutes = Math.floor(timerSeconds / 60);
    const seconds = timerSeconds % 60;

    timerDisplay.textContent =
        `${String(minutes).padStart(2, "0")}:` +
        `${String(seconds).padStart(2, "0")}`;
}

function stopTimer() {
    clearInterval(timerInterval);
    timerInterval = null;
    timerRunning = false;
    startTimerButton.textContent = "Start";
}

startTimerButton.addEventListener("click", function() {
    if (timerRunning) {
        stopTimer();
        return;
    }

    if (timerSeconds <= 0) return;

    timerRunning = true;
    startTimerButton.textContent = "Pause";

    timerInterval = setInterval(function() {
        timerSeconds--;
        updateTimerDisplay();

        if (timerSeconds <= 0) {
            stopTimer();
            alert("Focus session complete. Take a little break!");
        }
    }, 1000);
});

document.getElementById("resetTimer").addEventListener("click", function() {
    stopTimer();
    timerSeconds = 25 * 60;
    updateTimerDisplay();

    document.querySelectorAll(".preset").forEach(function(button) {
        button.classList.toggle(button.classList.contains("active"), false);
    });

    document.querySelector('[data-minutes="25"]').classList.add("active");
});

document.querySelectorAll(".preset").forEach(function(button) {
    button.addEventListener("click", function() {
        stopTimer();

        timerSeconds = Number(button.dataset.minutes) * 60;
        updateTimerDisplay();

        document.querySelectorAll(".preset").forEach(function(item) {
            item.classList.toggle("active", item === button);
        });
    });
});

// ---------- INITIAL RENDER ----------

renderTasks();
renderCalendar();
updateTimerDisplay();
