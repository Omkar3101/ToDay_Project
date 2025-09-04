//Select the Button
var addBtn = document.querySelector('.add-btn');
var clearBtn = document.querySelector('.clear-btn');
var modeBtn = document.querySelector('.mode');
var textInput = document.querySelector('.text-input');
var container = document.querySelector('.container');
var todoList = document.querySelector('.todo-list');
var todoLists = document.querySelectorAll('li');
var count = 0;
//Add Button 
if (addBtn) {
    addBtn.addEventListener('click', function (e) {
        if ((textInput === null || textInput === void 0 ? void 0 : textInput.value) != '') {
            count++;
            console.log("task".concat(count, " : ").concat(textInput === null || textInput === void 0 ? void 0 : textInput.value));
            if (todoList) {
                todoList.innerHTML += "\n                <li class=\"todo-lists task ".concat(count, "\">\n                    <label for=\"task ").concat(count, "\">\n                        <input class=\"checkbox-input\" type=\"checkbox\">\n                        <p>").concat(textInput === null || textInput === void 0 ? void 0 : textInput.value, "</p>\n                    </label>\n                </li>");
            }
            if (textInput) {
                textInput.value = '';
            }
        }
        else {
            alert('first write in input column!');
        }
    });
}
textInput === null || textInput === void 0 ? void 0 : textInput.addEventListener('keydown', function (e) {
    if (e.key === "Enter") {
        addBtn === null || addBtn === void 0 ? void 0 : addBtn.click();
    }
});
//Clear Button
clearBtn === null || clearBtn === void 0 ? void 0 : clearBtn.addEventListener('click', function () {
    if ((todoList === null || todoList === void 0 ? void 0 : todoList.innerHTML) == '') {
        alert('write at least one task!');
    }
    else {
        if (todoList) {
            todoList.innerHTML = "";
        }
        count = 0;
    }
});
//Dark-Light Mode Button
modeBtn === null || modeBtn === void 0 ? void 0 : modeBtn.addEventListener('click', function () {
    //Light Mode
    if (document.body.classList.contains('dark')) {
        document.body.classList.remove('dark');
        document.body.classList.add('light');
        modeBtn.setAttribute('src', 'https://www.pngmart.com/files/23/Sun-Logo-PNG-HD-Isolated.png');
        modeBtn.setAttribute('height', '50px');
        container === null || container === void 0 ? void 0 : container.classList.add('black-border');
        container === null || container === void 0 ? void 0 : container.classList.remove('white-border');
        todoLists.forEach(function (e) {
            e.classList.remove('white-bottom-border');
            e.classList.add('black-bottom-border');
            console.log(e);
        });
    }
    //Dark Mode
    else {
        document.body.classList.remove('light');
        document.body.classList.add('dark');
        modeBtn.setAttribute('src', 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTLnpADgm8d5lFNN_1dbC1n33oXbcH4G6q8dQ&s');
        modeBtn.setAttribute('height', '40px');
        container === null || container === void 0 ? void 0 : container.classList.add('white-border');
        container === null || container === void 0 ? void 0 : container.classList.remove('black-border');
        todoLists.forEach(function (e) {
            e.classList.remove('black-bottom-border');
            e.classList.add('white-bottom-border');
            console.log(e);
        });
    }
});
