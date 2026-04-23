function addTask() {
  let input = document.getElementById("taskInput");
  let task = input.value;

  if (task === "") return;

  let li = document.createElement("li");

  let span = document.createElement("span");
  span.innerText = task;

  span.onclick = function () {
    span.classList.toggle("completed");
  };

  let div = document.createElement("div");
  div.className = "icons";

  // Edit button
  let editBtn = document.createElement("button");
  editBtn.innerText = "✏️";
  editBtn.onclick = function () {
    let newTask = prompt("Edit task:", span.innerText);
    if (newTask) span.innerText = newTask;
  };

  // Delete button
  let delBtn = document.createElement("button");
  delBtn.innerText = "🗑️";
  delBtn.onclick = function () {
    li.remove();
  };

  div.appendChild(editBtn);
  div.appendChild(delBtn);

  li.appendChild(span);
  li.appendChild(div);

  document.getElementById("taskList").appendChild(li);

  document.getElementById("msg").innerText = "To-do item Created Successfully.";

  input.value = "";
}