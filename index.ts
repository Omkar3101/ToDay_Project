//Select the Button
const addBtn = document.querySelector<HTMLButtonElement>('.add-btn');
const clearBtn = document.querySelector<HTMLButtonElement>('.clear-btn');
const modeBtn = document.querySelector<HTMLButtonElement>('.mode');
const textInput = document.querySelector<HTMLInputElement>('.text-input');
const container = document.querySelector<HTMLDivElement>('.container');
const todoList = document.querySelector<HTMLElement>('.todo-list');
const todoLists = document.querySelectorAll<HTMLElement>('li');
let count = 0;



//Add Button 
if(addBtn){
    addBtn.addEventListener('click', (e)=>{
    if(textInput?.value != ''){
        count ++;
        console.log(`task${count} : ${textInput?.value}`)
        if(todoList){
                    todoList.innerHTML += `
                <li class="todo-lists task ${count}">
                    <label for="task ${count}">
                        <input class="checkbox-input" type="checkbox">
                        <p>${textInput?.value}</p>
                    </label>
                </li>`
        }
    if(textInput){
        textInput.value = '';
    }
    }else{
        alert('first write in input column!')
    }

})
}



textInput?.addEventListener('keydown', function(e) {
    if (e.key === "Enter") {
        addBtn?.click();
    }
});


//Clear Button
clearBtn?.addEventListener('click', ()=>{
    if(todoList?.innerHTML == ''){
        alert('write at least one task!')
    }else{
        if(todoList){
            todoList.innerHTML = ``;
        }
        count = 0
    }
})




//Dark-Light Mode Button
modeBtn?.addEventListener('click', ()=>{
    //Light Mode
    if(document.body.classList.contains('dark')){
        document.body.classList.remove('dark');
        document.body.classList.add('light');
        modeBtn.setAttribute('src', 'https://www.pngmart.com/files/23/Sun-Logo-PNG-HD-Isolated.png')
        modeBtn.setAttribute('height', '50px')
        container?.classList.add('black-border');
        container?.classList.remove('white-border');

        todoLists.forEach((e)=> {
            e.classList.remove('white-bottom-border');
            e.classList.add('black-bottom-border')
            console.log(e)
        })

    }
    //Dark Mode
    else{
        document.body.classList.remove('light');
        document.body.classList.add('dark');
        modeBtn.setAttribute('src', 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTLnpADgm8d5lFNN_1dbC1n33oXbcH4G6q8dQ&s');
        modeBtn.setAttribute('height', '40px')
        container?.classList.add('white-border');
        container?.classList.remove('black-border');

        todoLists.forEach((e)=> {
            e.classList.remove('black-bottom-border');
            e.classList.add('white-bottom-border')
            console.log(e)
        })
    }
})


