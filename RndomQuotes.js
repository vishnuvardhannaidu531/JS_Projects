 const quotes = [
            "Dream big. Start small. Act now.",
            "Your only limit is your mind.",
            "Small steps every day lead to big results.",
            "Don't stop until you’re proud.",
            "What you think, you become.",
            "The future depends on what you do today.",
            "Focus on progress, not perfection."
];

const a =document.getElementById("first")
const b=document.getElementById("btn")
b.addEventListener('click',()=>{
    a.textContent=quotes[Math.floor(Math.random()*7)];
})