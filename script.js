const inputField = document.getElementById('input-field');
const buttonElement = document.getElementById('add-button');
const taskList = document.getElementById('task-list');

const todos = JSON.parse(localStorage.getItem('todos')) || [];

function saveToStorage() {
    localStorage.setItem('todos', JSON.stringify(todos));
}

function renderTodoList() {
    let todoListHTML = '';

    todos.forEach((todo, index) => {
        todoListHTML += `
        <div class='task-list'>
            <input type="checkbox">
            <label for="task">${todo}</label>
            <svg class = 'delete-button' xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-trash preview-icon"><path d="M10 11v6"/><path d="M14 11v6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"/><path d="M3 6h18"/><path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>
        </div>
    `;
    });

    taskList.innerHTML = todoListHTML;

    
    document.querySelectorAll('.delete-button').forEach((deleteButton) => {
        deleteButton.addEventListener('click', () => {
        const index = deleteButton.dataset.index;
        todos.splice(index, 1);
        renderTodoList();
        });
    });
}

function addTodo() {
    const todo = inputField.value.trim();

    if(!todo) return;
    todos.push(todo);
    inputField.value = '';
    saveToStorage(); 
    renderTodoList();
}

buttonElement.addEventListener('click', addTodo); 

inputField.addEventListener('keydown', (event) => {
    if(event.key === 'Enter') {
        addTodo();
    }
}); 

renderTodoList();