const taskInput = document.getElementById("taskInput")
const addBtn = document.getElementById("addBtn")
const taskList = document.getElementById("taskList")
const remainingCount = document.getElementById("remainingCount")
const errorMsg = document.getElementById("errorMsg")
const clearBtn = document.getElementById("clearBtn")

let tasks = [];

addBtn.addEventListener("click", addTask);
clearBtn.addEventListener("click",clearAllTasks)
function addTask(){
    errorMsg.textContent = "";
    const text = taskInput.value.trim();

    if (text === ""){
        errorMsg.textContent = "please type a task first";
        return;
    }
    const task = {
        text: text,
        done: false
    };

    tasks.push(task);
    taskInput.value = "";
    renderTasks();
}

function renderTasks(){
    taskList.innerHTML = "";
    let remaining = 0;

    tasks.forEach(function(task, index) {
        const li = document.createElement("li");

        const span = document.createElement("span");
        span.textContent = task.text;
        if (task.done){
            span.style.textDecoration = "line-through";
            span.style.color = "gray";
        } else {
            remaining++;
        }
        const doneBtn = document.createElement("button");
        doneBtn.textContent = "Done";
        doneBtn.addEventListener("click", function(){
            tasks[index].done = !tasks[index].done;
            renderTasks();
        });

        const deleteBtn = document.createElement("button");
        deleteBtn.textContent = "Delete";
        deleteBtn.addEventListener("click", function(){
            tasks.splice(index, 1);
            renderTasks();
        });

        li.appendChild(span);
        li.appendChild(doneBtn);
        li.appendChild(deleteBtn);
        taskList.appendChild(li);
    });

    remainingCount.textContent = remaining;
}
function clearAllTasks(){
    tasks=[];
    renderTasks();
}
