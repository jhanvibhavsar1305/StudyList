let tasks = [
    { title: "Finish the homepage", course: "Web Design", date: "2026-12-20", done: true },
    { title: "Practice SQL queries", course: "Database", date: "2026-12-21", done: false },
    { title: "Test the contact form", course: "JavaScript", date: "2026-12-22", done: false },
    { title: "Draw a site map", course: "Web Design", date: "2026-12-23", done: true },
    { title: "Prepare project slides", course: "Communication", date: "2026-12-24", done: false }
];

const search = document.querySelector("#search");
const filter = document.querySelector("#filter");
const sort = document.querySelector("#sort");
const rows = document.querySelector("#rows");
const popup = document.querySelector("#popup");
const titleInput = document.querySelector("#task");
const course = document.querySelector("#course");
const date = document.querySelector("#date");
const message = document.querySelector("#message");
let editing = null;

try {
    const saved = localStorage.getItem("studyList");
    if (saved) tasks = JSON.parse(saved);
} catch {
    message.textContent = "Could not load saved tasks. Showing examples.";
}

function updateStats() {
    let count = 0;
    for (const task of tasks) {
        if (task.done) count++;
    }
    document.querySelector("#total").textContent = tasks.length;
    document.querySelector("#completed").textContent = count;
    document.querySelector("#pending").textContent = tasks.length - count;
}

function makeButton(label, style, action) {
    const button = document.createElement("button");
    button.textContent = label;
    button.className = style;
    button.onclick = action;
    return button;
}

function displayTasks() {
    updateStats();
    rows.replaceChildren();
    const keyword = search.value.trim().toLowerCase();
    const field = sort.value === "Due date" ? "date" : "title";
    tasks.sort((a, b) => a[field].localeCompare(b[field]));

    for (const task of tasks) {
        const status = task.done ? "Completed" : "Pending";
        const text = task.title + " " + task.course;
        if (!text.toLowerCase().includes(keyword)) continue;
        if (filter.value !== "All statuses" && filter.value !== status) continue;

        const row = rows.insertRow();
        const first = row.insertCell();
        first.textContent = task.title;
        const subtitle = document.createElement("small");
        subtitle.textContent = task.course;
        first.append(subtitle);
        row.insertCell().textContent = task.date;

        const toggle = makeButton(status, status, () => changeStatus(task));
        toggle.title = "Click to change status";
        row.insertCell().append(toggle);
        const actions = row.insertCell();
        actions.append(makeButton("Edit", "light", () => openForm(task)));
        actions.append(makeButton("Delete", "delete", () => deleteTask(task)));
    }
    document.querySelector("#empty").hidden = rows.children.length > 0;
}

function saveChanges(note) {
    try {
        localStorage.setItem("studyList", JSON.stringify(tasks));
        message.textContent = note;
    } catch {
        message.textContent = "Storage unavailable. Changes last only until reload.";
    }
    displayTasks();
}

function openForm(task) {
    editing = task;
    document.querySelector("#heading").textContent = task ? "Edit task" : "Add task";
    titleInput.value = task ? task.title : "";
    course.value = task ? task.course : "";
    date.value = task ? task.date : "";
    popup.showModal();
}

function saveTask(event) {
    event.preventDefault();
    const name = titleInput.value.trim();
    const subject = course.value.trim();
    if (!name || !subject || !date.value) {
        alert("Enter a task, course and due date.");
        return;
    }
    if (editing) {
        editing.title = name;
        editing.course = subject;
        editing.date = date.value;
    } else {
        tasks.push({ title: name, course: subject, date: date.value, done: false });
    }
    popup.close();
    clearFilters();
    saveChanges(editing ? "Task updated." : "Task added.");
}

function changeStatus(task) {
    task.done = !task.done;
    saveChanges("Status updated.");
}

function deleteTask(task) {
    if (confirm("Delete " + task.title + "?")) {
        tasks.splice(tasks.indexOf(task), 1);
        saveChanges("Task deleted.");
    }
}

function clearFilters() {
    search.value = "";
    filter.selectedIndex = 0;
    displayTasks();
}

document.querySelector("#add").onclick = () => openForm(null);
document.querySelector("#cancel").onclick = () => popup.close();
document.querySelector("#form").onsubmit = saveTask;
document.querySelector("#clear").onclick = clearFilters;
search.oninput = displayTasks;
filter.onchange = displayTasks;
sort.onchange = displayTasks;
displayTasks();
