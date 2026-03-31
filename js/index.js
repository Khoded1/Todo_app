const input = document.querySelector('.todo_input'),
	todoListContainer = document.querySelector('.todo_list_container');
const AddToListBtn = document.querySelector('.btn_add_to_list');
const btnRemove = document.querySelectorAll('.delete-btn');
const todoCount = document.querySelector('.todo_count');
const filterBtns = document.querySelectorAll('.filter-btn');
const clearCompletedBtn = document.querySelector('.clear-completed');

let todoItems = [
	// { id: 1, text: 'Complete online JavaScript course', completed: true },
	// { id: 2, text: 'Jog around the park 3x', completed: false },
	// { id: 3, text: '10 minutes meditation', completed: false },
	// { id: 4, text: 'Read for 1 hour', completed: false },
	// { id: 5, text: 'Pick up groceries', completed: false },
	// { id: 6, text: 'Complete Todo App on Frontend Mentor', completed: false },
];
renderTodoList();

input.addEventListener('keydown', function (e) {
	if (e.key === 'Enter' && input.value.trim() !== '') {
		const newTodo = {
			id: Date.now(),
			text: input.value.trim(),
			completed: false,
		};
		todoItems.push(newTodo);
		renderTodoList();
		input.value = '';
	}
});

function renderTodoList() {
	todoListContainer.innerHTML = '';
	todoItems.forEach(todo => {
		const li = document.createElement('li');
		li.innerHTML = `
            <label class="todo-item">
                <input type="checkbox" ${todo.completed ? 'checked' : ''} data-id="${todo.id}" />
                <span class="checkmark ${todo.completed ? 'completed' : ''}"></span>
                <span class="text ${todo.completed ? 'completed' : ''}">${todo.text}</span>
            </label>
            <button class="btn delete-btn" data-id="${todo.id}">
                <img src="images/icon-cross.svg" alt="Delete" />
            </button>
        `;
		addDragAndDrop(li, todo.id);
		todoListContainer.appendChild(li);
	});
	updateTodoCount();
	attachEventListeners();
}
function updateTodoCount() {
	const activeTodos = todoItems.filter(todo => !todo.completed).length;
	todoCount.textContent = activeTodos;
}
function attachEventListeners() {
	const checkboxes = document.querySelectorAll(
		'.todo-item input[type="checkbox"]',
	);
	const deleteButtons = document.querySelectorAll('.delete-btn');
	checkboxes.forEach(checkbox => {
		checkbox.addEventListener('change', function () {
			const id = parseInt(this.getAttribute('data-id'));
			const todo = todoItems.find(todo => todo.id === id);
			if (todo) {
				todo.completed = this.checked;
				renderTodoList();
			}
		});
	});
	deleteButtons.forEach(button => {
		button.addEventListener('click', function () {
			const id = parseInt(this.getAttribute('data-id'));
			todoItems = todoItems.filter(todo => todo.id !== id);
			renderTodoList();
		});
	});
}
filterBtns.forEach(btn => {
	btn.addEventListener('click', function () {
		filterBtns.forEach(b => b.classList.remove('active'));
		this.classList.add('active');
		const filter = this.textContent;
		let filteredTodos = [];
		if (filter === 'All') {
			filteredTodos = todoItems;
		} else if (filter === 'Active') {
			filteredTodos = todoItems.filter(todo => !todo.completed);
		} else if (filter === 'Completed') {
			filteredTodos = todoItems.filter(todo => todo.completed);
		}
		renderFilteredTodoList(filteredTodos);
	});
	function renderFilteredTodoList(filteredTodos) {
		todoListContainer.innerHTML = '';
		filteredTodos.forEach(todo => {
			const li = document.createElement('li');
			li.innerHTML = `
            <label class="todo-item">
                <input type="checkbox" ${todo.completed ? 'checked' : ''} data-id="${todo.id}" />
                <span class="checkmark ${todo.completed ? 'completed' : ''}"></span>
                <span class="text ${todo.completed ? 'completed' : ''}">${todo.text}</span>
            </label>
            <button class="btn delete-btn" data-id="${todo.id}">
                <img src="images/icon-cross.svg" alt="Delete" />
            </button>
        `;
			todoListContainer.appendChild(li);
		});
		attachEventListeners();
	}
	renderTodoList();
});
clearCompletedBtn.addEventListener('click', function () {
	todoItems = todoItems.filter(todo => !todo.completed);
	renderTodoList();
});

function addDragAndDrop(element) {
	element.setAttribute('draggable', 'true');
	element.addEventListener('dragstart', dragStart);
	element.addEventListener('dragover', dragOver);
	element.addEventListener('drop', drop);
}
let draggedItem = null;
function dragStart(e) {
	draggedItem = this;
	e.dataTransfer.effectAllowed = 'move';
}
function dragOver(e) {
	e.preventDefault();
	e.dataTransfer.dropEffect = 'move';
}
function drop(e) {
	e.preventDefault();
	if (draggedItem !== this) {
		const draggedIndex = Array.from(todoListContainer.children).indexOf(
			draggedItem,
		);
		const targetIndex = Array.from(todoListContainer.children).indexOf(this);
		todoItems.splice(targetIndex, 0, todoItems.splice(draggedIndex, 1)[0]);
		renderTodoList();
	}
}
