// src/module/Storage.js
import Project from './Project';
import Todo from './Todo';

export default class Storage {
    
    // 1. SAVE: Turns the array into a string
    static saveLocal(data) {
        localStorage.setItem('todoList', JSON.stringify(data));
    }

    // 2. LOAD: Turns the string back into REAL OBJECTS
    static getLocal() {
        const data = JSON.parse(localStorage.getItem('todoList'));
        
        // If no data exists (first time user), return null
        if (!data) return null;

        // REHYDRATION LOGIC:
        // Loop through the raw data and recreate the Objects
        return data.map(projectData => {
            const project = new Project(projectData.name);
            
            project.todos = projectData.todos.map(todoData => {
                const todo = new Todo(
                    todoData.title, 
                    todoData.description, 
                    todoData.dueDate, 
                    todoData.priority
                );
                todo.completed = todoData.completed; // Restore checked status
                return todo;
            });

            return project;
        });
    }
}