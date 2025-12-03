const answers = {
    "q1": "A",  // What is the chemical symbol for gold? → Au
    "q2": "C",  // Which country has the largest population in the world? → China
    "q3": "B",  // Who was the first president of the United States? → George Washington
    "q4": "C",  // What is the value of (9 × 6)? → 54
    "q5": "B"   // Which planet is known as the "Red Planet"? → Mars
};
const form=document.querySelector("form")
form.addEventListener('submit',(e)=>{
    e.preventDefault();
    const data=new FormData(form)
    let FinalScore=0
    for(let [name,value] of data.entries()){
        if(answers[name]==value){
            FinalScore++;
        }
    }
    const h1=document.getElementById("res")
    h1.textContent=`The Final Score is :${FinalScore}`
    form.reset();
})