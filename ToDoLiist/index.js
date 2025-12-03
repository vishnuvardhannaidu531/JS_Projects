const tasks=document.getElementById("idTasks")
const btn=document.querySelector("#btn")
const element=document.querySelector("#element")
const form=document.querySelector("form")
form.addEventListener('submit',(e)=>{
    e.preventDefault();
    const parent=document.createElement("div")
    const h1=document.createElement("h1")
    h1.textContent=element.value
    const done=document.createElement("button")
    done.addEventListener('click',(e)=>{
        h1.style.textDecoration='line-through'
        h1.style.color='yellow'
    })
    const deleteitem=document.createElement("button")
    deleteitem.addEventListener('click',()=>{
        parent.remove();
    })
    done.textContent="Done";
    deleteitem.textContent="DeleteItem"
    parent.append(h1,done,deleteitem)
    tasks.append(parent);
    form.reset();

})