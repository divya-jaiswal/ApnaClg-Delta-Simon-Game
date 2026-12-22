//Step 1 :-
let gameSeq = [ ];
let userSeq = [ ];
let started = false ;
let level = 0;
let highScore = 0;

let h2 = document.querySelector("h2");

//Step 5 :-
let btns = ["yellow", "red", "purple", "green"];

//Step 2 (start) :-
document.addEventListener("keypress" , function() {
  if(started == false) {
    console.log("game is started");
    started = true;

    levelUp();
  }
});



//Step 3 (btn flash) :-
//This function is responsible for making the computer button flash.
function gameFlash(btn) {  //BTN IS PARAMETER used in step 4
  btn.classList.add("flash");
  setTimeout(function () {
    btn.classList.remove("flash");
  }, 250); //means wait 250 milliseconds, then remove the flash
}

//This function is responsible for making the user button flash
function userFlash(btn) {
  btn.classList.add("userflash");
  setTimeout(function () {
    btn.classList.remove("userflash");
  }, 250);
}


//Step 4 (levelUp) :- , generate color
//This function runs whenever we move to a new level
function levelUp() {
  userSeq = []; //Start taking the user's answer from the beginning
  level++; //increase the level
  h2.innerText = `Level ${level}`; //Display the level

  //Generate a random number :-
  let randIdx = Math.floor(Math.random() * 4); //randIdx=2 ,random no. of index

  //step 5 :-
  let randColor = btns[randIdx]; //btns[randIdx]=btns[2]=randColor=purple ,Use that random index
  let randBtn = document.querySelector(`.${randColor}`); //randColor=purple ,The . means class in CSS/JavaScript selector
  gameSeq.push(randColor); //Add computer's color to gameSeq to the end of an array
  console.log(gameSeq);
  //random btn choose
  gameFlash(randBtn); //Flash the computer button, means : Make the randomly selected button flash
}


//Step 6:- (Button Pressed)
//Now user clicks a button
//When you click any color button, this function runs
function btnPress() {
  let btn = this; //Store the button that the user clicked inside btn
  userFlash(btn); //So the button you clicked flashes.

  //Get the color of clicked button :-
  userColor = btn.getAttribute("id");
  console.log(userColor);
  userSeq.push(userColor); //Add user's color to userSeq in last eg:Suppose user clicked=red, then userSeq = ["red"]; ,If user clicks=green then userSeq = ["red", "green"];

  checkAns(userSeq.length - 1); //Check whether user is correct , This calls: checkAns()
  //eg: userSeq.length=2 , indx=1 , userSeq.length - 1 = 2-1 = 1
}



//Step 8:-
function checkAns(idx) {
  // console.log("curr level : ", level);
  if (userSeq[idx] === gameSeq[idx]) {
    if (userSeq.length == gameSeq.length){
      setTimeout(levelUp, 1000);  //Wait 1 second, then start the next level
    }
  } else {
    if (level > highScore) {
      highScore = level;
    }
    h2.innerHTML = `Game Over! Your score was <b>${level}</b> <br> 
    Highest Score:<b>${highScore}<b/> Press any KEY to start`;

    //Step 9 : Background becomes red 
    document.querySelector("body").style.backgroundColor = "red";
    //sTo(func() {work}, time)
    setTimeout(function () {
      document.querySelector("body").style.backgroundColor = "white";
    }, 150);

    reset(); //Step 10
  }
}



//Step 10 :- (function of step 6)
//Connecting all buttons
let allBtns = document.querySelectorAll(".btn");
for(btn of allBtns) {
  btn.addEventListener("click" , btnPress );
}

//step 11:- Finally reset
//game over hone k badh game phir se start hoga
//This puts everything back to the starting condition
function reset() {
   started = false;
   gameSeq = [];
   userSeq = [];
   level = 0;
}



//My home work part is : i have to write a code for tasking the highest score(refer GPT)



