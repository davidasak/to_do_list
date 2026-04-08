const list = document.getElementById('list');
const addbtn = document.getElementById('add');
const task = document.getElementById('task')
const submit = document.getElementById('submit');
const inputPage = document.getElementById('input');
const deleteall = document.getElementById('deleteall');
let pageon = '';
const overlay = document.getElementById('overlay');
let listArray = [];
let i = 0;

/* LOAD EXISTING TASKS ON THE PAGE*/
window.addEventListener ('DOMContentLoaded', ()=> {
    const saved = JSON.parse(localStorage.getItem('todolist')) || [];
    listArray = saved;
    listArray.forEach((item,index) => {
       list.innerHTML += `<li id = '${index}'><span><input type = 'checkbox' class ='done'></input>${item}</span><button class = 'del' >X</button></li>`;  
    });
   i =  listArray.length;
});

/* SAVE TASK */
function saveTasks() {
    localStorage.setItem('todolist',JSON.stringify(listArray));
}
              
window.addEventListener('click',event => {
    if (!inputPage.contains(event.target)) {
      inputPage.style.display = 'none'; 
    pageon = false;
     console.log(pageon)  
  overlay.style.display = 'none'; 
       }                  
    }               
    )
        
addbtn.addEventListener('click',(e)=> {
    inputPage.style.display = 'block';
    e.stopPropagation();
    pageon = true;
    overlay.style.display = 'block';
})

// RENDER LIST
function renderList() {
    list.innerHTML = '';
    listArray.forEach((item, index) => {
        list.innerHTML += `
        <li data-index="${index}">
        <span><input type= 'checkbox' class='done'>${item}</span>
        <button class='del'>X</button>
        </li>`;
    })
}
submit.addEventListener('click',() => {
   
    let val= task.value;

    if (val.trim() != '') {
     listArray.push(task.value);
    task.value ='' ;
    console.log(listArray);
    
      saveTasks();
      renderList();
    }

     inputPage.style.display = 'none';
    pageon = false;
   
    overlay.style.display = 'none';
})

    list.addEventListener('click',e => {
        if (e.target.classList.contains('del')) {
            const li = e.target.parentElement;
            const id = li.id;
            listArray.splice(id,1);
            li.remove(); 
            saveTasks();       
        }
    })

deleteall.addEventListener('click',()=> {
    listArray = [];
    list.textContent ='';
    i = 0 ;
    localStorage.removeItem('todolist');
    
})

  list.addEventListener('change',e => {
    const li = e.target.closest('li');
        if (e.target.checked) {
    li.style.opacity = '50%';      
        } else {li.style.opacity = '100%'; }
    })
    
    
       