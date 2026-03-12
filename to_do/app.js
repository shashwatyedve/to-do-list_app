// Select elements
const input = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");

// Function to add a new task
function addTask() {
    let task = input.value.trim(); // remove extra spaces
    if (task === "") return; // ignore empty tasks

    // Create li element
    let li = document.createElement("li");
    li.textContent = task;

    // Create delete button
    let delBtn = document.createElement("button");
    delBtn.textContent = "Delete";

    // Append delete button to li
    li.appendChild(delBtn);

    // Append li to ul
    taskList.appendChild(li);

    // Clear input
    input.value = "";
}

// Add task on button click
addBtn.addEventListener("click", addTask);

// Event delegation for delete button
taskList.addEventListener("click", function(event) {
    if (event.target.tagName === "BUTTON") {
        let li = event.target.parentElement;
        taskList.removeChild(li);
    }
});

// Optional: Add task on pressing Enter key
input.addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
        addTask();
    }
});