
var title = document.querySelector("h1");
title.innerHTML = "Welcome to my beautiful world!";

var button = document.querySelector("#CV");
button.addEventListener("click", myfunction);

function myfunction(){
    alert("It's a waste of time talking to you!");
}

var mynode = document.createElement("div");
mynode.id = "work1_intro";
mynode.innerHTML = "The work is an exhibition";
mynode.style.color = "white";

mynode.addEventListener("click", welcomeToWork1);

document.querySelector("#my_work1").appendChild(mynode);

function welcomeToWork1(){
    mynode.innerHTML = "Thank you for your interest in my work!";
}
