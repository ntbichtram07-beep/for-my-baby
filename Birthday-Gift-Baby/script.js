// ===============================
// A Rainy Night by the Sea
// Part 3A
// ===============================

const loading = document.getElementById("loading");
const lockScreen = document.getElementById("lockScreen");
const website = document.getElementById("website");

const unlockBtn = document.getElementById("unlockBtn");

const music = document.getElementById("bgMusic");
const musicBtn = document.getElementById("musicBtn");

const dayCounter = document.getElementById("dayCounter");

const gameArea = document.getElementById("gameArea");
const score = document.getElementById("score");

const secretLetter = document.getElementById("secretLetter");

const loveContainer = document.getElementById("loveContainer");

const wishBtn = document.getElementById("wishBtn");

const flame = document.querySelector(".flame");


// ===============================
// Loading Screen
// ===============================

window.onload = () => {

setTimeout(()=>{

loading.style.opacity="0";

setTimeout(()=>{

loading.style.display="none";

},800);

},1800);

};


// ===============================
// Unlock Website
// ===============================

unlockBtn.onclick=()=>{

lockScreen.style.opacity="0";

setTimeout(()=>{

lockScreen.style.display="none";

website.style.display="block";

window.scrollTo(0,0);

},800);

music.play();

};


// ===============================
// Music Button
// ===============================

musicBtn.onclick=()=>{

if(music.paused){

music.play();

musicBtn.innerHTML="🎵";

}

else{

music.pause();

musicBtn.innerHTML="🔇";

}

};


// ===============================
// Love Counter
// ===============================

const startDate=new Date("2026-02-05");

function updateCounter(){

const today=new Date();

const diff=today-startDate;

const days=Math.floor(diff/(1000*60*60*24));

dayCounter.innerHTML=days+" Days ❤️";

}

updateCounter();


// ===============================
// Mini Game
// ===============================

let collected=0;

for(let i=0;i<10;i++){

const heart=document.createElement("div");

heart.className="heart";

heart.innerHTML="❤️";

heart.style.left=Math.random()*90+"%";

heart.style.top=Math.random()*90+"%";

heart.onclick=function(){

this.remove();

collected++;

score.innerHTML=collected+" / 10 Hearts";

if(collected===10){

secretLetter.classList.remove("hidden");

secretLetter.scrollIntoView({

behavior:"smooth"

});

}

};

gameArea.appendChild(heart);

}
// ===============================
// 26 Things I Love About You
// ===============================

const loveList = [

"Your smile 😊",
"Your kindness 🤍",
"Your patience 🌸",
"Playing games with you 🎮",
"Watching movies together 🍿",
"Your laugh 😂",
"Your voice 🎧",
"Our late night talks 🌙",
"Your support ❤️",
"The way you care 🌷",
"Your sense of humor 😆",
"Your honesty ✨",
"Your warmth ☀️",
"The way you listen 💙",
"Every 'Good Morning' ☕",
"Every 'Good Night' 🌌",
"Our memories 💌",
"League of Legends 🎮",
"Where Winds Meet ⚔️",
"Your love for cats 🐱",
"Your love for the sea 🌊",
"Your love for rain 🌧️",
"The future we'll share 🛫",
"The distance we've overcome 🌏",
"The person you are 💖",
"You. Always you. ❤️"

];

loveList.forEach((item,index)=>{

const card=document.createElement("div");

card.className="loveCard";

card.innerHTML=`<h3>${index+1}</h3><p>${item}</p>`;

loveContainer.appendChild(card);

});


// ===============================
// Birthday Cake
// ===============================

wishBtn.onclick=()=>{

flame.style.display="none";

wishBtn.innerHTML="✨ Wish Granted";

alert(
"Happy 26th Birthday, Baby! ❤️\n\nMay all your wishes come true."
);

};


// ===============================
// Floating Hearts Effect
// ===============================

setInterval(()=>{

const heart=document.createElement("div");

heart.innerHTML="💖";

heart.style.position="fixed";

heart.style.left=Math.random()*100+"vw";

heart.style.top="100vh";

heart.style.fontSize=(20+Math.random()*20)+"px";

heart.style.pointerEvents="none";

heart.style.transition="all 6s linear";

document.body.appendChild(heart);

setTimeout(()=>{

heart.style.transform="translateY(-120vh)";

heart.style.opacity="0";

},100);

setTimeout(()=>{

heart.remove();

},6000);

},1800);


// ===============================
// Smooth Fade In
// ===============================

const sections=document.querySelectorAll(".section");

const observer=new IntersectionObserver((entries)=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

entry.target.animate([

{
opacity:0,
transform:"translateY(40px)"
},

{
opacity:1,
transform:"translateY(0)"
}

],{

duration:800,
fill:"forwards"

});

}

});

});

sections.forEach(section=>{

observer.observe(section);

});
const cat=document.querySelector(".catMascot");

const panda=document.querySelector(".pandaMascot");

const bubble = document.getElementById("speechBubble");

function say(text){

bubble.innerHTML=text;

bubble.classList.add("show");

clearTimeout(window.bubbleTimer);

window.bubbleTimer=setTimeout(()=>{

bubble.classList.remove("show");

},3000);

}

cat.addEventListener("click",()=>{

say("🐱 Meow... I miss Baby. 💙");

});

panda.addEventListener("click",()=>{

say("🦊 Happy Birthday, Baby! ❤️");

});
const startJourney = document.getElementById("startJourney");

if (startJourney) {
    startJourney.addEventListener("click", () => {
        const story = document.getElementById("ourStory");
        if (story) {
            story.scrollIntoView({
                behavior: "smooth"
            });
        }
    });
}