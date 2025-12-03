const boy=document.getElementById("Boy")
const girl=document.getElementById("girl")
const btn=document.getElementById("btn")
const Result=document.getElementById("result")
btn.addEventListener('click',(e)=>{
    e.preventDefault();// to didn't Submit the form
    const l1=boy.value.length;
    const l2=girl.value.length
    const res=(Math.pow(l1+l2,5))%101;
    Result.textContent=`Result:${res}`;
    form.reset();
})