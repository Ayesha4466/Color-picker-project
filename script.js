let yellowBtn = document.querySelector(".yellow");
let orangeBtn = document.querySelector(".orange");
let purpleBtn = document.querySelector(".purple");
let pinkBtn = document.querySelector(".pink");
let greenBtn = document.querySelector(".green");
let redBtn = document.querySelector(".red");

const yellowHandler = function(){
  document.body.style.backgroundColor = "yellow";
};

const orangeHandler = function(){
  document.body.style.backgroundColor = "orange";
};

const purpleHandler = function(){
  document.body.style.backgroundColor = "purple";
};

const pinkHandler = function(){
  document.body.style.backgroundColor = "pink";
};

const greenHandler = function(){
  document.body.style.backgroundColor = "green";
};

const redHandler = function(){
  document.body.style.backgroundColor = "red";
};



yellowBtn.addEventListener("click", yellowHandler);
orangeBtn.addEventListener("click", orangeHandler);
purpleBtn.addEventListener("click", purpleHandler);
pinkBtn.addEventListener("click", pinkHandler);
greenBtn.addEventListener("click", greenHandler);
redBtn.addEventListener("click", redHandler);