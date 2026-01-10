

const addTask = document.querySelector(".addTask");
const displayTask = document.querySelector("#display");
const input = document.querySelector("#inputTask");


input.addEventListener("keyup", (e)=>{
    if(e.key === "Enter"){
        add();
    }
})
addTask.addEventListener("click", add);
function add() {
    const inputTask = document.querySelector("#inputTask").value;
    // console.log(inputTask);
    if (inputTask === "") {
        return console.log("Enter the task.")
    }
    const divblock = document.createElement("div");
    const para = document.createElement("p");
    const deleteTask = document.createElement("button");
    const updateTask = document.createElement("button");
    const finishTask = document.createElement("button");

    divblock.className = "displayTask"
    displayTask.append(divblock);
    // Add Task
    para.textContent = inputTask;
    para.className = "tasks"
    divblock.append(para);
    // Delete task
    {
        deleteTask.textContent = "Delete";
        deleteTask.className = "deleteTask";
        divblock.append(deleteTask);
        deleteTask.onclick = ()=> divblock.remove();
    }
    // Edit task
    {
        updateTask.textContent = "Edit";
        divblock.append(updateTask);
        updateTask.onclick = ()=> {
            const newTask = prompt("Edit Task :",para.textContent);
            para.textContent = newTask;
        }
    }
    // Finish task
    {
        finishTask.textContent = "Finish";
        divblock.append(finishTask);
        finishTask.onclick = ()=>{
            para.style.textDecoration = "line-through";
        };
    }


    input.value = "";
}

