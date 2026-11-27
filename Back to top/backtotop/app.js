"use strict";

const backToTop = document.querySelector(".backtotop");

if(backToTop){
    window.addEventListener("scroll", scrollListener);
}

function scrollListener(){
    const currentScroll = window.scrollY;

    if(currentScroll > 300){
        backToTop.classList.add("backtotop--show");
    } else {
        backToTop.classList.remove("backtotop--show");
    }
}

