const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

const saveTasks = () => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

const renderTasks = () => {
    taskList.innerHTML = "";

    tasks.forEach((task, index) => {
        const li = document.createElement("li");

        li.innerHTML = `
        ${task}
        <div>
            <button class="edit" onclick="editTask(${index})">Edit</button>
            <button class="delete" onclick="deleteTask(${index})">Delete</button>
        </div>
        `;

        taskList.appendChild(li);
    });
}

addBtn.addEventListener("click", () => {
    const taskText = taskInput.value.trim();

    if(taskText === "") return;

    tasks.push(taskText);

    saveTasks();
    renderTasks();

    taskInput.value = "";
});

const deleteTask = (index) => {
    tasks.splice(index,1);
    saveTasks();
    renderTasks();
}

const editTask = (index) => {
    const newTask = prompt("Edit Task", tasks[index]);

    if(newTask !== null){
        tasks[index] = newTask;
        saveTasks();
        renderTasks();
    }
}

renderTasks();