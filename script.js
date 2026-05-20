function updateClock(){
    const now=new Date();
    const time=now.toLocaleTimeString();
    const date=now.toDateString();

    document.getElementById("clock").innerText=time;
    document.getElementById("date").innerText=date;
}

setInterval(updateClock,1000);
updateClock();

const quotes=[
  "Success starts with discipline.",
  "Small progress is still progress.",
  "Dream big and work hard.",
  "Consistency beats motivation.",
  "Your future depends on today."
];

function newQuote(){
    const random=Math.floor(Math.random()*quotes.length);
    document.getElementById("quote").innerText=quotes[random];
}
newQuote();

const todoInput=document.getElementById("todoInput");
const todoList=document.getElementById("todoList");

window.onload=function(){
    displayTodos();
};
function addTodo() {
  if (todoInput.value.trim() === "") {
    return;
  }

  let todos = JSON.parse(localStorage.getItem("todos")) || [];

  todos.push(todoInput.value);

  localStorage.setItem("todos", JSON.stringify(todos));

  todoInput.value = "";

  displayTodos();
}

function displayTodos() {
  let todos = JSON.parse(localStorage.getItem("todos")) || [];

  todoList.innerHTML = "";

  todos.forEach((todo, index) => {
    const li = document.createElement("li");
li.innerHTML = `
      ${todo}
      <button class="delete-btn" onclick="deleteTodo(${index})">X</button>
    `;

    todoList.appendChild(li);
  });
}

function deleteTodo(index) {
  let todos = JSON.parse(localStorage.getItem("todos")) || [];

  todos.splice(index, 1);

  localStorage.setItem("todos", JSON.stringify(todos));

  displayTodos();
}

// CALCULATOR
function appendValue(value) {
  document.getElementById("calcDisplay").value += value;
}

function clearDisplay() {
  document.getElementById("calcDisplay").value = "";
}

function calculate() {
  const display = document.getElementById("calcDisplay");

  try {
    display.value = eval(display.value);
  } catch {
    display.value = "Error";
  }
}