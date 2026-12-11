console.log("Rock Paper Scissors Game");

let humanScore = 0;
let computerScore = 0;

// Select Buttons Container
const buttonsContainer=document.querySelector("#buttons-container");

// //Create Buttons Elements
// const rockButton=document.createElement("button");
// const paperButton=document.createElement("button");
// const scissorsButton=document.createElement("button");
// rockButton.id="rock";
// rockButton.type="button";
// rockButton.textContent="Rock";
// paperButton.id="paper";
// paperButton.type="button";
// paperButton.textContent="Paper";
// scissorsButton.id="scissors";
// scissorsButton.type="button";
// scissorsButton.textContent="Scissors";

// //Put Buttons Elements inside Buttons Container
// buttonsContainer.appendChild(rockButton);
// buttonsContainer.appendChild(paperButton);
// buttonsContainer.appendChild(scissorsButton);

const choices=["rock","paper","scissors"];

const renderButtons=()=>{
    buttonsContainer.textContent="";

for(let choice of choices){
    const button=document.createElement("button");
    button.id=choice;
    button.type="button";
    button.textContent=choice;
    button.addEventListener("click",
        ()=>{
            playRound(choice, getComputerChoice());
            shuffleChoices();
            renderButtons();
        }
    );
    buttonsContainer.appendChild(button);
}
}; 

//Create a function that will shuffle the buttons
function shuffleChoices() {
    choices.sort(() => Math.random()-0.5);
}

//shuffleChoices();
renderButtons();



//select the Div results container
const resultsDiv=document.querySelector("#results");
const scoreDiv=document.querySelector("#score");
const winnerDiv=document.querySelector("#winner");

// create a getComputerChoice function that returns either rock, paper or scissors randomly
function getComputerChoice(){
    let randomNumber = Math.random();
    if(randomNumber<0.3){
        return "rock";
    }
    else if(randomNumber<0.6){
        return "paper";
    }
    else{
        return "scissors";
    }
}

// // Adding Event listener to RPS Buttons
// rockButton.addEventListener("click",()=>{
//    playRound("rock",getComputerChoice());
// });
// paperButton.addEventListener("click",()=>{
//   playRound("paper",getComputerChoice());
// });
// scissorsButton.addEventListener("click",()=>{
//   playRound("scissors",getComputerChoice());
// });

/*create a playRound function that takes in the human choice and computer choice 
and returns the result of the round*/

function playRound(humanChoice, computerChoice) {
     //Prevent game play go above 5 score
    if(humanScore===5 || computerScore===5){  
        return;            
    }


    if (humanChoice === computerChoice) {
        resultsDiv.textContent="It's a tie!";
    }
    else if((humanChoice==="rock" && computerChoice=="scissors" )
            || (humanChoice==="scissors" && computerChoice=="paper")
            || (humanChoice==="paper" && computerChoice=="rock")){
        humanScore=humanScore+1;
        resultsDiv.textContent=`You win! ${humanChoice} beats ${computerChoice}`;
    }
    else {
        computerScore=computerScore+1;
        resultsDiv.textContent=`You lose! ${computerChoice} beats ${humanChoice}`;
    }

    scoreDiv.textContent=`Player Score: ${humanScore} || Computer Score: ${computerScore}`;//Score Update
    // Game Winner Logic
     if(humanScore===5){
        winnerDiv.textContent="Congratulations! You Win The Game";
     }
     else if(computerScore===5){
        winnerDiv.textContent="Sorry! Next time, Computer wins the Game";
     }

} 