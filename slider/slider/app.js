"use strict";

const btnPrev = document.querySelector(".slider__btn--prev button");
const btnNext = document.querySelector(".slider__btn--next button");

if(btnNext){
    btnNext.addEventListener("click", sliderNext);
}

function sliderNext(){
    const elShow = document.querySelector(".slider__el--show");
    const elNext = elShow.nextElementSibling;

    elShow.classList.remove("slider__el--show");

    if(elNext){
    elNext.classList.add("slider__el--show");
    } else{
        const elFirst = elShow.parentElement.firstElementChild
        elFirst.classList.add("slider__el--show");
    }
}



if(btnPrev){
    btnPrev.addEventListener("click", sliderPrev);
}

function sliderPrev(){
    const elShow = document.querySelector(".slider__el--show");
    const elPrev = elShow.previousElementSibling;

    elShow.classList.remove("slider__el--show");

    if(elPrev){
    elPrev.classList.add("slider__el--show");
    } else{
        const elLast = elShow.parentElement.lastElementChild;
        elLast.classList.add("slider__el--show");
    }
}