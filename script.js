// Written by Kedolce 09/03/2026.

const clock = document.querySelector("#clock");
const taskInput = document.querySelector("#taskInput");
const addTaskBtn = document.querySelector("#addTaskBtn");
const taskList = document.querySelector("#taskList");
const deleteInput = document.querySelector("#deleteIndex");
const deleteBtn = document.querySelector("#deleteBtn");

let taskListArray = [];

function updateClock() { // Clock content
  const now = new Date();
  let hours = now.getHours();
  let minutes = now.getMinutes();
  let seconds = now.getSeconds();

  if (hours < 10) {
    hours = "0" + hours;
  }
  if (minutes < 10) {
    minutes = "0" + minutes;
  }
  if (seconds < 10) {
    seconds = "0" + seconds;
  }

  const timeString = hours + ":" + minutes + ":" + seconds;

  clock.textContent = timeString;
}
updateClock();
setInterval(updateClock, 1000);



function renderTask() { // Render task
  taskList.innerHTML = "";

  for (let i = 0; i < taskListArray.length; i++) {
    const createLi = document.createElement("li");

    createLi.textContent = taskListArray[i];

    taskList.appendChild(createLi);
  }
}



addTaskBtn.addEventListener("click", function () { // add tasks event
  const inputText = taskInput.value;

  if (inputText.trim() === "") {
    return alert("Task must be added.");
  }

  taskListArray.push(inputText);

  saveTask();
  renderTask();

  taskInput.value = "";
});

deleteBtn.addEventListener("click", function () { // delete task with index input event
  const index = Number(deleteInput.value) - 1;

  if (index < 0 || index >= taskListArray.length) {
    return;
  }

  taskListArray.splice(index, 1);

  saveTask();
  renderTask();

  deleteInput.value = "";
});

function saveTask() { // local storage
  localStorage.setItem("keyForSaveTask", JSON.stringify(taskListArray));
}
function loadTask() {
  const savedData = localStorage.getItem("keyForSaveTask");
  if (savedData) {
    taskListArray = JSON.parse(savedData);
    renderTask();
  }
}
loadTask();