// src/index.js
import UI from './module/UI';
import Project from './module/Project';
import Todo from './module/Todo';
import Storage from './module/Storage'; 
import './style.css'; 

document.addEventListener('DOMContentLoaded', () => {
    
    let projects = Storage.getLocal(); 
    
    if (projects === null) {
        const defaultProject = new Project('General');
        projects = [defaultProject];
    }

    let currentProject = projects[0];
    let projectToDelete = null;

    // --- THEME LOGIC ---
    function initTheme() {
        const themeSwitch = document.getElementById('theme-switch');
        
        // 1. Check Storage
        const savedTheme = localStorage.getItem('theme');
        if (savedTheme === 'dark') {
            document.body.classList.add('dark-mode');
            themeSwitch.checked = true;
        }

        // 2. Listen for changes
        themeSwitch.addEventListener('change', () => {
            if (themeSwitch.checked) {
                document.body.classList.add('dark-mode');
                localStorage.setItem('theme', 'dark');
            } else {
                document.body.classList.remove('dark-mode');
                localStorage.setItem('theme', 'light');
            }
        });
    }

    // --- APP LOGIC ---

    function saveAndRender() {
        Storage.saveLocal(projects); 
        UI.loadProjects(projects, handleProjectSelection, handleDeleteProjectRequest, currentProject);
        UI.loadTodos(currentProject, handleDeleteTodo, handleToggleTodo);
    }

    function handleProjectSelection(project) {
        currentProject = project;
        saveAndRender();
    }

    function handleDeleteProjectRequest(project) {
        projectToDelete = project;
        const msg = document.getElementById('confirm-msg');
        msg.textContent = `Are you sure you want to delete "${project.name}"?`;
        document.getElementById('confirm-modal').classList.add('active');
    }

    function confirmDeleteProject() {
        if (projectToDelete) {
            projects = projects.filter(p => p !== projectToDelete);
            if (currentProject === projectToDelete) {
                currentProject = projects[0];
            }
            projectToDelete = null;
            saveAndRender();
            document.getElementById('confirm-modal').classList.remove('active');
        }
    }

    function handleDeleteTodo(todo) {
        currentProject.deleteTodo(todo.title);
        saveAndRender(); 
    }

    function handleToggleTodo(todo) {
        todo.toggleCompleted();
        saveAndRender(); 
    }

    // --- INIT ---
    UI.loadHomepage();
    initTheme(); // <--- Initialize the Dark Mode logic
    saveAndRender(); 

    // --- EVENT LISTENERS ---

    // Task Form
    const taskCancelBtn = document.getElementById('task-cancel-btn');
    if (taskCancelBtn) taskCancelBtn.addEventListener('click', () => document.getElementById('task-modal').classList.remove('active'));
    
    const taskForm = document.getElementById('todo-form');
    if (taskForm) {
        taskForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const title = document.getElementById('title').value;
            const dueDate = document.getElementById('dueDate').value;
            const priority = document.getElementById('priority').value;
            const newTodo = new Todo(title, 'desc', dueDate, priority);
            currentProject.addTodo(newTodo);
            saveAndRender(); 
            document.getElementById('task-modal').classList.remove('active');
            taskForm.reset();
        });
    }

    // Project Form
    const projectCancelBtn = document.getElementById('project-cancel-btn');
    if (projectCancelBtn) projectCancelBtn.addEventListener('click', () => document.getElementById('project-modal').classList.remove('active'));

    const projectForm = document.getElementById('project-form');
    if (projectForm) {
        projectForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const projectName = document.getElementById('project-name').value;
            if (projectName) {
                const newProject = new Project(projectName);
                projects.push(newProject);
                handleProjectSelection(newProject);
                document.getElementById('project-modal').classList.remove('active');
                projectForm.reset();
            }
        });
    }

    // Confirm Modal
    const confirmYesBtn = document.getElementById('confirm-yes-btn');
    const confirmCancelBtn = document.getElementById('confirm-cancel-btn');
    if (confirmYesBtn) confirmYesBtn.addEventListener('click', confirmDeleteProject);
    if (confirmCancelBtn) confirmCancelBtn.addEventListener('click', () => document.getElementById('confirm-modal').classList.remove('active'));
});