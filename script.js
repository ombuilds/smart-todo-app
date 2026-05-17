const taskInput = document.getElementById("taskInput");

const addTaskBtn = document.getElementById("addTaskBtn");

const taskList = document.getElementById("taskList");

addTaskBtn.addEventListener("click", function () {

const taskText = taskInput.value;

if (taskText === "") {
alert("Please enter a task");
return;
}

const li = document.createElement("li");

li.innerHTML = ` <span>${taskText}</span>

  <div class="task-buttons">
    <button class="complete-btn">✔</button>
    <button class="delete-btn">✖</button>
  </div>
`;

taskList.appendChild(li);

const deleteBtn = li.querySelector(".delete-btn");

deleteBtn.addEventListener("click", function () {

li.remove();

});




taskInput.value = "";

});


taskInput.addEventListener("keydown", function (event) {

if (event.key === "Enter") {


addTaskBtn.click();


}

});



