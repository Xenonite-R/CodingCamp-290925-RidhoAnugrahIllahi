// Elements
const taskInput = document.getElementById('task-input');
const dateInput = document.getElementById('date-input');
const addBtn = document.getElementById('add-btn');
const todoList = document.getElementById('todo-list');
const filterDate = document.getElementById('filter-date');
const filterBtn = document.getElementById('filter-btn');
const clearBtn = document.getElementById('clear-btn');

// Add task
addBtn.addEventListener('click', function() {
    const taskValue = taskInput.value.trim();
    const dateValue = dateInput.value;

    if (!taskValue || !dateValue) {
        alert('Please enter task and date!');
        return;
    }

    // Remove "No task found" row if exists
    const noTaskRow = document.querySelector('.no-task');
    if (noTaskRow) noTaskRow.remove();

    const tr = document.createElement('tr');
    tr.setAttribute('data-date', dateValue);

    tr.innerHTML = `
        <td>${taskValue}</td>
        <td>${dateValue}</td>
        <td><span class="status pending">Pending</span></td>
        <td><button class="delete-btn">Delete</button></td>
    `;

    todoList.appendChild(tr);

    taskInput.value = '';
    dateInput.value = '';
});

// Event delegation: delete + toggle status
todoList.addEventListener('click', function(e) {
    if (e.target.classList.contains('delete-btn')) {
        e.target.closest('tr').remove();
        checkEmpty();
    } else if (e.target.classList.contains('status')) {
        // Toggle status
        if (e.target.classList.contains('pending')) {
            e.target.textContent = "Finished";
            e.target.classList.remove("pending");
            e.target.classList.add("finished");
        } else {
            e.target.textContent = "Pending";
            e.target.classList.remove("finished");
            e.target.classList.add("pending");
        }
    }
});

// Delete all tasks
clearBtn.addEventListener('click', function() {
    todoList.innerHTML = '<tr><td colspan="4" class="no-task">No task found</td></tr>';
});

// Filter by date
filterBtn.addEventListener('click', function() {
    const dateValue = filterDate.value;
    const rows = todoList.querySelectorAll('tr');
    let found = false;

    // Hapus dulu row "No task found" yang lama
    const noTaskRow = document.querySelector('.no-task');
    if (noTaskRow) noTaskRow.remove();

    rows.forEach(row => {
        const rowDate = row.getAttribute('data-date');
        if (!row.classList.contains('no-task')) {
            if (!dateValue || rowDate === dateValue) {
                row.style.display = '';
                found = true;
            } else {
                row.style.display = 'none';
            }
        }
    });

    if (!found) {
        const tr = document.createElement('tr');
        tr.innerHTML = `<td colspan="4" class="no-task">No task found</td>`;
        todoList.appendChild(tr);
    }
});


// Helper: check empty
function checkEmpty() {
    if (todoList.children.length === 0) {
        todoList.innerHTML = '<tr><td colspan="4" class="no-task">No task found</td></tr>';
    }
}
