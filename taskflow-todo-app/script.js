// Load tasks from localStorage on page load
let tasks = JSON.parse(localStorage.getItem('tasks')) || [];

// Initialize the app
document.addEventListener('DOMContentLoaded', function() {
    renderTasks();
    updateStats();
    
    // Allow Enter key to add task
    document.getElementById('taskInput').addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            addTask();
        }
    });
});

// Add a new task
function addTask() {
    const input = document.getElementById('taskInput');
    const taskText = input.value.trim();

    if (taskText === '') {
        // Shake animation for empty input
        input.style.animation = 'shake 0.5s';
        setTimeout(() => {
            input.style.animation = '';
        }, 500);
        return;
    }

    // Create task object
    const task = {
        id: Date.now(),
        text: taskText,
        completed: false,
        createdAt: new Date().toISOString()
    };

    tasks.push(task);
    saveTasks();
    renderTasks();
    updateStats();

    // Clear input and focus
    input.value = '';
    input.focus();
}

// Render all tasks
function renderTasks() {
    const taskList = document.getElementById('taskList');
    const emptyState = document.getElementById('emptyState');
    const clearBtn = document.getElementById('clearBtn');

    // Clear current list
    taskList.innerHTML = '';

    if (tasks.length === 0) {
        emptyState.classList.add('show');
        clearBtn.classList.remove('show');
        return;
    }

    emptyState.classList.remove('show');

    // Check if there are any completed tasks
    const hasCompleted = tasks.some(task => task.completed);
    if (hasCompleted) {
        clearBtn.classList.add('show');
    } else {
        clearBtn.classList.remove('show');
    }

    // Render each task
    tasks.forEach((task, index) => {
        const li = document.createElement('li');
        li.className = 'task-item';
        if (task.completed) {
            li.classList.add('completed');
        }

        // Add staggered animation delay
        li.style.animationDelay = `${index * 0.05}s`;

        // Create task text span
        const taskTextSpan = document.createElement('span');
        taskTextSpan.className = 'task-text';
        taskTextSpan.textContent = task.text;

        // Create delete button
        const deleteBtn = document.createElement('button');
        deleteBtn.className = 'delete-btn';
        deleteBtn.innerHTML = '×';
        deleteBtn.onclick = function(e) {
            e.stopPropagation();
            deleteTask(task.id);
        };

        // Toggle completion on click
        li.onclick = function() {
            toggleTask(task.id);
        };

        li.appendChild(taskTextSpan);
        li.appendChild(deleteBtn);
        taskList.appendChild(li);
    });
}

// Toggle task completion
function toggleTask(id) {
    const task = tasks.find(t => t.id === id);
    if (task) {
        task.completed = !task.completed;
        saveTasks();
        renderTasks();
        updateStats();
    }
}

// Delete a task
function deleteTask(id) {
    // Add fade out animation before removing
    const taskElements = document.querySelectorAll('.task-item');
    const taskElement = Array.from(taskElements).find(el => {
        return tasks.find(t => t.id === id);
    });

    if (taskElement) {
        taskElement.style.animation = 'taskSlideOut 0.3s ease-out';
        setTimeout(() => {
            tasks = tasks.filter(t => t.id !== id);
            saveTasks();
            renderTasks();
            updateStats();
        }, 300);
    }
}

// Clear all completed tasks
function clearCompleted() {
    if (!tasks.some(task => task.completed)) {
        return;
    }

    if (confirm('Are you sure you want to clear all completed tasks?')) {
        tasks = tasks.filter(task => !task.completed);
        saveTasks();
        renderTasks();
        updateStats();
    }
}

// Update statistics
function updateStats() {
    const total = tasks.length;
    const completed = tasks.filter(t => t.completed).length;
    const pending = total - completed;

    document.getElementById('totalTasks').textContent = total;
    document.getElementById('completedTasks').textContent = completed;
    document.getElementById('pendingTasks').textContent = pending;
}

// Save tasks to localStorage
function saveTasks() {
    localStorage.setItem('tasks', JSON.stringify(tasks));
}

// Add shake animation CSS
const style = document.createElement('style');
style.textContent = `
    @keyframes shake {
        0%, 100% { transform: translateX(0); }
        10%, 30%, 50%, 70%, 90% { transform: translateX(-5px); }
        20%, 40%, 60%, 80% { transform: translateX(5px); }
    }

    @keyframes taskSlideOut {
        to {
            opacity: 0;
            transform: translateX(-100%);
        }
    }
`;
document.head.appendChild(style);
