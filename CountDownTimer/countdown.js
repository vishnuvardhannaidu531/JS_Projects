
const res=document.querySelector("#res")
setInterval(()=>{
    const currenttime=Date.now();//Time in milliseconds
    const olympictime=new Date(2027,10,10).getTime();
    let timer=olympictime-currenttime;
    const days=Math.floor(timer/(1000*60*60*24))
    timer%=(1000*60*60*24)
    const hours=Math.floor(timer/(1000*60*60))
    timer%=(1000*60*60);
    const minutes=Math.floor(timer/(1000*60))
    timer%=(1000*60)
    const seconds=Math.floor(timer/1000);
    const milliseconds=Math.floor(timer%1000);
    res.textContent=`${days}:Days ${hours}:Hours ${minutes}:Minutes ${seconds}:Seconds ${milliseconds}:Milliseconds`;
},1000)