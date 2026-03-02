const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");
const pending = document.getElementById("pending");
const clearAll = document.getElementById("clearAll");

let tasks = [];

function updatePending(){
    pending.innerText = `You have ${tasks.length} pending tasks`;
}

// Add Task
addBtn.onclick = function(){
    let taskText = taskInput.value.trim();
    if(taskText === "") return;

    tasks.push(taskText);
    taskInput.value = "";
    showTasks();
};

// Show Tasks
function showTasks(){
    taskList.innerHTML = "";

    tasks.forEach((task,index)=>{
        let li = document.createElement("li");

        li.innerHTML = `
            ${task}
            <button class="delete" onclick="deleteTask(${index})">🗑</button>
        `;

        taskList.appendChild(li);
    });

    updatePending();
}

// Delete Task
function deleteTask(index){
    tasks.splice(index,1);
    showTasks();
}

// Clear All
clearAll.onclick = function(){
    tasks = [];
    showTasks();
};