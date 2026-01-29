const inputElement = document.querySelector(".input");
const bodyElement = document.querySelector("body");

inputElement.checked = JSON.parse(localStorage.getItem("mode"));

function updateBody(){
    if(inputElement.checked){
        bodyElement.style.background = "black";
    }else{
        bodyElement.style.background = "white";
    }
}

updateBody();


inputElement.addEventListener("input", () => {
    updateBody();
    updateLocalStorage();

});

console.log();

function updateLocalStorage(){
    window.localStorage.setItem("mode", JSON.stringify(inputElement.checked));
}

