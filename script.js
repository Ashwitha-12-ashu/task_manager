function addTask() {
    let task = document.getElementById("task");
    let list = document.getElementById("taskList");

    if (task.value.trim() === "") return;

    let li = document.createElement("li");
    li.textContent = task.value;

    li.onclick = function () {
        li.remove();
    };

    list.appendChild(li);
    task.value = "";
}