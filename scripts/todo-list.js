import { lists, addToList,removeFromList} from "./data-todo-list.js";
let editIndex = null;
let uncompletenum = 2;
function loadPage(){
 let tasksHTML = '';

  lists.forEach((todo,index) => {
    
    tasksHTML += `
    <div>${todo.name}</div>
    <div>${todo.date}</div>
    <button class="delete-button js-delete-button">Delete</button>
    <button class="edit-button js-edit-button" data-index="${index}">Edit</button>
    `;
    
  });

  document.querySelector(".js-tasks-grid")
    .innerHTML = tasksHTML;



  
  document.querySelectorAll('.js-delete-button')
      .forEach((deleteButton) => {
        deleteButton.addEventListener('click', () => {
          const index = deleteButton.dataset.index;
          removeFromList(index);
          document.querySelector('.js-uncomplete')
          .innerHTML=`Uncomplete: ${--uncompletenum}`;
          loadPage();
        });
      });
  document.querySelectorAll('.js-edit-button')
      .forEach((editButton) => {
        editButton.addEventListener('click',() => {
        let index = editButton.dataset.index;
        document.querySelector('.js-text-input').value = lists[index].name;
        document.querySelector('.js-date-input').value = lists[index].date;
        editIndex = index;
        loadPage();
        });
        
      });

  const addButton = document.querySelector(".js-add-button");
  if(editIndex !== null){
    addButton.innerText = 'Edit';
  }else{
    addButton.innerText = 'Add';
  }

}

loadPage();

document.querySelector('.js-add-button')
      .addEventListener('click',() => {
       const textValue = document.querySelector('.js-text-input').value;
       const dateValue = document.querySelector('.js-date-input').value;
       if(editIndex === null){
        addToList(textValue,dateValue);
        document.querySelector('.js-uncomplete')
          .innerHTML=`Uncomplete: ${++uncompletenum}`;
       }else{
         lists[editIndex].name = textValue;
        lists[editIndex].date = dateValue;
        editIndex = null;
       }
        document.querySelector('.js-text-input').value = '';
        document.querySelector('.js-date-input').value = '';
        loadPage();
      });