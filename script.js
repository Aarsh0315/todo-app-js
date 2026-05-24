let input =
document.querySelector(
"#task-input"
);

let addBtn =
document.querySelector(
"#add-btn"
);

let taskList =
document.querySelector(
".task-list"
);

let count =
document.querySelector(
"#count"
);

let total = 0;


addBtn.addEventListener(
"click",
function(){

    if(input.value === "")
    {
        return;
    }

    total++;
    count.textContent =
    total;

    let task =
    document.createElement(
        "div"
    );

    task.classList.add(
        "task"
    );


    let leftTask =
    document.createElement(
        "div"
    );

    leftTask.classList.add(
        "left-task"
    );


    let check =
    document.createElement(
        "input"
    );

    check.type =
    "checkbox";


    let text =
    document.createElement(
        "span"
    );

    text.textContent =
    input.value;

    text.classList.add(
        "task-text"
    );


    check.addEventListener(
    "change",
    function(){

        text.classList.toggle(
            "done"
        );

    });


    let del =
    document.createElement(
        "button"
    );

    del.textContent =
    "×";

    del.classList.add(
        "delete-btn"
    );


    del.addEventListener(
    "click",
    function(){

        task.remove();

        total--;

        count.textContent =
        total;

    });


    leftTask.appendChild(
        check
    );

    leftTask.appendChild(
        text
    );

    task.appendChild(
        leftTask
    );

    task.appendChild(
        del
    );

    taskList.appendChild(
        task
    );

    input.value =
    "";

});