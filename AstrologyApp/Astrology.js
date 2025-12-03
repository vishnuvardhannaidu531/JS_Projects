const predictions = [
    "You may experience a sudden boost of confidence today.",
    "A pleasant surprise is on its way—stay open to new chances.",
    "You might reconnect with someone you haven’t spoken to in a while.",
    "Your creativity will be high today, perfect for starting new ideas.",
    "An opportunity related to money or work may appear unexpectedly.",
    "You will find clarity in something you’ve been confused about.",
    "A peaceful moment will help you make an important decision.",
    "Trust your intuition—it's unusually strong today.",
    "You may learn something new that excites your mind.",
    "A small risk taken today could lead to a big reward."
];
//size is 10
const recommandation = [
    "Take a short break today; your mind needs rest.",
    "Talk to someone you trust about what’s on your mind.",
    "Drink more water and stay hydrated.",
    "Avoid rushing into decisions—think twice.",
    "Try expressing your creativity through writing or drawing.",
    "Spend a few minutes in silence or meditation.",
    "Let go of something that has been bothering you.",
    "Focus on one task at a time instead of multitasking.",
    "Keep distance from negative people today.",
    "Do one small thing that brings you happiness."
];
const forms=document.querySelector("form")
const res=document.getElementById("res");
forms.addEventListener('submit',(e)=>{
    e.preventDefault();
    const fname=document.getElementById("firstname")
    const l1=fname.value.length;
    const sname=document.getElementById("surname");
    const l2=sname.value.length;
    res.textContent=`${fname.value} ${sname.value} and ${predictions[l1%10]} and ${recommandation[l2%10]}`
    forms.reset();
})
