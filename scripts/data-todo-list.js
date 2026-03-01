export const lists = JSON.parse(localStorage.getItem('list')) || [{
  name: 'make dinner',
  date: '5/04/2026',
  complete: false
},{
  name: 'wash dishes',
  date: '6/10/2026',
  complete: false
}];

export function addToList(textValue,dateValue){
  lists.push({
    name: textValue,
    date: dateValue
  });
  saveToStorage();
}

export function removeFromList(index){
  lists.splice(index,1);
  saveToStorage();
}


function saveToStorage(){
  localStorage.setItem('list',JSON.stringify(lists));
}