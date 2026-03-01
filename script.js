// QUOTES
const quotes = [
"🎉 May your dreams shine brighter every year!",
"💖 You deserve endless happiness!",
"✨ Another year more amazing!",
"🌟 Keep being incredible!",
"🎂 Celebrate big and smile bigger!",
"💫 You make the world brighter!"
];

function newQuote() {
    const random = quotes[Math.floor(Math.random()*quotes.length)];
    typeText(random);
}

function typeText(text) {
    let i = 0;
    const quote = document.getElementById("quote");
    quote.innerHTML = "";
    function typing(){
        if(i<text.length){
            quote.innerHTML+=text.charAt(i);
            i++;
            setTimeout(typing,40);
        }
    }
    typing();
}

setInterval(newQuote,10000);

// BALLOONS
for(let i=0;i<8;i++){
    const b=document.createElement("div");
    b.className="balloon";
    b.style.left=Math.random()*100+"%";
    b.style.background=`hsl(${Math.random()*360},100%,50%)`;
    document.getElementById("balloons").appendChild(b);
}

// SPARKLES
for(let i=0;i<50;i++){
    const s=document.createElement("div");
    s.className="sparkle";
    s.style.left=Math.random()*100+"%";
    s.style.top=Math.random()*100+"%";
    document.getElementById("sparkles").appendChild(s);
}

// HEARTS
setInterval(()=>{
    const h=document.createElement("div");
    h.className="heart";
    h.innerHTML="❤️";
    h.style.left=Math.random()*100+"%";
    document.getElementById("hearts").appendChild(h);
    setTimeout(()=>h.remove(),6000);
},800);

// FIREWORKS
function celebrate(){
    for(let i=0;i<8;i++) createFirework();
}

function createFirework(){
    const x=Math.random()*window.innerWidth;
    const y=Math.random()*window.innerHeight;
    for(let i=0;i<30;i++){
        const p=document.createElement("div");
        p.className="firework-particle";
        const angle=Math.random()*2*Math.PI;
        const dist=Math.random()*100;
        p.style.left=x+"px";
        p.style.top=y+"px";
        p.style.background=`hsl(${Math.random()*360},100%,50%)`;
        document.body.appendChild(p);
        setTimeout(()=>{
            p.style.transform=`translate(${Math.cos(angle)*dist}px,${Math.sin(angle)*dist}px)`;
            p.style.opacity=0;
        },10);
        setTimeout(()=>p.remove(),1000);
    }
}

// MUSIC
function toggleMusic(){
    const m=document.getElementById("music");
    m.paused?m.play():m.pause();
}

// DARK MODE
function toggleTheme(){
    document.body.classList.toggle("dark");
}

// VOICE
function speakWish(){
    const speech=new SpeechSynthesisUtterance("Happy Birthday! May your life be full of happiness and success!");
    window.speechSynthesis.speak(speech);
}

// SCRATCH
const canvas=document.getElementById("scratchCanvas");
const ctx=canvas.getContext("2d");
ctx.fillStyle="silver";
ctx.fillRect(0,0,canvas.width,canvas.height);
canvas.addEventListener("mousemove",e=>{
    if(e.buttons===1){
        const rect=canvas.getBoundingClientRect();
        const x=e.clientX-rect.left;
        const y=e.clientY-rect.top;
        ctx.globalCompositeOperation="destination-out";
        ctx.beginPath();
        ctx.arc(x,y,15,0,Math.PI*2);
        ctx.fill();
    }
});

// MOUSE TRAIL
document.addEventListener("mousemove",e=>{
    const sp=document.createElement("div");
    sp.className="mouse-sparkle";
    sp.style.left=e.pageX+"px";
    sp.style.top=e.pageY+"px";
    document.body.appendChild(sp);
    setTimeout(()=>sp.remove(),500);
});

// SHAKE CARD CLICK
document.querySelector(".shake-card").addEventListener("click",()=>{
    celebrate();
    newQuote();
});