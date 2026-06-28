/* ==========================================================
   VARIABLES
========================================================== */

const loader = document.getElementById("loader");

const startExperience = document.getElementById("startExperience");

const experience = document.getElementById("experience");

const music = document.getElementById("bgMusic");

const musicButton = document.getElementById("musicButton");

const envelope = document.getElementById("envelope");

const typedText = document.getElementById("typedText");

const showGallery = document.getElementById("showGallery");

const gallerySection = document.getElementById("gallerySection");

const questionSection = document.getElementById("questionSection");

const finalSection = document.getElementById("finalSection");

const finalMessage = document.getElementById("finalMessage");

const topButton = document.getElementById("topButton");

const yesBtn = document.getElementById("yesBtn");

const noBtn = document.getElementById("noBtn");

const invalidMessage = document.getElementById("invalidMessage");


/* ==========================================================
   LOADER
========================================================== */

window.addEventListener("load", () => {

    setTimeout(() => {

        loader.style.opacity = "0";

        loader.style.pointerEvents = "none";

    }, 1800);

});


/* ==========================================================
   INICIAR EXPERIENCIA
========================================================== */

startExperience.addEventListener("click", () => {

    experience.classList.remove("hidden");

    startExperience.disabled = true;

    music.play().catch(error => {
        console.log("Error al reproducir:", error);
    });

    experience.scrollIntoView({
        behavior: "smooth"
    });

});


/* ==========================================================
   BOTÓN MÚSICA
========================================================== */

let playing = true;

musicButton.addEventListener("click", () => {

    if (playing) {

        music.pause();

        musicButton.innerHTML = "🔇";

    } else {

        music.play();

        musicButton.innerHTML = "🎵";

    }

    playing = !playing;

});


/* ==========================================================
   CONTADOR
========================================================== */

const startDate = new Date("2026-04-28T00:00:00");

function updateCounter() {

    const now = new Date();

    let diff = now - startDate;

    const seconds = Math.floor(diff / 1000);

    const minutes = Math.floor(seconds / 60);

    const hours = Math.floor(minutes / 60);

    const days = Math.floor(hours / 24);

    const months = Math.floor(days / 30);

    document.getElementById("months").textContent = months;

    document.getElementById("days").textContent = days % 30;

    document.getElementById("hours").textContent = hours % 24;

    document.getElementById("minutes").textContent = minutes % 60;

    document.getElementById("seconds").textContent = seconds % 60;

}

setInterval(updateCounter,1000);

updateCounter();


/* ==========================================================
   CARTA
========================================================== */

const message = `

Valeria...

Gracias por llegar a mi vida.

En estos dos meses descubrí que los momentos más simples contigo son los que más disfruto.

Gracias por cada abrazo.

Gracias por cada sonrisa.

Gracias por hacerme sentir tan feliz.

Espero que este sea solamente el comienzo de una historia muy bonita para nosotros.

❤️

`;

let index = 0;

function writeLetter(){

    if(index < message.length){

        typedText.innerHTML += message.charAt(index);

        index++;

        setTimeout(writeLetter,45);

    }

}

envelope.addEventListener("click",()=>{

    envelope.querySelector(".cover").style.transform="rotateX(180deg)";

    envelope.querySelector(".letter").style.bottom="120px";

    typedText.innerHTML="";

    index=0;

    writeLetter();

});
/* ==========================================================
   CARRUSEL
========================================================== */

const slides = document.querySelectorAll(".slide");
const dots = document.querySelectorAll(".dot");
const prev = document.querySelector(".prev");
const next = document.querySelector(".next");

let current = 0;

function showSlide(index){

    slides.forEach(slide => slide.classList.remove("active"));
    dots.forEach(dot => dot.classList.remove("active"));

    slides[index].classList.add("active");
    dots[index].classList.add("active");

}

function nextSlide(){

    current++;

    if(current >= slides.length){

        current = 0;

    }

    showSlide(current);

}

function prevSlide(){

    current--;

    if(current < 0){

        current = slides.length-1;

    }

    showSlide(current);

}

next.addEventListener("click",nextSlide);

prev.addEventListener("click",prevSlide);

setInterval(nextSlide,4500);


/* ==========================================================
   MOSTRAR GALERÍA
========================================================== */

showGallery.addEventListener("click",()=>{

    gallerySection.classList.remove("hidden");

    gallerySection.scrollIntoView({

        behavior:"smooth"

    });

    setTimeout(()=>{

        questionSection.classList.remove("hidden");

    },3000);

});


/* ==========================================================
   SCROLL REVEAL
========================================================== */

const reveals=document.querySelectorAll(".reveal");

function reveal(){

    reveals.forEach(item=>{

        const top=item.getBoundingClientRect().top;

        if(top<window.innerHeight-120){

            item.classList.add("active");

        }

    });

}

window.addEventListener("scroll",reveal);

reveal();


/* ==========================================================
   CORAZONES
========================================================== */

const floating=document.getElementById("floating-hearts");

function createHeart(){

    const heart=document.createElement("div");

    heart.className="heart";

    heart.innerHTML="❤️";

    heart.style.left=Math.random()*100+"vw";

    heart.style.animationDuration=(5+Math.random()*5)+"s";

    heart.style.fontSize=(15+Math.random()*25)+"px";

    floating.appendChild(heart);

    setTimeout(()=>{

        heart.remove();

    },9000);

}

setInterval(createHeart,400);


/* ==========================================================
   BOTÓN NO
========================================================== */

noBtn.addEventListener("mouseover",()=>{

    const x=Math.random()*(window.innerWidth-150);

    const y=Math.random()*(window.innerHeight-100);

    noBtn.style.position="fixed";
    noBtn.style.left=x+"px";
    noBtn.style.top=y+"px";

});

noBtn.addEventListener("click",()=>{

    invalidMessage.style.display="block";

    setTimeout(()=>{

        invalidMessage.style.display="none";

    },1800);

});


/* ==========================================================
   BOTÓN SÍ
========================================================== */

yesBtn.addEventListener("click",()=>{

    questionSection.classList.add("hidden");

    launchConfetti();

    startHeartRain();

    setTimeout(()=>{

        finalSection.classList.remove("hidden");

        finalSection.scrollIntoView({

            behavior:"smooth"

        });

        typeFinalMessage();

    },1800);

});


/* ==========================================================
   CONFETI
========================================================== */

function launchConfetti(){

    for(let i=0;i<180;i++){

        const piece=document.createElement("div");

        piece.style.position="fixed";
        piece.style.left=Math.random()*100+"vw";
        piece.style.top="-20px";
        piece.style.width="8px";
        piece.style.height="14px";
        piece.style.background=`hsl(${Math.random()*360},90%,65%)`;
        piece.style.zIndex="9999";
        piece.style.transition="4s linear";

        document.body.appendChild(piece);

        setTimeout(()=>{

            piece.style.transform=`translateY(${window.innerHeight+150}px) rotate(700deg)`;

        },30);

        setTimeout(()=>{

            piece.remove();

        },4200);

    }

}


/* ==========================================================
   LLUVIA DE CORAZONES
========================================================== */

function startHeartRain(){

    for(let i=0;i<120;i++){

        setTimeout(()=>{

            createHeart();

        },i*80);

    }

}


/* ==========================================================
   MENSAJE FINAL
========================================================== */

const finalText=`Valeria...

Gracias por estos dos meses.

Gracias por cada risa.

Gracias por cada abrazo.

Gracias por cada momento que hemos vivido.

Puede parecer poco tiempo para algunas personas, pero para mí ha sido suficiente para darme cuenta de lo especial que eres.

Espero que este sea solo el comienzo de muchos recuerdos más.

Lo mucho que te amo, mi niña bonita. ❤️`;

let finalIndex=0;

function typeFinalMessage(){

    finalMessage.innerHTML="";

    finalIndex=0;

    function write(){

        if(finalIndex<finalText.length){

            finalMessage.innerHTML+=finalText.charAt(finalIndex);

            finalIndex++;

            setTimeout(write,45);

        }

    }

    write();

}


/* ==========================================================
   BOTÓN SUBIR
========================================================== */

window.addEventListener("scroll",()=>{

    if(window.scrollY>500){

        topButton.style.display="block";

    }else{

        topButton.style.display="none";

    }

});

topButton.addEventListener("click",()=>{

    window.scrollTo({

        top:0,

        behavior:"smooth"

    });

});