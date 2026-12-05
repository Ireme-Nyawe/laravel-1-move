// 1. Store tasks in an array
let tasks = [];
// 2. Select HTML elements
const taskInput = document.getElementById("taskInput");
const addButton = document.getElementById("addButton");
const taskList = document.getElementById("taskList");
addButton.addEventListener("click", addTask);
taskInput.addEventListener("keydown", function (event) {
    if (event.key === "Enter") {
        addTask();
    }
});

// 3. Add a task
function addTask() {
    const taskName = taskInput.value.trim();
   if (taskName === "") {
        alert("Please enter a task.");
        return;
    }
    tasks.push(taskName);
    taskInput.value = "";
    displayTasks();
}

// 4. Display all tasks
function displayTasks() {
    taskList.innerHTML = "";
    for (let i = 0; i < tasks.length; i++) {
        const li = document.createElement("li");
        const taskText = document.createElement("span");
        const removeButton = document.createElement("button");
       taskText.textContent = tasks[i];
        removeButton.type = "button";
        removeButton.textContent = "Remove";
        removeButton.className = "remove-button";
removeButton.addEventListener("click", function () {
            const confirmed = confirm("Delete this task?");
            if (confirmed) {
                tasks.splice(i, 1);
                displayTasks();
            }
        });
li.appendChild(taskText);
        li.appendChild(removeButton);
        taskList.appendChild(li);
    }
}


