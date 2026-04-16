const list = document.getElementById('list');
const addbtn = document.getElementById('add');
const task = document.getElementById('task');
const submit = document.getElementById('submit');
const inputPage = document.getElementById('input');
const deleteall = document.getElementById('deleteall');
const overlay = document.getElementById('overlay');

let listArray = [];

/* LOAD EXISTING TASKS */
window.addEventListener('DOMContentLoaded', () => {
    const saved = JSON.parse(localStorage.getItem('todolist')) || [];
    listArray = saved;
    renderList();
});

/* SAVE TASKS */
function saveTasks() {
    localStorage.setItem('todolist', JSON.stringify(listArray));
}

/* SHOW INPUT */
addbtn.addEventListener('click', (e) => {
    inputPage.style.display = 'block';
    overlay.style.display = 'block';
    e.stopPropagation();
});

/* CLOSE INPUT WHEN CLICKING OUTSIDE */
window.addEventListener('click', (event) => {
    if (!inputPage.contains(event.target) && event.target !== addbtn) {
        inputPage.style.display = 'none';
        overlay.style.display = 'none';
    }
});

/* RENDER LIST */
function renderList() {
    list.innerHTML = '';

    listArray.forEach((item, index) => {
        list.innerHTML += `
        <li data-index="${index}">
            <div class="task-item">
                <input type="checkbox" class="done">
                <div class="content">${item}</div>
            </div>
            <button class="del">X</button>
        </li>`;
    });
}

/* ADD TASK */
submit.addEventListener('click', () => {
    let val = task.value;

    if (val.trim() !== '') {
        listArray.push(val.trim());
        task.value = '';

        saveTasks();
        renderList();
    }

    inputPage.style.display = 'none';
    overlay.style.display = 'none';
});

/* DELETE TASK */
list.addEventListener('click', (e) => {
    if (e.target.classList.contains('del')) {
        const li = e.target.closest('li');
        const index = li.dataset.index;

        listArray.splice(index, 1);
        saveTasks();
        renderList();
    }
});

/* DELETE ALL */
deleteall.addEventListener('click', () => {
    listArray = [];
    localStorage.removeItem('todolist');
    renderList();
});

/* CHECKBOX EFFECT */
list.addEventListener('change', (e) => {
    if (e.target.classList.contains('done')) {
        const li = e.target.closest('li');

        if (e.target.checked) {
            li.style.opacity = '0.5';
            li.querySelector('.content').style.textDecoration = 'line-through';
        } else {
            li.style.opacity = '1';
            li.querySelector('.content').style.textDecoration = 'none';
        }
    }
});