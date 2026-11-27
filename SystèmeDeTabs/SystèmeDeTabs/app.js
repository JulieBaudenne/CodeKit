"use strict";
const TabLinks = document.querySelectorAll(".tab__el a");

/* parcourir les élements de la nodelist pour ajouter listener */
if(TabLinks.length > 0){

    for(let tablink of TabLinks){
        tablink.addEventListener("click", tabTrigger);
    }
}

function tabTrigger(event){
    event.preventDefault();

    // closet pour séléctionner le parent le plus proche dans le DOM
    // event.currentTarget c'est le lien clické
    const parenTab = event.currentTarget.closest(".tab");
    const activeLink = parenTab.querySelector(".tab__el--active");
    activeLink.classList.remove("tab__el--active");

    event.currentTarget.parentElement.classList.add("tab__el--active");

    // tab content

    const activeTab = parenTab.querySelector(".tab__content--active");
    activeTab.classList.remove("tab__content--active");

    const tabID = event.currentTarget.getAttribute("href");
    const tabSelect = parenTab.querySelector(tabID);
    tabSelect.classList.add("tab__content--active");
}

