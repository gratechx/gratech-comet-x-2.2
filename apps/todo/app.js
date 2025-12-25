// CometX Tasks - Todo List Application
// Part of GRATECH COMET Ecosystem

// Constants
const STORAGE_KEY = 'cometx-tasks';
const FILTER_ALL = 'all';
const FILTER_ACTIVE = 'active';
const FILTER_COMPLETED = 'completed';

// State
let tasks = [];
let currentFilter = FILTER_ALL;
let searchQuery = '';
let editingTaskId = null;

// DOM Elements
const taskInput = document.getElementById('taskInput');
const prioritySelect = document.getElementById('prioritySelect');
const addTaskBtn = document.getElementById('addTaskBtn');
const searchInput = document.getElementById('searchInput');
const taskList = document.getElementById('taskList');
const emptyState = document.getElementById('emptyState');
const totalCount = document.getElementById('totalCount');
const activeCount = document.getElementById('activeCount');
const completedCount = document.getElementById('completedCount');
const filterBtns = document.querySelectorAll('.filter-btn');
const clearCompletedBtn = document.getElementById('clearCompletedBtn');
const exportBtn = document.getElementById('exportBtn');
const importBtn = document.getElementById('importBtn');
const importFile = document.getElementById('importFile');
const toast = document.getElementById('toast');

// Initialize App
function init() {
    loadTasks();
    renderTasks();
    updateStats();
    attachEventListeners();
    console.log('CometX Tasks initialized');
}

// Load tasks from Local Storage
function loadTasks() {
    try {
        const stored = localStorage.getItem(STORAGE_KEY);
        if (stored) {
            tasks = JSON.parse(stored);
            // Convert date strings back to Date objects
            tasks = tasks.map(task => ({
                ...task,
                createdAt: new Date(task.createdAt),
                updatedAt: new Date(task.updatedAt)
            }));
        }
    } catch (error) {
        console.error('Error loading tasks:', error);
        showToast('Error loading tasks', 'error');
    }
}

// Save tasks to Local Storage
function saveTasks() {
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
    } catch (error) {
        console.error('Error saving tasks:', error);
        showToast('Error saving tasks. Storage may be full.', 'error');
    }
}

// Generate UUID
function generateUUID() {
    return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function(c) {
        const r = Math.random() * 16 | 0;
        const v = c === 'x' ? r : (r & 0x3 | 0x8);
        return v.toString(16);
    });
}

// Add new task
function addTask() {
    const text = taskInput.value.trim();
    const priority = prioritySelect.value;

    if (!text) {
        showToast('Please enter a task', 'error');
        return;
    }

    const task = {
        id: generateUUID(),
        text: text,
        completed: false,
        priority: priority,
        createdAt: new Date(),
        updatedAt: new Date()
    };

    tasks.unshift(task);
    saveTasks();
    renderTasks();
    updateStats();

    // Reset input
    taskInput.value = '';
    prioritySelect.value = 'medium';
    taskInput.focus();

    showToast('Task added successfully', 'success');
}

// Delete task
function deleteTask(id) {
    tasks = tasks.filter(task => task.id !== id);
    saveTasks();
    renderTasks();
    updateStats();
    showToast('Task deleted', 'success');
}

// Toggle task completion
function toggleTask(id) {
    const task = tasks.find(t => t.id === id);
    if (task) {
        task.completed = !task.completed;
        task.updatedAt = new Date();
        saveTasks();
        renderTasks();
        updateStats();
    }
}

// Edit task
function editTask(id) {
    if (editingTaskId && editingTaskId !== id) {
        cancelEdit(editingTaskId);
    }

    editingTaskId = id;
    const taskElement = document.querySelector(`[data-task-id="${id}"]`);
    if (!taskElement) return;

    const textElement = taskElement.querySelector('.task-text');
    const inputElement = taskElement.querySelector('.task-edit-input');
    const task = tasks.find(t => t.id === id);

    if (task && textElement && inputElement) {
        textElement.classList.add('editing');
        inputElement.classList.add('active');
        inputElement.value = task.text;
        inputElement.focus();
        inputElement.select();
    }
}

// Save edited task
function saveEdit(id) {
    const taskElement = document.querySelector(`[data-task-id="${id}"]`);
    if (!taskElement) return;

    const inputElement = taskElement.querySelector('.task-edit-input');
    const newText = inputElement.value.trim();

    if (!newText) {
        showToast('Task cannot be empty', 'error');
        return;
    }

    const task = tasks.find(t => t.id === id);
    if (task) {
        task.text = newText;
        task.updatedAt = new Date();
        saveTasks();
        editingTaskId = null;
        renderTasks();
        showToast('Task updated', 'success');
    }
}

// Cancel edit
function cancelEdit(id) {
    const taskElement = document.querySelector(`[data-task-id="${id}"]`);
    if (!taskElement) return;

    const textElement = taskElement.querySelector('.task-text');
    const inputElement = taskElement.querySelector('.task-edit-input');

    if (textElement && inputElement) {
        textElement.classList.remove('editing');
        inputElement.classList.remove('active');
    }

    editingTaskId = null;
}

// Filter tasks
function getFilteredTasks() {
    let filtered = tasks;

    // Apply status filter
    if (currentFilter === FILTER_ACTIVE) {
        filtered = filtered.filter(task => !task.completed);
    } else if (currentFilter === FILTER_COMPLETED) {
        filtered = filtered.filter(task => task.completed);
    }

    // Apply search filter
    if (searchQuery) {
        filtered = filtered.filter(task =>
            task.text.toLowerCase().includes(searchQuery.toLowerCase())
        );
    }

    return filtered;
}

// Render tasks
function renderTasks() {
    const filtered = getFilteredTasks();
    taskList.innerHTML = '';

    if (filtered.length === 0) {
        emptyState.classList.remove('hidden');
        return;
    }

    emptyState.classList.add('hidden');

    filtered.forEach(task => {
        const li = createTaskElement(task);
        taskList.appendChild(li);
    });
}

// Create task element
function createTaskElement(task) {
    const li = document.createElement('li');
    li.className = `task-item ${task.completed ? 'completed' : ''}`;
    li.setAttribute('data-task-id', task.id);

    const checkbox = document.createElement('div');
    checkbox.className = `task-checkbox ${task.completed ? 'checked' : ''}`;
    checkbox.setAttribute('role', 'checkbox');
    checkbox.setAttribute('aria-checked', task.completed);
    checkbox.setAttribute('tabindex', '0');
    checkbox.onclick = () => toggleTask(task.id);
    checkbox.onkeypress = (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            toggleTask(task.id);
        }
    };

    const priorityBadge = document.createElement('span');
    priorityBadge.className = `priority-badge priority-${task.priority}`;
    priorityBadge.textContent = task.priority;

    const content = document.createElement('div');
    content.className = 'task-content';

    const text = document.createElement('div');
    text.className = 'task-text';
    text.textContent = task.text;

    const editInput = document.createElement('input');
    editInput.type = 'text';
    editInput.className = 'task-edit-input';
    editInput.value = task.text;
    editInput.onkeypress = (e) => {
        if (e.key === 'Enter') {
            saveEdit(task.id);
        } else if (e.key === 'Escape') {
            cancelEdit(task.id);
        }
    };
    editInput.onblur = () => {
        if (editingTaskId === task.id) {
            saveEdit(task.id);
        }
    };

    const meta = document.createElement('div');
    meta.className = 'task-meta';
    
    const created = document.createElement('span');
    created.textContent = `Created: ${formatDate(task.createdAt)}`;
    
    const updated = document.createElement('span');
    updated.textContent = `Updated: ${formatDate(task.updatedAt)}`;

    meta.appendChild(created);
    meta.appendChild(updated);

    content.appendChild(text);
    content.appendChild(editInput);
    content.appendChild(meta);

    const actions = document.createElement('div');
    actions.className = 'task-actions';

    const editBtn = createActionButton('Edit task', 'M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7m-1.5-8.5L21 3l-3.5 3.5m0 0L7 17v3h3L20.5 9.5z', () => editTask(task.id));
    const deleteBtn = createActionButton('Delete task', 'M3 6h18M8 6V4a2 2 0 012-2h4a2 2 0 012 2v2m3 0v14a2 2 0 01-2 2H7a2 2 0 01-2-2V6h14z', () => deleteTask(task.id), 'delete');

    actions.appendChild(editBtn);
    actions.appendChild(deleteBtn);

    li.appendChild(checkbox);
    li.appendChild(priorityBadge);
    li.appendChild(content);
    li.appendChild(actions);

    return li;
}

// Create action button
function createActionButton(label, pathData, onClick, className = '') {
    const button = document.createElement('button');
    button.className = `task-action-btn ${className}`;
    button.setAttribute('aria-label', label);
    button.onclick = onClick;

    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('viewBox', '0 0 24 24');
    svg.setAttribute('fill', 'none');
    svg.setAttribute('stroke', 'currentColor');
    svg.setAttribute('stroke-width', '2');

    const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    path.setAttribute('d', pathData);

    svg.appendChild(path);
    button.appendChild(svg);

    return button;
}

// Update statistics
function updateStats() {
    const total = tasks.length;
    const active = tasks.filter(t => !t.completed).length;
    const completed = tasks.filter(t => t.completed).length;

    totalCount.textContent = total;
    activeCount.textContent = active;
    completedCount.textContent = completed;
}

// Format date
function formatDate(date) {
    const now = new Date();
    const diff = now - date;
    const seconds = Math.floor(diff / 1000);
    const minutes = Math.floor(seconds / 60);
    const hours = Math.floor(minutes / 60);
    const days = Math.floor(hours / 24);

    if (days > 0) {
        return `${days}d ago`;
    } else if (hours > 0) {
        return `${hours}h ago`;
    } else if (minutes > 0) {
        return `${minutes}m ago`;
    } else {
        return 'just now';
    }
}

// Clear completed tasks
function clearCompleted() {
    const completedTasks = tasks.filter(t => t.completed);
    
    if (completedTasks.length === 0) {
        showToast('No completed tasks to clear', 'error');
        return;
    }

    if (confirm(`Delete ${completedTasks.length} completed task(s)?`)) {
        tasks = tasks.filter(t => !t.completed);
        saveTasks();
        renderTasks();
        updateStats();
        showToast(`${completedTasks.length} task(s) cleared`, 'success');
    }
}

// Export tasks
function exportTasks() {
    if (tasks.length === 0) {
        showToast('No tasks to export', 'error');
        return;
    }

    const data = {
        tasks: tasks,
        exportedAt: new Date().toISOString(),
        version: '1.0'
    };

    const json = JSON.stringify(data, null, 2);
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);

    const a = document.createElement('a');
    a.href = url;
    a.download = `cometx-tasks-${new Date().toISOString().split('T')[0]}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);

    showToast('Tasks exported successfully', 'success');
}

// Import tasks
function importTasks(event) {
    const file = event.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e) => {
        try {
            const data = JSON.parse(e.target.result);
            
            if (!data.tasks || !Array.isArray(data.tasks)) {
                throw new Error('Invalid file format');
            }

            // Validate and process imported tasks
            const importedTasks = data.tasks.map(task => ({
                id: task.id || generateUUID(),
                text: task.text || 'Untitled task',
                completed: Boolean(task.completed),
                priority: ['low', 'medium', 'high'].includes(task.priority) ? task.priority : 'medium',
                createdAt: new Date(task.createdAt || Date.now()),
                updatedAt: new Date(task.updatedAt || Date.now())
            }));

            // Merge or replace
            if (confirm(`Import ${importedTasks.length} task(s)? This will replace existing tasks.`)) {
                tasks = importedTasks;
                saveTasks();
                renderTasks();
                updateStats();
                showToast(`${importedTasks.length} task(s) imported`, 'success');
            }
        } catch (error) {
            console.error('Import error:', error);
            showToast('Error importing tasks. Invalid file format.', 'error');
        }
    };

    reader.readAsText(file);
    event.target.value = ''; // Reset file input
}

// Show toast notification
function showToast(message, type = 'success') {
    toast.textContent = message;
    toast.className = `toast ${type}`;
    
    // Trigger reflow
    toast.offsetHeight;
    
    toast.classList.add('show');

    setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
}

// Set filter
function setFilter(filter) {
    currentFilter = filter;
    
    filterBtns.forEach(btn => {
        if (btn.dataset.filter === filter) {
            btn.classList.add('active');
            btn.setAttribute('aria-selected', 'true');
        } else {
            btn.classList.remove('active');
            btn.setAttribute('aria-selected', 'false');
        }
    });

    renderTasks();
}

// Set search query
function setSearchQuery(query) {
    searchQuery = query;
    renderTasks();
}

// Attach event listeners
function attachEventListeners() {
    // Add task
    addTaskBtn.addEventListener('click', addTask);
    taskInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            addTask();
        }
    });

    // Search
    searchInput.addEventListener('input', (e) => {
        setSearchQuery(e.target.value);
    });

    // Filters
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            setFilter(btn.dataset.filter);
        });
    });

    // Clear completed
    clearCompletedBtn.addEventListener('click', clearCompleted);

    // Export
    exportBtn.addEventListener('click', exportTasks);

    // Import
    importBtn.addEventListener('click', () => {
        importFile.click();
    });
    importFile.addEventListener('change', importTasks);

    // Keyboard shortcuts
    document.addEventListener('keydown', (e) => {
        // Ctrl+E or Cmd+E - Export
        if ((e.ctrlKey || e.metaKey) && e.key === 'e') {
            e.preventDefault();
            exportTasks();
        }
        
        // Ctrl+I or Cmd+I - Import
        if ((e.ctrlKey || e.metaKey) && e.key === 'i') {
            e.preventDefault();
            importFile.click();
        }
        
        // Escape - Cancel edit
        if (e.key === 'Escape' && editingTaskId) {
            cancelEdit(editingTaskId);
        }
    });
}

// Initialize on DOM loaded
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}

// Export for testing
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        addTask,
        deleteTask,
        toggleTask,
        editTask,
        saveEdit,
        cancelEdit,
        getFilteredTasks,
        exportTasks,
        clearCompleted
    };
}
