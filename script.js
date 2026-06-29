
/*=========================================
            BIRTHDAY DATE
=========================================*/
// Change this date
// Format: Year, Month-1, Day, Hour, Minute, Second

const birthday = new Date(2026, 6, 18, 0, 0, 0);

/*=========================================
            ELEMENTS
=========================================*/

const days = document.getElementById("days");
const hours = document.getElementById("hours");
const minutes = document.getElementById("minutes");
const seconds = document.getElementById("seconds");

const gift = document.querySelector(".gift");

const loader = document.getElementById("loader");

const glow = document.getElementById("cursor-glow");

const countdownPage = document.getElementById("countdown-page");

/*=========================================
            LOADER
=========================================*/

window.addEventListener("DOMContentLoaded",()=>{

    setTimeout(()=>{

        loader.style.opacity="0";

        setTimeout(()=>{

            loader.style.display="none";

        },800);

    },3000);

});

/*=========================================
            CURSOR GLOW
=========================================*/

document.addEventListener("mousemove",(e)=>{

    glow.style.left=e.clientX+"px";

    glow.style.top=e.clientY+"px";

});

/*=========================================
            COUNTDOWN
=========================================*/

let finished=false;

function updateCountdown(){

    const now=new Date();

    const distance=birthday-now;

    if(distance<=0){

        days.textContent="00";
        hours.textContent="00";
        minutes.textContent="00";
        seconds.textContent="00";

        if(!finished){

            finished=true;

            unlockGift();

        }

        return;

    }

    const d=Math.floor(distance/(1000*60*60*24));

    const h=Math.floor((distance%(1000*60*60*24))/(1000*60*60));

    const m=Math.floor((distance%(1000*60*60))/(1000*60));

    const s=Math.floor((distance%(1000*60))/1000);

    days.textContent=String(d).padStart(2,"0");

    hours.textContent=String(h).padStart(2,"0");

    minutes.textContent=String(m).padStart(2,"0");

    seconds.textContent=String(s).padStart(2,"0");

}

updateCountdown();

setInterval(updateCountdown,1000);

/*=========================================
            GIFT PULSE
=========================================*/

setInterval(()=>{

    if(finished) return;

    gift.animate([

        {

            transform:"scale(1)"

        },

        {

            transform:"scale(1.08)"

        },

        {

            transform:"scale(1)"

        }

    ],{

        duration:700

    });

},5000);

/*=========================================
            UNLOCK
=========================================*/

function unlockGift(){

    gift.classList.add("open");

    countdownPage.style.opacity="0";

    setTimeout(()=>{

        window.location.href="birthday.html";

    },7000);

}

