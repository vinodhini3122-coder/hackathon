let tasks=[];

function showPage(page){

document.getElementById("home").style.display="none";
document.getElementById("activities").style.display="none";
document.getElementById("progress").style.display="none";

document.getElementById(page).style.display="block";

updateProgress();
}


function addTask(){

let input=document.getElementById("taskInput");

if(input.value==="") return;

tasks.push({
name:input.value,
completed:false
});

input.value="";

displayTasks();
updateProgress();
}


function displayTasks(){

let list=document.getElementById("taskList");

list.innerHTML="";

tasks.forEach((task,index)=>{

let li=document.createElement("li");

li.innerHTML =
task.name +
" <button onclick='completeTask("+index+")'>✔</button>" +
" <button onclick='deleteTask("+index+")'>❌</button>";

list.appendChild(li);

});

}


function completeTask(index){

tasks[index].completed=true;

updateProgress();

}


function deleteTask(index){

tasks.splice(index,1);

displayTasks();
updateProgress();

}


function updateProgress(){

let completed = tasks.filter(t=>t.completed).length;

let total = tasks.length;

document.getElementById("progressText").innerHTML =
completed+" out of "+total+" completed";

let percent = total==0 ? 0 : (completed/total)*100;

document.getElementById("bar").style.width = percent+"%";

}