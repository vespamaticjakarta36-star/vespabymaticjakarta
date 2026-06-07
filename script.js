// MENU

const hamburger =
document.querySelector(".hamburger");

const sidebar =
document.querySelector(".sidebar");

hamburger.addEventListener("click", () => {

    sidebar.classList.toggle("active");

});

// SLIDER

document.querySelectorAll(".motor-card").forEach(card => {

    const slides = card.querySelector(".slides");

    if(!slides) return;

    const images =
    slides.querySelectorAll("img");

    const next =
    card.querySelector(".next");

    const prev =
    card.querySelector(".prev");

    let index = 0;

    function updateSlider(){

        slides.style.transform =
        `translateX(-${index * 100}%)`;

    }

    next.addEventListener("click", () => {

        index++;

        if(index >= images.length){

            index = 0;

        }

        updateSlider();

    });

    prev.addEventListener("click", () => {

        index--;

        if(index < 0){

            index = images.length - 1;

        }

        updateSlider();

    });

    // SWIPE HP

    let startX = 0;

    slides.addEventListener("touchstart", e => {

        startX = e.touches[0].clientX;

    });

    slides.addEventListener("touchend", e => {

        let endX =
        e.changedTouches[0].clientX;

        if(startX - endX > 50){

            next.click();

        }

        if(endX - startX > 50){

            prev.click();

        }

    });

});