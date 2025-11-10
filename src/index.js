import './styles.css';

import {Todo, TodoList} from './classes/index.js'; //Todo: No es necesario por el /index.js porque cuando esta en el directorio class busca por defecto el archivo index.js

import {crearTodoHtml} from './js/componentes.js';


export const todoList = new TodoList();

todoList.todos.forEach(todo => crearTodoHtml(todo));
