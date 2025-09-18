const submit = document.querySelector("#submit");
const inputBox = document.querySelector("#input_box");
const todoContainer = document.querySelector("#todo_container");
const doneContainer = document.querySelector("#done_container");

function createTodo(textValue, done = false, id = self.crypto.randomUUID()) {
  const li = document.createElement("li");
  li.dataset.id = id;

  const checkbox = document.createElement("input");
  checkbox.type = "checkbox";
  checkbox.checked = done;

  const text = document.createElement("p");
  text.textContent = textValue;

  const span = document.createElement("span");
  span.innerHTML = "\u00d7";

  li.appendChild(checkbox);
  li.appendChild(text);
  li.appendChild(span);

  if (done) {
    li.classList.add("checked");
    doneContainer.appendChild(li);
  } else {
    todoContainer.appendChild(li);
  }

  checkbox.addEventListener("change", function () {
    if (checkbox.checked) {
      li.classList.add("checked");
      todoContainer.removeChild(li);
      doneContainer.appendChild(li);
    } else {
      li.classList.remove("checked");
      doneContainer.removeChild(li);
      todoContainer.appendChild(li);
    }
    saveTodos();
  });

  span.addEventListener("click", function () {
    li.remove();
    saveTodos();
  });

  saveTodos();
}

submit.addEventListener("click", () => {
  if (inputBox.value === "") {
    alert("You must type something");
  } else {
    createTodo(inputBox.value, false);
    inputBox.value = "";
  }
});

function saveTodos() {
  const todos = [];

  todoContainer.querySelectorAll("li").forEach((li) => {
    todos.push({
      text: li.querySelector("p").textContent,
      done: false,
      id: li.dataset.id || self.crypto.randomUUID(),
    });
  });

  doneContainer.querySelectorAll("li").forEach((li) => {
    todos.push({
      text: li.querySelector("p").textContent,
      done: true,
      id: li.dataset.id || self.crypto.randomUUID(),
    });
  });
  console.log(todos);
  localStorage.setItem("todos", JSON.stringify(todos));
}

window.addEventListener("DOMContentLoaded", loadTodos);

function loadTodos() {
  const todos = JSON.parse(localStorage.getItem("todos")) || [];
  todos.forEach((todo) => {
    createTodo(todo.text, todo.done, todo.id);
  });
}
