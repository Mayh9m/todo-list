export default class Project {
    constructor(name) {
        this.name = name;
        this.todos = [];
    }
    
    setName(newName){
        this.name = newName;
    }
    
    addTodo(todo){
        this.todos.push(todo);
    }
    
    getTodos(){
        return this.todos;
    } 
    
    
    deleteTodo(todoTitle){
        this.todos = this.todos.filter(todo => todo.title !== todoTitle);
    }
}