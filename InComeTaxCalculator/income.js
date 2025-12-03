const form=document.querySelector("#form");
form.addEventListener('submit',(e)=>{
    e.preventDefault();
    const sal=document.querySelector("#income");
    const val=parseInt(sal.value);
    let totaltax=0;
    if(val<=1200000){
        totaltax=0;
    }else if(val<=1600000){
        totaltax=(val-1200000)*0.15;
    }else{
        totaltax=(val-1200000)*0.25
    }
    const tax=document.querySelector("#tax");
    tax.textContent=`Total tax:${totaltax}`;
    form.reset();
})