const todoForm = document.querySelector("#todo-form");
const todoInput = document.querySelector("#todo-input");
const todoList = document.querySelector("#todo-list");
const formBtn = document.querySelector("#form-btn");
const taskCount = document.querySelector("#task-count");
const completeCount = document.querySelector("#complete-count");

let todos = JSON.parse(localStorage.getItem("todos")) || [];

let editTodoId = null;

todoForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const todoValue = todoInput.value;


    if (editTodoId) {
        todos = todos.map((todo) => {
            if (todo.id === Number(editTodoId)) {
                return {
                    ...todo,
                    text: todoValue
                }
            }
            return todo
        })
        editTodoId = null;
        formBtn.textContent = "Add";
        localStorage.setItem("todos", JSON.stringify(todos))
    } else {
        let newTodo = {
            id: Date.now(),
            text: todoValue,
            isCompleted: false
        }
        todos.push(newTodo);
        localStorage.setItem("todos", JSON.stringify(todos))
    }
    todoInput.value = "";
    renderTodo();
})

function renderTodo() {
    todoList.innerHTML = "";
    todos.forEach((todo) => {
        const li = document.createElement("li");

        li.className = "flex gap-2 p-4 border border-slate-300 rounded-xl";

        li.dataset.id = todo.id;

        li.innerHTML = `<input data-action="toggle" type ="checkbox" ${todo.isCompleted ? "checked" : ""} >
                    <p class ="flex-1 ${todo.isCompleted ? "line-through text-red-300" : ""}">${todo.text}</p>
                    <div class="flex gap-2">
                        <button data-action="edit">Edit</button>
                        <button data-action="delete">Delete</button>
                    </div>`

        todoList.append(li)
    })
    taskCount.textContent = `TASK (${todos.length})`;
    completeCount.textContent = `COMPLETE:${todos.filter((todo) => todo.isCompleted).length}`
}


renderTodo()

todoList.addEventListener("click", (e) => {
    // e.stopPropagation();
    const li = e.target.closest("li");
    const id = Number(li.dataset.id);

    let action = e.target.dataset.action;

    if (action === "delete") {
        todos = todos.filter((todo) => todo.id !== Number(id));
        localStorage.setItem("todos", JSON.stringify(todos))
        renderTodo();
    }

    if (action === "edit") {
        editTodoId = Number(id);
        let currentTodo = todos.find((todo) => todo.id === Number(id));

        todoInput.value = currentTodo.text;

        formBtn.textContent = "Update";
    }

})

todoList.addEventListener("change", (e) => {
    if (e.target.type === "checkbox" && e.target.dataset.action === "toggle") {
        const li = e.target.closest("li");
        if (!li) return;

        const id = Number(li.dataset.id);

        todos = todos.map((todo) => {
            if (todo.id === id) {
                return { ...todo, isCompleted: e.target.checked };
            }
            return todo;
        });
        localStorage.setItem("todos", JSON.stringify(todos))
        renderTodo();
    }
})