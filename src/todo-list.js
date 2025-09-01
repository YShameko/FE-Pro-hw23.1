"use strict";

const $tasksList = $('.js--todos-wrapper');
const $addTaskForm = $('.form');
const $addTaskInput = $('.form__input');
const $addTaskErrorMsg = $('.form-error-msg');
const STORAGE_KEY = 'todoList';
let currentTodoList = [];

function createTodoItemElement(taskText, isChecked = false) {
    const $newRecord = $('<li class="todo-item"></li>');
    if (isChecked) {
        $newRecord.addClass('todo-item--checked');
    }

    const $newCheckbox = $('<input type="checkbox">');
    $newCheckbox.prop('checked', isChecked);
    $newRecord.append($newCheckbox);

    const $newTaskDescription = $('<span class="todo-item__description"></span>');
    $newTaskDescription.text(taskText);
    $newRecord.append($newTaskDescription);

    const $newButton = $('<button class="todo-item__delete">Видалити</button>');
    $newRecord.append($newButton);

    return $newRecord; 
}

function saveTodoList() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(currentTodoList));
}

function readTodoList() {
    const storedTodos = localStorage.getItem(STORAGE_KEY);
    return storedTodos ? JSON.parse(storedTodos) : [];
}

function renderTodoList() {
    $tasksList.html(''); 
    currentTodoList.forEach(todo => {
        const todoElement = createTodoItemElement(todo.text, todo.checked);
        $tasksList.append(todoElement);
    });
}

function handleAddTodoItem(event) {
    event.preventDefault(); 

    const taskText = $addTaskInput.val().trim();

    if (taskText) {
        $addTaskErrorMsg.removeClass('shown');
        currentTodoList.push({ text: taskText, checked: false });
        saveTodoList(); 
        renderTodoList(); 
    } 
    else {
        $addTaskErrorMsg.addClass('shown');
    }
    event.target.reset();
}

function handleTodoListClick(event) {
    const $clickedElement = $(event.target);
    const $listItem = $clickedElement.closest('.todo-item');

    if (!$listItem.length) {
        return;
    }

    const index = $tasksList.children().index($listItem);

    if ($clickedElement.hasClass('todo-item__delete')) {
        if (index >= 0) {
            currentTodoList.splice(index, 1); 
            saveTodoList(); 
            $listItem.remove(); 
        }
    } 
    else if ($clickedElement.is('input:checkbox')) {
        if (index >= 0 && currentTodoList[index]) {
            currentTodoList[index].checked = $clickedElement.prop('checked');
            saveTodoList();
            $listItem.toggleClass('todo-item--checked', $clickedElement.prop('checked'));
        }
    }
    else if ($clickedElement.hasClass('todo-item') || $clickedElement.hasClass('todo-item__description')) {
        const modalWindow = defineModalWindow('Ваше завдання', $listItem.find('.todo-item__description').text(), 'Закрити');
        modalWindow.show();
    }
}

function defineModalWindow (modalTitleStr, modalBodyStr, modalButtonNameStr) {
    const modalHTML = 
        `<div class="modal fade" id="exampleModal" tabindex="-1" aria-labelledby="exampleModalLabel" aria-hidden="true">
            <div class="modal-dialog">
                <div class="modal-content">
                <div class="modal-header">
                    <h1 class="modal-title fs-5" id="modalLabel">${modalTitleStr}</h1>
                    <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
                </div>
                <div class="modal-body">
                    ${modalBodyStr}
                </div>
                <div class="modal-footer">
                    <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">${modalButtonNameStr}</button>
                </div>
                </div>
            </div>
        </div>`;
    const $newModalWindow = $(modalHTML);
    return new bootstrap.Modal($newModalWindow);
}
// ----------------------------------------------------------------------------------------------------
currentTodoList = readTodoList(); 
renderTodoList(); 

$addTaskForm.on('submit', handleAddTodoItem);
$tasksList.on('click', handleTodoListClick);
$tasksList.on('change', handleTodoListClick); 
