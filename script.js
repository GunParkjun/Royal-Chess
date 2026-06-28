// ================= LOADER =================

window.addEventListener("load", () => {

    const loader = document.getElementById("loader");

    setTimeout(() => {

        loader.style.opacity = "0";
        loader.style.visibility = "hidden";
        loader.style.transition = "0.8s";

    },3000);

});

// ================= STICKY HEADER =================

const header = document.querySelector("header");

window.addEventListener("scroll",()=>{

    if(window.scrollY > 80){

        header.style.background="rgba(0,0,0,.85)";
        header.style.boxShadow="0 10px 30px rgba(255,215,0,.15)";

    }

    else{

        header.style.background="rgba(0,0,0,.35)";
        header.style.boxShadow="none";

    }

});

// ================= HERO BUTTON ANIMATION =================

const buttons=document.querySelectorAll(".hero-buttons a");

buttons.forEach(button=>{

button.addEventListener("mouseenter",()=>{

button.style.transform="translateY(-6px) scale(1.05)";

});

button.addEventListener("mouseleave",()=>{

button.style.transform="translateY(0) scale(1)";

});

});

// ================= SMOOTH FADE =================

const hero=document.querySelector(".hero-content");

window.addEventListener("load",()=>{

hero.style.opacity="0";

hero.style.transform="translateY(50px)";

setTimeout(()=>{

hero.style.transition="1.2s";

hero.style.opacity="1";

hero.style.transform="translateY(0)";

},3200);

});

// ================= RANDOM QUOTES =================

const quotes=[

"Every chess master was once a beginner.",

"The blunders are all there waiting to be made.",

"Chess is the gymnasium of the mind.",

"When you see a good move, look for a better one.",

"Chess teaches patience and discipline."

];

function newQuote(){

const random=Math.floor(Math.random()*quotes.length);

document.getElementById("quoteText").innerHTML=quotes[random];

}

// ================= SCROLL BUTTON =================

const topButton=document.getElementById("topButton");

window.addEventListener("scroll",()=>{

if(window.scrollY>500){

topButton.style.display="block";

}else{

topButton.style.display="none";

}

});

topButton.onclick=()=>{

window.scrollTo({

top:0,

behavior:"smooth"

});

};

// ================= COUNTER =================

function animate(id,target){

let number=0;

const speed=target/150;

const counter=setInterval(()=>{

number+=speed;

if(number>=target){

number=target;

clearInterval(counter);

}

document.getElementById(id).innerHTML=Math.floor(number);

},20);

}

animate("players",600);

animate("countries",190);

animate("grandmasters",2000);

animate("years",1500);

// ================= CUSTOM CURSOR =================

const cursor=document.querySelector(".cursor");

document.addEventListener("mousemove",(e)=>{

cursor.style.left=e.clientX+"px";

cursor.style.top=e.clientY+"px";

});

document.querySelectorAll("a,button,.piece-card,.player-card,.champion-card").forEach(item=>{

item.addEventListener("mouseenter",()=>{

cursor.classList.add("active");

});

item.addEventListener("mouseleave",()=>{

cursor.classList.remove("active");

});

});

// ================= PAGE FADE =================

document.body.style.opacity="0";

window.addEventListener("load",()=>{

document.body.style.transition="1s";

document.body.style.opacity="1";

});


// ================= QUIZ =================

function checkAnswer(answer){

const result=document.getElementById("result");

if(answer==="Queen"){

result.innerHTML="✅ Correct!";

}else{

result.innerHTML="❌ Wrong! The Queen is the strongest piece.";

}

}

// ================= CHESS CLOCK =================

let time=600;

let timer;

let running=false;

function updateClock(){

let minutes=Math.floor(time/60);

let seconds=time%60;

document.getElementById("timer").innerHTML=

String(minutes).padStart(2,"0")+":"+

String(seconds).padStart(2,"0");

}

updateClock();

function startClock(){

if(running) return;

running=true;

timer=setInterval(()=>{

if(time>0){

time--;

updateClock();

}

},1000);

}

function pauseClock(){

running=false;

clearInterval(timer);

}

function resetClock(){

pauseClock();

time=600;

updateClock();

}

// Smooth reveal animation

const revealItems=document.querySelectorAll(

".hall-card,.event,.rating-box div"

);

window.addEventListener("scroll",()=>{

revealItems.forEach(item=>{

const top=item.getBoundingClientRect().top;

if(top<window.innerHeight-100){

item.style.opacity="1";

item.style.transform="translateY(0)";

}

});

});

revealItems.forEach(item=>{

item.style.opacity="0";

item.style.transform="translateY(40px)";

item.style.transition=".8s";

});


