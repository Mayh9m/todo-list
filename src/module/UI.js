// src/module/UI.js
import { format } from 'date-fns';

export default class UI {
    
    static loadHomepage() {
        const content = document.getElementById('content');
        
        const header = document.createElement('header');
        header.classList.add('header');
        
        // Header Content: Logo + Toggle Switch
        header.innerHTML = `
            <div class="logo-container">My Todo App</div>
            <div class="theme-toggle-wrapper">
                <label class="theme-toggle">
                    <input type="checkbox" id="theme-switch">
                    <span class="slider"></span>
                </label>
            </div>
        `;
        
        const container = document.createElement('div');
        container.classList.add('container');
        
        const sidebar = document.createElement('div');
        sidebar.classList.add('sidebar');
        
        const main = document.createElement('div');
        main.classList.add('main');
        
        container.appendChild(sidebar);
        container.appendChild(main);
        content.appendChild(header);
        content.appendChild(container);

        // MODALS (Task, Project, Confirm)
        this.createModals(content);
    }

    // Helper to keep loadHomepage clean
    static createModals(content) {
        // 1. Task Modal
        const taskModal = document.createElement('div');
        taskModal.classList.add('modal');
        taskModal.id = 'task-modal';
        taskModal.innerHTML = `
          <div class="modal-content">
              <h2 style="margin-bottom:20px">Add New Task</h2>
              <form id="todo-form" class="todo-form">
                  <input type="text" id="title" placeholder="Task Title" required>
                  <input type="date" id="dueDate" required>
                  <select id="priority">
                      <option value="Low">Low</option>
                      <option value="Medium">Medium</option>
                      <option value="High">High</option>
                  </select>
                  <button type="submit">Save Task</button>
                  <button type="button" id="task-cancel-btn" class="cancel-btn">Cancel</button>
              </form>
          </div>
        `;
        content.appendChild(taskModal);

        // 2. Project Modal
        const projectModal = document.createElement('div');
        projectModal.classList.add('modal');
        projectModal.id = 'project-modal';
        projectModal.innerHTML = `
          <div class="modal-content">
              <h2 style="margin-bottom:20px">Create New Project</h2>
              <form id="project-form" class="todo-form">
                  <input type="text" id="project-name" placeholder="Project Name" required>
                  <button type="submit">Create Project</button>
                  <button type="button" id="project-cancel-btn" class="cancel-btn">Cancel</button>
              </form>
          </div>
        `;
        content.appendChild(projectModal);

        // 3. Confirm Modal
        const confirmModal = document.createElement('div');
        confirmModal.classList.add('modal');
        confirmModal.id = 'confirm-modal';
        confirmModal.innerHTML = `
          <div class="modal-content" style="max-width: 350px; text-align: center;">
              <h2 style="margin-bottom:10px; color:#ef4444;">Delete Project?</h2>
              <p id="confirm-msg" class="modal-text">Are you sure?</p>
              <div class="modal-actions">
                  <button id="confirm-cancel-btn" class="cancel-btn">Cancel</button>
                  <button id="confirm-yes-btn" class="danger-btn">Delete</button>
              </div>
          </div>
        `;
        content.appendChild(confirmModal);
    }
  
    static loadProjects(projects, onProjectSelect, onDeleteProject, activeProject) {
        const sidebar = document.querySelector('.sidebar');
        sidebar.innerHTML = ''; 

        projects.forEach((project, index) => {
            const projectButton = document.createElement('button');
            projectButton.classList.add('project-button');
            
            const btnText = document.createElement('span');
            btnText.textContent = project.name;
            projectButton.appendChild(btnText);
            
            if (activeProject && project.name === activeProject.name) {
                projectButton.classList.add('active-project');
            }

            projectButton.addEventListener('click', () => onProjectSelect(project));

            if (index > 0) {
                const deleteIcon = document.createElement('span');
                deleteIcon.innerHTML = '&times;';
                deleteIcon.classList.add('project-delete');
                deleteIcon.addEventListener('click', (e) => {
                    e.stopPropagation(); 
                    onDeleteProject(project);
                });
                projectButton.appendChild(deleteIcon);
            }
            sidebar.appendChild(projectButton);
        });

        const addPrjBtn = document.createElement('button');
        addPrjBtn.textContent = "New Project";
        addPrjBtn.classList.add('project-button', 'add-project');
        addPrjBtn.addEventListener('click', () => {
            document.getElementById('project-modal').classList.add('active');
        });
        sidebar.appendChild(addPrjBtn);
    }
  
    static loadTodos(project, onDelete, onToggle) {
        const main = document.querySelector('.main');
        main.innerHTML = ''; 
        
        const title = document.createElement('h2');
        title.textContent = project.name;
        main.appendChild(title);

        const addBtn = document.createElement('button');
        addBtn.textContent = "+ Add Task";
        addBtn.classList.add('add-task-btn');
        addBtn.addEventListener('click', () => {
            document.getElementById('task-modal').classList.add('active');
        });
        main.appendChild(addBtn);

        project.todos.forEach((todo) => {
            const todoCard = document.createElement('div');
            todoCard.classList.add('todo-card');
            
            const todoInfo = document.createElement('div');
            todoInfo.classList.add('todo-info');

            const checkbox = document.createElement('input');
            checkbox.type = 'checkbox';
            checkbox.checked = todo.completed;
            checkbox.addEventListener('change', () => onToggle(todo));

            const priorityDot = document.createElement('span');
            priorityDot.classList.add('priority-dot');
            priorityDot.classList.add(todo.priority); 

            let dateString = todo.dueDate;
            try {
                if (todo.dueDate) dateString = format(new Date(todo.dueDate), 'MMM do');
            } catch (e) {}

            const todoText = document.createElement('span');
            todoText.textContent = `${todo.title} (Due: ${dateString})`;
            todoText.classList.add('todo-text');
            if (todo.completed) todoText.classList.add('completed');
            
            todoInfo.appendChild(checkbox);
            todoInfo.appendChild(priorityDot);
            todoInfo.appendChild(todoText);

            const deleteBtn = document.createElement('button');
            deleteBtn.innerHTML = "&times;";
            deleteBtn.classList.add('delete-btn');
            deleteBtn.addEventListener('click', () => onDelete(todo));

            todoCard.appendChild(todoInfo);
            todoCard.appendChild(deleteBtn);
            
            main.appendChild(todoCard);
        });
    }
}