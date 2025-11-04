let taskElements = []
let unOrderedList = document.getElementById("ul_list")
let buttonAdd = document.getElementById("btn_addtask")
let task = document.getElementById("txt_task")
let editIndex = 0;

// add or edit Task
buttonAdd.addEventListener('click', () => {
    let taskValue = task.value
    if (taskValue.trim() == "") {
        alert("please enter a task")
        return;

    } else {
        // Editing an existing task
        if (buttonAdd.classList.contains("btn-warning")) {
            taskElements[editIndex] = taskValue;
            buttonAdd.classList.remove("btn-warning")
            buttonAdd.classList.add("btn-success")
            buttonAdd.innerText = "Add Task"

        } else {
            taskElements.push(taskValue)
        }
        addElement()
    }
})



// Show or hide No Task message
const noTask = () => {
    if (taskElements.length == 0) {
        document.getElementById("txt_no_task").classList.remove("d-none")
    }
    else {
        document.getElementById("txt_no_task").classList.add("d-none")

    }
}



// add task list || referesh task List
const addElement = () => {
    unOrderedList.innerHTML = ""
    for (let i = 0; i < taskElements.length; i++) {
        let list = document.createElement("li")
        list.innerHTML = ` <div  class="alert alert-light d-flex justify-content-between mb-2 align-items-center"
                            role="alert"><span id="task-${i}">${taskElements[i]} </span><div><button class="btn btn-danger btn-sm" onclick="deleteTask(${i})" >Delete</button> 
                             <button class="btn btn-warning btn-sm" onclick="EditTask(${i})" >Edit</button>
                             <button class="btn btn-info btn-sm me-2" onclick="toggleComplete(${i}, event)">Done</button></div></div>  `
        unOrderedList.appendChild(list)
    }
    document.getElementById("txt_task").value = "";
    noTask();

}

// delete task function
const deleteTask = (index) => {
    taskElements.splice(index, 1)
    addElement()
}



//Edit Existing task Function 
const EditTask = (index) => {
    buttonAdd.innerText = "Edit Task"
    buttonAdd.classList.remove("btn-success")
    buttonAdd.classList.add("btn-warning")
    document.getElementById("txt_task").value = taskElements[index];
    editIndex = index;
}

// toggle done and undo function 
// task complete function
const toggleComplete = (index, e) => {
    const taskItem = document.getElementById(`task-${index}`);
    taskItem.classList.toggle("text-decoration-line-through");
    taskItem.classList.toggle("opacity-50");
    // Toggle button color & text
    const btn = e.currentTarget;

    if (btn.classList.contains('btn-info')) {
        btn.classList.remove('btn-info');
        btn.classList.add('btn-secondary');
        btn.innerText = 'Undo';
    } else {
        btn.classList.remove('btn-secondary');
        btn.classList.add('btn-info');
        btn.innerText = 'Done';
    }

};


// Initialize no task function 
noTask();
