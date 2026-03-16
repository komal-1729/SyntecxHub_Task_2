let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let filter = "all";

function save(){
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function render(){
    let list = document.getElementById("taskList");
    list.innerHTML="";
    tasks
    .filter(task=>{
        if(filter==="completed") return task.completed;
        if(filter==="pending") return !task.completed;
        return true;
    })
    .forEach((task,index)=>{
        let li=document.createElement("li");
        li.innerHTML=`
        <span class="${task.completed?'completed':''}" onclick="toggle(${index})">
        ${task.text}
        </span>
        <div class="actions">
        <span onclick="editTask(${index})";>✏️</span>
        <span onclick="toggle(${index})">✅</span>
        <span onclick="deleteTask(${index})">🗑️</span>
        </div>
        `;
        list.appendChild(li);
    });
}

function addTask(){
    let input=document.getElementById("taskInput");
    let text=input.value.trim();
    if(text==="") return;
    tasks.push({
        text:text,
        completed:false
    });
    input.value="";
        save();
        render();
}

function toggle(i){
    tasks[i].completed=!tasks[i].completed;
    save();
    render();
}

function deleteTask(i){
    tasks.splice(i,1);
    save();
    render();
}

function editTask(i){
    let newText=prompt("Edit task",tasks[i].text);
    if(newText!==null){
        tasks[i].text=newText;
        save();
        render();
    }
}

function filterTasks(type){
    filter=type;
    render();
}

/* Dark mode */
let toggleBtn=document.getElementById("themeToggle");
    toggleBtn.onclick=()=>{
    document.body.classList.toggle("dark");
}

/* Start */
render();