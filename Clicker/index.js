const body=document.querySelector("body")
body.addEventListener('click',(e)=>{
    const circleELement=document.createElement("div");
    // circleELement.setAttribute("class","circle")
    circleELement.classList.add("circle");
    circleELement.textContent="Hi";
    const color=["pink","yellow","red","white","red","orange"]
    circleELement.style.backgroundColor=color[Math.floor(Math.random()*6)];
    circleELement.style.top=`${e.clientY-25}px`
    circleELement.style.left=`${e.clientX-25}px`
    body.append(circleELement);
    setTimeout(()=>{
        circleELement.remove();
    },5000)
})