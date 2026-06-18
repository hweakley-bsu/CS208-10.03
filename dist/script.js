function domLoaded() {
    // Event listeners for adding tasks
    document.querySelector("#addBtn").addEventListener("click", addBtnClick);

    document.querySelector("#newTask").addEventListener("keyup", function(event) {
        if (event.key === "Enter") {
            addBtnClick();
        }
    })

    // Add event listeners to done buttons on pre-loaded tasks
    let doneButtons = document.querySelectorAll(".done-btn");
    for (let i = 0; i < doneButtons.length; i++) {
        doneButtons[i].addEventListener("click", removeTask);
    }
}

// Add new task object and reset textbox contents and focus
function addBtnClick() {
    let textbox = document.querySelector("#newTask");
    let taskText = textbox.value;

    // Add task if entry is not empty
    if (taskText !== "") {
        addTask(taskText);

        // Clear textbox contents and return focus to textbox
        textbox.value = "";
        textbox.focus();
    }


}

// Add new task to the list
function addTask(newTask) {
    let li = document.createElement("li");

    li.innerHTML = `<span class="task-text">${newTask}</span><button class="done-btn">&#10006;</button>`;

    let ol = document.querySelector("#taskList");
    ol.appendChild(li);

    // Add event listener for done button on newly added task
    let doneButtons = document.querySelectorAll(".done-btn");
    doneButtons[doneButtons.length - 1].addEventListener("click", removeTask);
}

// Remove task when done button is clicked
function removeTask(event) {
    let li = event.target.parentNode;
    let ol = li.parentNode;

    ol.removeChild(li);
}

window.addEventListener("DOMContentLoaded", domLoaded);