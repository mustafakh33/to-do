const app = document.getElementById('app');
const menuToggle = document.getElementById('menuToggle');
const themeToggle = document.getElementById('themeToggle');
const themeIcon = document.getElementById('themeIcon');

const taskInput = document.getElementById('taskInput');
const addBtn = document.getElementById('addBtn');
const taskList = document.getElementById('taskList');
const emptyState = document.getElementById('emptyState');
const filterBar = document.getElementById('filterBar');
const itemsLeft = document.getElementById('itemsLeft');
const filterBtns = document.querySelectorAll('.filter-btn');

// Toggle sidebar open/close
menuToggle.addEventListener('click', () => {
    app.classList.toggle('collapsed');
});

// Switch between light and dark mode
themeToggle.addEventListener('click', () => {
    document.body.classList.toggle('light-mode');
    themeIcon.className = document.body.classList.contains('light-mode') ? 'fas fa-moon' : 'fas fa-sun';
});

//  Load saved tasks from Local Storage
let tasks = JSON.parse(localStorage.getItem('myTasks')) || [];
let currentFilter = 'all';





addBtn.addEventListener('click', addTask);
taskInput.addEventListener('keypress', (e) => e.key === 'Enter' && addTask());

// Add new task to the list
function addTask() {
    const text = taskInput.value.trim();
    if (!text) return;

    const task = { id: Date.now(), text, completed: false };
    tasks.push(task);
    saveAndRender();
    taskInput.value = '';
}

// Toggle task completed state
const toggleTask = (id) => {
    tasks = tasks.map(t => t.id === id ? { ...t, completed: !t.completed } : t);
    saveAndRender();
};

// Delete task from the list
const deleteTask = (id) => {
    tasks = tasks.filter(t => t.id !== id);
    saveAndRender();
};

// Save tasks and re-render UI
function saveAndRender() {
    localStorage.setItem('myTasks', JSON.stringify(tasks));
    renderTasks();
}

// Handle filter buttons
filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        currentFilter = btn.getAttribute('data-filter');
        renderTasks();
    });
});

// Render tasks on the screen
function renderTasks() {
    const activeCount = tasks.filter(t => !t.completed).length;
    itemsLeft.innerText = activeCount;

    if (tasks.length === 0) {
        emptyState.style.display = 'flex';
        filterBar.style.display = 'none';
        taskList.innerHTML = '';
        return;
    }

    emptyState.style.display = 'none';
    filterBar.style.display = 'flex';

    let filtered = tasks;
    if (currentFilter === 'active') filtered = tasks.filter(t => !t.completed);
    if (currentFilter === 'completed') filtered = tasks.filter(t => t.completed);

    taskList.innerHTML = filtered.map(t => `
        <div class="task-item">
            <div class="task-checkbox ${t.completed ? 'checked' : ''}" onclick="toggleTask(${t.id})">
                ${t.completed ? '<i class="fas fa-check"></i>' : ''}
            </div>
            <span class="task-text ${t.completed ? 'completed' : ''}">${t.text}</span>
            <button class="task-delete" onclick="deleteTask(${t.id})">
                <i class="fas fa-trash"></i>
            </button>
        </div>
    `).join('');
}

renderTasks();